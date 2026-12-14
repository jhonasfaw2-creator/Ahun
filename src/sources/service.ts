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
  const topic = db.select().from(topics).where(eq(topics.id, topicId)).get();
  if (!topic) return { ok: false, error: "Pick a topic for this source." };

  let found: Discovered;
  try {
    found = await discoverSource(input);
  } catch (err) {
    if (err instanceof DiscoveryError) return { ok: false, error: err.message };
    if (err instanceof FetchError) return { ok: false, error: `Could not reach that address: ${err.message}.` };
    return { ok: false, error: err instanceof Error ? err.message : "Something went wrong while checking that link." };
  }

  const existing = db.select().from(sources).where(eq(sources.url, found.url)).get();
  if (existing) return { ok: false, error: `${existing.name} is already in your sources.` };

  const source = db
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
    .returning()
    .get();

  if (!topic.enabled) db.update(topics).set({ enabled: true }).where(eq(topics.id, topicId)).run();
  await ingestAll({ db, sourceIds: [source.id], trigger: "add-source" });
  return { ok: true, source: db.select().from(sources).where(eq(sources.id, source.id)).get() ?? source, preview: found.preview };
}

export function setSourceEnabled(db: Db, id: number, enabled: boolean): void {
  db.update(sources)
    .set(enabled ? { enabled: true, pausedAt: null, failureCount: 0, lastError: null } : { enabled: false })
    .where(eq(sources.id, id))
    .run();
}

export function resumeSource(db: Db, id: number): void {
  db.update(sources).set({ pausedAt: null, failureCount: 0, lastError: null, enabled: true }).where(eq(sources.id, id)).run();
}

/** Built-in sources can only be turned off; your own can be deleted. */
export function removeSource(db: Db, id: number): "deleted" | "disabled" | "missing" {
  const s = db.select().from(sources).where(eq(sources.id, id)).get();
  if (!s) return "missing";
  if (s.builtin) {
    db.update(sources).set({ enabled: false }).where(eq(sources.id, id)).run();
    return "disabled";
  }
  db.delete(sources).where(eq(sources.id, id)).run();
  return "deleted";
}

export function setSourceWeight(db: Db, id: number, weight: number): void {
  const w = Math.min(2, Math.max(0.25, weight));
  db.update(sources).set({ weight: w }).where(eq(sources.id, id)).run();
}

export function setTopicEnabled(db: Db, id: string, enabled: boolean): void {
  db.update(topics).set({ enabled }).where(eq(topics.id, id)).run();
}

export function setTopicBoost(db: Db, id: string, boost: number): void {
  db.update(topics).set({ boost: Math.min(2, Math.max(0.4, boost)) }).where(eq(topics.id, id)).run();
}
