import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { sources, topics, userSources, userTopics, type Source } from "@/db/schema";
import type { Embedder } from "@/embeddings/types";
import { discoverSource, DiscoveryError, type Discovered } from "@/ingest/discover";
import { ingestAll } from "@/ingest/run";
import { FetchError } from "@/ingest/safe-fetch";

export type AddSourceErrorCode =
  | "topic"
  | "duplicate"
  | "empty"
  | "scheme"
  | "bad_url"
  | "youtube"
  | "no_feed"
  | "unreadable"
  | "unreachable"
  | "unknown";

export type AddSourceResult =
  | { ok: true; source: Source; preview: Discovered["preview"] }
  | {
      ok: false;
      error: string;
      code: AddSourceErrorCode;
      name?: string;
      fetchCode?: string;
      status?: number;
    };

/** Add a source from anything the user pastes, fetch it once, and turn its topic on for that user. */
export async function addSourceFromInput(
  db: Db,
  userId: string,
  input: string,
  topicId: string,
  opts: { embedder?: Embedder | null } = {},
): Promise<AddSourceResult> {
  const [topic] = await db.select().from(topics).where(eq(topics.id, topicId)).limit(1);
  if (!topic) return { ok: false, code: "topic", error: "Pick a topic for this source." };

  let found: Discovered;
  try {
    found = await discoverSource(input);
  } catch (err) {
    if (err instanceof DiscoveryError) {
      return { ok: false, code: err.code, error: err.message, fetchCode: err.fetchCode, status: err.status };
    }
    if (err instanceof FetchError) return { ok: false, code: "unreachable", fetchCode: err.code, status: err.status, error: `Could not reach that address: ${err.message}.` };
    return { ok: false, code: "unknown", error: err instanceof Error ? err.message : "Something went wrong while checking that link." };
  }

  const [existing] = await db.select().from(sources).where(eq(sources.url, found.url)).limit(1);
  if (existing) return { ok: false, code: "duplicate", name: existing.name, error: `${existing.name} is already in your sources.` };

  const [source] = await db
    .insert(sources)
    .values({
      topicId,
      kind: found.kind,
      name: found.name.slice(0, 120),
      url: found.url,
      siteUrl: found.siteUrl ?? null,
      type: found.type,
      weight: 1,
      enabled: true,
      builtin: false,
      addedBy: userId,
      createdAt: Date.now(),
    })
    .returning();

  await db
    .insert(userSources)
    .values({ userId, sourceId: source.id, enabled: true })
    .onConflictDoUpdate({ target: [userSources.userId, userSources.sourceId], set: { enabled: true } });
  await followTopic(db, userId, topicId);
  await ingestAll({ db, sourceIds: [source.id], trigger: "add-source", embedder: opts.embedder ?? null });
  const [fresh] = await db.select().from(sources).where(eq(sources.id, source.id)).limit(1);
  return { ok: true, source: fresh ?? source, preview: found.preview };
}

async function followTopic(db: Db, userId: string, topicId: string): Promise<void> {
  await db
    .insert(userTopics)
    .values({ userId, topicId, enabled: true, boost: 1 })
    .onConflictDoUpdate({ target: [userTopics.userId, userTopics.topicId], set: { enabled: true } });
}

/** Turn a source on or off for one user. The global source keeps running for everyone else. */
export async function setSourceEnabled(db: Db, userId: string, id: number, enabled: boolean): Promise<void> {
  const [s] = await db.select({ id: sources.id }).from(sources).where(eq(sources.id, id)).limit(1);
  if (!s) return;
  await db
    .insert(userSources)
    .values({ userId, sourceId: id, enabled, weight: 1 })
    .onConflictDoUpdate({ target: [userSources.userId, userSources.sourceId], set: { enabled } });
}

/** Clear the global failure state of a source so the next refresh tries it again. */
export async function resumeSource(db: Db, id: number): Promise<void> {
  await db.update(sources).set({ pausedAt: null, failureCount: 0, lastError: null, enabled: true }).where(eq(sources.id, id));
}

/**
 * Remove a source from one user's list. Built-in sources and other users' custom sources are
 * only turned off. A custom source this user added is deleted for everyone.
 */
export async function removeSource(db: Db, userId: string, id: number): Promise<"deleted" | "disabled" | "missing"> {
  const [s] = await db.select().from(sources).where(eq(sources.id, id)).limit(1);
  if (!s) return "missing";
  if (s.builtin || s.addedBy !== userId) {
    await db
      .insert(userSources)
      .values({ userId, sourceId: id, enabled: false, weight: 1 })
      .onConflictDoUpdate({ target: [userSources.userId, userSources.sourceId], set: { enabled: false } });
    return "disabled";
  }
  await db.delete(sources).where(eq(sources.id, id));
  return "deleted";
}

/** Per-user source weight. */
export async function setSourceWeight(db: Db, userId: string, id: number, weight: number): Promise<void> {
  const w = Math.min(2, Math.max(0.25, weight));
  const [s] = await db.select({ id: sources.id }).from(sources).where(eq(sources.id, id)).limit(1);
  if (!s) return;
  await db
    .insert(userSources)
    .values({ userId, sourceId: id, enabled: true, weight: w })
    .onConflictDoUpdate({ target: [userSources.userId, userSources.sourceId], set: { weight: w } });
}

export async function setTopicEnabled(db: Db, userId: string, id: string, enabled: boolean): Promise<void> {
  const [t] = await db.select({ id: topics.id }).from(topics).where(eq(topics.id, id)).limit(1);
  if (!t) return;
  await db
    .insert(userTopics)
    .values({ userId, topicId: id, enabled, boost: 1 })
    .onConflictDoUpdate({ target: [userTopics.userId, userTopics.topicId], set: { enabled } });
}

export async function setTopicBoost(db: Db, userId: string, id: string, boost: number): Promise<void> {
  const [t] = await db.select({ id: topics.id }).from(topics).where(eq(topics.id, id)).limit(1);
  if (!t) return;
  const b = Math.min(2, Math.max(0.4, boost));
  await db
    .insert(userTopics)
    .values({ userId, topicId: id, enabled: false, boost: b })
    .onConflictDoUpdate({ target: [userTopics.userId, userTopics.topicId], set: { boost: b } });
}
