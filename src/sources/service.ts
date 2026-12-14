import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { sources, topics, type Source } from "@/db/schema";
import { discoverSource, DiscoveryError, type Discovered } from "@/ingest/discover";
import { ingestAll } from "@/ingest/run";
import { FetchError } from "@/ingest/safe-fetch";

export type AddSourceResult =
  | { ok: true; source: Source; preview: Discovered["preview"] }
  | { ok: false; error: string };

/** Add a source from anything the user pastes, fetch it once, and turn its topic on. */
export async function addSourceFromInput(db: Db, input: string, topicId: string): Promise<AddSourceResult> {
  const [topic] = await db.select().from(topics).where(eq(topics.id, topicId)).limit(1);
  if (!topic) return { ok: false, error: "Pick a topic for this source." };

  let found: Discovered;
  try {
    found = await discoverSource(input);
  } catch (err) {
    if (err instanceof DiscoveryError) return { ok: false, error: err.message };
    if (err instanceof FetchError) return { ok: false, error: `Could not reach that address: ${err.message}.` };
    return { ok: false, error: err instanceof Error ? err.message : "Something went wrong while checking that link." };
  }

  const [existing] = await db.select().from(sources).where(eq(sources.url, found.url)).limit(1);
  if (existing) return { ok: false, error: `${existing.name} is already in your sources.` };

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
      createdAt: Date.now(),
    })
    .returning();

  if (!topic.enabled) await db.update(topics).set({ enabled: true }).where(eq(topics.id, topicId));
  await ingestAll({ db, sourceIds: [source.id], trigger: "add-source" });
  const [fresh] = await db.select().from(sources).where(eq(sources.id, source.id)).limit(1);
  return { ok: true, source: fresh ?? source, preview: found.preview };
}

export async function setSourceEnabled(db: Db, id: number, enabled: boolean): Promise<void> {
  await db
    .update(sources)
    .set(enabled ? { enabled: true, pausedAt: null, failureCount: 0, lastError: null } : { enabled: false })
    .where(eq(sources.id, id));
}

export async function resumeSource(db: Db, id: number): Promise<void> {
  await db.update(sources).set({ pausedAt: null, failureCount: 0, lastError: null, enabled: true }).where(eq(sources.id, id));
}

/** Built-in sources can only be turned off; your own can be deleted. */
export async function removeSource(db: Db, id: number): Promise<"deleted" | "disabled" | "missing"> {
  const [s] = await db.select().from(sources).where(eq(sources.id, id)).limit(1);
  if (!s) return "missing";
  if (s.builtin) {
    await db.update(sources).set({ enabled: false }).where(eq(sources.id, id));
    return "disabled";
  }
  await db.delete(sources).where(eq(sources.id, id));
  return "deleted";
}

export async function setSourceWeight(db: Db, id: number, weight: number): Promise<void> {
  const w = Math.min(2, Math.max(0.25, weight));
  await db.update(sources).set({ weight: w }).where(eq(sources.id, id));
}

export async function setTopicEnabled(db: Db, id: string, enabled: boolean): Promise<void> {
  await db.update(topics).set({ enabled }).where(eq(topics.id, id));
}

export async function setTopicBoost(db: Db, id: string, boost: number): Promise<void> {
  await db.update(topics).set({ boost: Math.min(2, Math.max(0.4, boost)) }).where(eq(topics.id, id));
}
