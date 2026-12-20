import type { Db } from "@/db/client";
import { getDigestConfig, type SendResult } from "@/digest/send";
import { pruneOld } from "@/ingest/prune";
import type { IngestResult } from "@/ingest/run";
import { cfg } from "@/lib/env";
import {
  SETTING,
  USER_SETTING,
  getNumberSetting,
  getSetting,
  getUserNumberSetting,
  getUserSetting,
  setSetting,
  setUserSetting,
} from "@/lib/settings";
import { localDate, localMinutes, parseClock } from "@/lib/time";
import { userSettings, userTopics } from "@/db/schema";
import { and, eq, ne } from "drizzle-orm";

export interface TickDeps {
  ingest: (trigger: string) => Promise<IngestResult>;
  send: (userId: string) => Promise<SendResult>;
  log: (msg: string) => void;
}

const MAX_DIGEST_ATTEMPTS = 3;
const RETRY_AFTER_MS = 15 * 60 * 1000;

/** Users who set a digest address. */
async function digestRecipients(db: Db): Promise<string[]> {
  const rows = await db
    .selectDistinct({ userId: userSettings.userId })
    .from(userSettings)
    .where(and(eq(userSettings.key, USER_SETTING.digestTo), ne(userSettings.value, "")));
  return rows.map((r) => r.userId);
}

/**
 * One scheduler tick: refresh the feeds when they are due, email each user's digest once a day at
 * their chosen local time, and prune old data once a day. Separated from the timer so it can be tested.
 */
export async function runDueTasks(db: Db, now: number, deps: TickDeps): Promise<void> {
  const c = cfg();
  const hasTopics =
    (await db.select({ userId: userTopics.userId }).from(userTopics).where(eq(userTopics.enabled, true)).limit(1)).length > 0;

  // 1. Refresh feeds.
  const lastIngest = await getNumberSetting(db, SETTING.lastIngestAt, 0);
  const ingestDue = hasTopics && now - lastIngest >= c.ingestIntervalMin * 60 * 1000;
  if (ingestDue) {
    const r = await deps.ingest("schedule");
    if (!r.skipped) deps.log(`ingest: ${r.sourcesOk}/${r.sourcesTotal} sources ok, ${r.newItems} new items`);
  }

  // 2. Morning digest, one email per user who set an address.
  const today = localDate(now, c.tz);
  const due: Array<{ userId: string; to: string; attemptsKey: string; attempts: number }> = [];
  for (const userId of await digestRecipients(db)) {
    const digest = await getDigestConfig(db, userId);
    if (!digest.enabled) continue;
    if ((await getUserSetting(db, userId, USER_SETTING.lastDigestDate)) === today) continue;
    if (localMinutes(now, c.tz) < parseClock(digest.time)) continue;
    const attemptsKey = `digestAttempts:${today}`;
    const attempts = await getUserNumberSetting(db, userId, attemptsKey, 0);
    const lastTry = await getUserNumberSetting(db, userId, `${attemptsKey}:at`, 0);
    if (attempts >= MAX_DIGEST_ATTEMPTS || now - lastTry < RETRY_AFTER_MS) continue;
    due.push({ userId, to: digest.to, attemptsKey, attempts });
  }

  if (due.length) {
    // Make sure the brief is fresh before it goes out.
    if (hasTopics && now - (await getNumberSetting(db, SETTING.lastIngestAt, 0)) > 20 * 60 * 1000) await deps.ingest("digest");
    for (const d of due) {
      const result = await deps.send(d.userId);
      await setUserSetting(db, d.userId, d.attemptsKey, String(d.attempts + 1));
      await setUserSetting(db, d.userId, `${d.attemptsKey}:at`, String(now));
      if (result.sent) {
        await setUserSetting(db, d.userId, USER_SETTING.lastDigestDate, today);
        deps.log(`digest: sent ${result.count} stories to ${d.to} (user ${d.userId})`);
      } else {
        deps.log(`digest: not sent for user ${d.userId} (${result.reason})`);
        if (d.attempts + 1 >= MAX_DIGEST_ATTEMPTS) await setUserSetting(db, d.userId, USER_SETTING.lastDigestDate, today);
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
