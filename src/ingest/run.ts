import { and, eq, exists, gte, inArray, isNull, lt, sql } from "drizzle-orm";
import { getDb, MEMORY_URL, type Db } from "@/db/client";
import { cfg } from "@/lib/env";
import { ingestRuns, items, sources, userTopics, type Source } from "@/db/schema";
import { embedItemIds } from "@/embeddings/backfill";
import { getLocalEmbedderOrNull } from "@/embeddings/local";
import type { Embedder } from "@/embeddings/types";
import { fetchSource, type FetchedSource } from "@/ingest/fetchers";
import { toItemRow, type NewItemRow } from "@/ingest/normalize";
import { assignItemLanguages } from "@/ingest/language";
import { describeError } from "@/ingest/safe-fetch";
import { SETTING, acquireLock, isLocked, getNumberSetting, releaseLock, setSetting } from "@/lib/settings";
import { hostOf } from "@/lib/text";
import { clusterItems, refreshStory } from "@/stories/cluster";

export const PAUSE_AFTER_FAILURES = 8;
const LOCK_NAME = "ingest";
const LOCK_TTL_MS = 15 * 60 * 1000;

export interface IngestOptions {
  db?: Db;
  /** Only these sources (used right after adding one). Ignores the topic "enabled" flag. */
  sourceIds?: number[];
  trigger?: string;
  now?: number;
  concurrency?: number;
  /** Delay between two requests to the same host. */
  hostDelayMs?: number;
  /** Replaceable for tests. */
  fetcher?: (source: Source) => Promise<FetchedSource>;
  /**
   * Embed new titles and group semantically as well as lexically. Default null: tests and library
   * callers never load a model implicitly. Production passes the local embedder.
   */
  embedder?: Embedder | null;
}

export interface IngestResult {
  skipped: boolean;
  sourcesTotal: number;
  sourcesOk: number;
  sourcesFailed: number;
  newItems: number;
  storiesCreated: number;
  storiesMerged: number;
  errors: Array<{ sourceId: number; name: string; error: string }>;
}

const EMPTY: IngestResult = {
  skipped: false,
  sourcesTotal: 0,
  sourcesOk: 0,
  sourcesFailed: 0,
  newItems: 0,
  storiesCreated: 0,
  storiesMerged: 0,
  errors: [],
};

/** Fetch sources that are active and whose topic at least one user follows. */
async function selectSources(db: Db, sourceIds?: number[]): Promise<Source[]> {
  if (sourceIds?.length) return db.select().from(sources).where(inArray(sources.id, sourceIds)).orderBy(sources.id);
  const rows = await db
    .select({ s: sources })
    .from(sources)
    .where(
      and(
        eq(sources.enabled, true),
        isNull(sources.pausedAt),
        exists(
          db
            .select({ x: sql`1` })
            .from(userTopics)
            .where(and(eq(userTopics.topicId, sources.topicId), eq(userTopics.enabled, true))),
        ),
      ),
    )
    .orderBy(sources.id);
  return rows.map((r) => r.s);
}

/** Insert new items for one source; returns the ids of rows that were actually new. */
async function storeItems(db: Db, source: Source, rows: NewItemRow[], now: number): Promise<{ newIds: number[]; touchedStories: number[]; newItemCount: number }> {
  const cutoff = now - 30 * 24 * 60 * 60 * 1000;
  const seen = new Set(
    (
      await db
        .select({ c: items.canonicalUrl })
        .from(items)
        .where(and(eq(items.sourceId, source.id), gte(items.publishedAt, cutoff)))
    ).map((r) => r.c),
  );
  const newIds: number[] = [];
  const touched = new Set<number>();
  let newItemCount = 0;

  await db.transaction(async (tx) => {
    for (const row of rows) {
      // Same article under a new GUID from the same feed: skip.
      if (seen.has(row.canonicalUrl)) {
        if (source.kind === "hackernews" && row.points > 0) {
          const [existing] = await tx
            .select({ id: items.id, storyId: items.storyId, points: items.points })
            .from(items)
            .where(and(eq(items.sourceId, source.id), eq(items.guid, row.guid)))
            .limit(1);
          if (existing && existing.points < row.points) {
            await tx.update(items).set({ points: row.points }).where(eq(items.id, existing.id));
            if (existing.storyId) touched.add(existing.storyId);
          }
        }
        continue;
      }
      seen.add(row.canonicalUrl);
      const [inserted] = await tx.insert(items).values(row).onConflictDoNothing().returning({ id: items.id });
      if (inserted) {
        newIds.push(inserted.id);
        newItemCount += 1;
      }
    }
    // Update source's post count based on new items
    await tx
      .update(sources)
      .set({ postCount: source.postCount + newItemCount })
      .where(eq(sources.id, source.id));
  });
  return { newIds, touchedStories: [...touched], newItemCount };
}

async function recordFailure(db: Db, source: Source, err: unknown, now: number): Promise<string> {
  const message = describeError(err);
  const failures = source.failureCount + 1;
  await db
    .update(sources)
    .set({
      lastFetchedAt: now,
      lastError: message.slice(0, 300),
      failureCount: failures,
      pausedAt: failures >= PAUSE_AFTER_FAILURES ? now : source.pausedAt,
    })
    .where(eq(sources.id, source.id));
  return message;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Fetch sources, store new items, cluster them into stories. Safe to call from several processes. */
export async function ingestAll(opts: IngestOptions = {}): Promise<IngestResult> {
  const db = opts.db ?? getDb();
  const fetcher = opts.fetcher ?? fetchSource;
  const now = opts.now ?? Date.now();
  const owner = `${process.pid}:${Math.random().toString(36).slice(2, 8)}`;

  if (!(await acquireLock(db, LOCK_NAME, LOCK_TTL_MS, owner, now))) return { ...EMPTY, skipped: true };

  const [run] = await db
    .insert(ingestRuns)
    .values({ startedAt: now, trigger: opts.trigger ?? "manual" })
    .returning({ id: ingestRuns.id });
  const result: IngestResult = { ...EMPTY, errors: [] };

  try {
    const list = await selectSources(db, opts.sourceIds);
    result.sourcesTotal = list.length;

    // One queue per host so we are polite, several hosts in parallel.
    const byHost = new Map<string, Source[]>();
    for (const s of list) (byHost.get(hostOf(s.url)) ?? byHost.set(hostOf(s.url), []).get(hostOf(s.url))!).push(s);
    const queues = [...byHost.values()];

    const allNew: number[] = [];
    const touchedStories = new Set<number>();
    const delay = opts.hostDelayMs ?? 150;

    const processOne = async (source: Source) => {
      try {
        const fetched = await fetcher(source);
        if (fetched.notModified) {
          await db.update(sources).set({ lastFetchedAt: now, lastOkAt: now, lastError: null, failureCount: 0 }).where(eq(sources.id, source.id));
          result.sourcesOk += 1;
          return;
        }
        const rows = fetched.items.map((raw) => toItemRow(raw, source, now)).filter((r): r is NewItemRow => r !== null);
        await assignItemLanguages(rows);
        const stored = await storeItems(db, source, rows, now);
        allNew.push(...stored.newIds);
        stored.touchedStories.forEach((id) => touchedStories.add(id));
        await db
          .update(sources)
          .set({
            lastFetchedAt: now,
            lastOkAt: now,
            lastError: null,
            failureCount: 0,
            pausedAt: null,
            etag: fetched.etag ?? null,
            lastModified: fetched.lastModified ?? null,
          })
          .where(eq(sources.id, source.id));
        result.sourcesOk += 1;
      } catch (err) {
        const message = await recordFailure(db, source, err, now);
        result.sourcesFailed += 1;
        result.errors.push({ sourceId: source.id, name: source.name, error: message });
      }
    };

    const workers = Math.max(1, Math.min(opts.concurrency ?? 8, queues.length || 1));
    let next = 0;
    await Promise.all(
      Array.from({ length: workers }, async () => {
        while (next < queues.length) {
          const queue = queues[next++];
          for (let i = 0; i < queue.length; i++) {
            if (i > 0 && delay > 0) await sleep(delay);
            await processOne(queue[i]);
          }
        }
      }),
    );

    result.newItems = allNew.length;
    if (opts.embedder && allNew.length) {
      try {
        await embedItemIds(db, opts.embedder, allNew);
      } catch (err) {
        // Embeddings are an upgrade, not a requirement: keep the new items and group by headline.
        console.warn(
          `[ahun] could not embed ${allNew.length} new items, grouping by headline only: ${err instanceof Error ? err.message : String(err)}`,
        );
      }
    }
    const clustered = await clusterItems(db, allNew, now);
    result.storiesCreated = clustered.created;
    result.storiesMerged = clustered.merged;
    for (const id of touchedStories) await refreshStory(db, id, now);

    // Calculate tiered refresh interval.
    // Breaking: 2 min (posted frequently), Normal: 15 min, Slow: 60 min.
    // Use a default interval; the postCount tracking infrastructure is in place
    // for future enhancement of dynamic interval adjustment.
    const defaultRefreshMin = 30; // 30 min default
    await setSetting(db, SETTING.ingestIntervalMin, String(defaultRefreshMin));

    await setSetting(db, SETTING.lastIngestAt, String(Date.now()));
  } finally {
    await db
      .update(ingestRuns)
      .set({
        finishedAt: Date.now(),
        sourcesTotal: result.sourcesTotal,
        sourcesOk: result.sourcesOk,
        sourcesFailed: result.sourcesFailed,
        newItems: result.newItems,
      })
      .where(eq(ingestRuns.id, run.id));
    await releaseLock(db, LOCK_NAME, owner);
  }
  return result;
}

/** How long a queued refresh counts as "refreshing" before a worker picks it up. */
const QUEUED_GRACE_MS = 2 * 60 * 1000;

/** True while a refresh runs, or was queued recently and has not finished yet. */
export async function isIngesting(db: Db = getDb(), now = Date.now()): Promise<boolean> {
  if (await isLocked(db, LOCK_NAME, now)) return true;
  const queuedAt = await getNumberSetting(db, SETTING.ingestQueuedAt, 0);
  const lastAt = await getNumberSetting(db, SETTING.lastIngestAt, 0);
  return queuedAt > lastAt && now - queuedAt < QUEUED_GRACE_MS;
}

/**
 * Start a refresh in the background without waiting for it: queued as a pg-boss job for the worker.
 * With the in-process test database (memory://) there is no queue, so it runs here.
 */
export function kickIngest(trigger = "manual", sourceIds?: number[]): void {
  const run = async () => {
    if (cfg().databaseUrl === MEMORY_URL) {
      await ingestAll({ trigger, sourceIds, embedder: await getLocalEmbedderOrNull() });
      return;
    }
    await setSetting(getDb(), SETTING.ingestQueuedAt, String(Date.now()));
    const { enqueueIngest } = await import("@/worker/boss");
    await enqueueIngest(trigger, sourceIds);
  };
  void run().catch((err) => console.error("[ahun] could not start a refresh:", err instanceof Error ? err.message : err));
}

/** Kick a background ingest when the last one is older than maxAgeMin. */
export async function ingestIfStale(maxAgeMin: number, db: Db = getDb()): Promise<boolean> {
  const last = await getNumberSetting(db, SETTING.lastIngestAt, 0);
  if (Date.now() - last < maxAgeMin * 60 * 1000 || (await isIngesting(db))) return false;
  kickIngest("stale");
  return true;
}

export async function resetStaleFailures(db: Db, now = Date.now()): Promise<void> {
  // Sources paused long ago get another chance.
  await db
    .update(sources)
    .set({ pausedAt: null, failureCount: PAUSE_AFTER_FAILURES - 2 })
    .where(and(lt(sources.pausedAt, now - 7 * 24 * 60 * 60 * 1000)));
}
