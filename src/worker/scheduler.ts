import { getDb, type Db } from "@/db/client";
import { getDigestConfig, sendDigest, type SendResult } from "@/digest/send";
import { pruneOld } from "@/ingest/prune";
import { ingestAll, type IngestResult } from "@/ingest/run";
import { cfg } from "@/lib/env";
import { SETTING, getNumberSetting, getSetting, setSetting } from "@/lib/settings";
import { localDate, localMinutes, parseClock } from "@/lib/time";
import { topics } from "@/db/schema";
import { eq } from "drizzle-orm";

export interface TickDeps {
  ingest: (trigger: string) => Promise<IngestResult>;
  send: () => Promise<SendResult>;
  log: (msg: string) => void;
}

const MAX_DIGEST_ATTEMPTS = 3;
const RETRY_AFTER_MS = 15 * 60 * 1000;

/**
 * One scheduler tick: refresh the feeds when they are due, email the digest once a day at the
 * chosen local time, and prune old data once a day. Separated from the timer so it can be tested.
 */
export async function runDueTasks(db: Db, now: number, deps: TickDeps): Promise<void> {
  const c = cfg();
  const hasTopics = (await db.select({ id: topics.id }).from(topics).where(eq(topics.enabled, true)).limit(1)).length > 0;

  // 1. Refresh feeds.
  const lastIngest = await getNumberSetting(db, SETTING.lastIngestAt, 0);
  const ingestDue = hasTopics && now - lastIngest >= c.ingestIntervalMin * 60 * 1000;
  if (ingestDue) {
    const r = await deps.ingest("schedule");
    if (!r.skipped) deps.log(`ingest: ${r.sourcesOk}/${r.sourcesTotal} sources ok, ${r.newItems} new items`);
  }

  // 2. Morning digest.
  const digest = await getDigestConfig(db);
  const today = localDate(now, c.tz);
  if (digest.enabled && (await getSetting(db, SETTING.lastDigestDate)) !== today && localMinutes(now, c.tz) >= parseClock(digest.time)) {
    const attemptsKey = `digestAttempts:${today}`;
    const attempts = await getNumberSetting(db, attemptsKey, 0);
    const lastTry = await getNumberSetting(db, `${attemptsKey}:at`, 0);
    if (attempts < MAX_DIGEST_ATTEMPTS && now - lastTry >= RETRY_AFTER_MS) {
      // Make sure the brief is fresh before it goes out.
      if (hasTopics && now - (await getNumberSetting(db, SETTING.lastIngestAt, 0)) > 20 * 60 * 1000) await deps.ingest("digest");
      const result = await deps.send();
      await setSetting(db, attemptsKey, String(attempts + 1));
      await setSetting(db, `${attemptsKey}:at`, String(now));
      if (result.sent) {
        await setSetting(db, SETTING.lastDigestDate, today);
        deps.log(`digest: sent ${result.count} stories to ${digest.to}`);
      } else {
        deps.log(`digest: not sent (${result.reason})`);
        if (attempts + 1 >= MAX_DIGEST_ATTEMPTS) await setSetting(db, SETTING.lastDigestDate, today);
      }
    }
  }

  // 3. Housekeeping.
  if ((await getSetting(db, SETTING.lastPruneDate)) !== today) {
    const p = await pruneOld(db, now);
    await setSetting(db, SETTING.lastPruneDate, today);
    if (p.stories || p.items) deps.log(`prune: removed ${p.stories} stories and ${p.items} items`);
  }
}

const globalRef = globalThis as unknown as { __ahunScheduler?: NodeJS.Timeout };

/** Start the background loop. Returns a function that stops it. */
export function startScheduler(db: Db = getDb(), tickMs = 60_000): () => void {
  if (globalRef.__ahunScheduler) return () => undefined; // already running in this process
  let busy = false;
  const log = (msg: string) => console.log(`[ahun] ${msg}`);
  const deps: TickDeps = {
    ingest: (trigger) => ingestAll({ db, trigger }),
    send: () => sendDigest(db),
    log,
  };
  const tick = async () => {
    if (busy) return;
    busy = true;
    try {
      await runDueTasks(db, Date.now(), deps);
    } catch (err) {
      console.error("[ahun] scheduler error:", err);
    } finally {
      busy = false;
    }
  };
  const first = setTimeout(tick, 5_000);
  const timer = setInterval(tick, tickMs);
  globalRef.__ahunScheduler = timer;
  log(`scheduler started (refresh every ${cfg().ingestIntervalMin} min, time zone ${cfg().tz})`);
  return () => {
    clearTimeout(first);
    clearInterval(timer);
    globalRef.__ahunScheduler = undefined;
  };
}
