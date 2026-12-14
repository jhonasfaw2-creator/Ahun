import { and, eq, isNotNull, notInArray } from "drizzle-orm";
import type { Db } from "@/db/client";
import { sources, topics } from "@/db/schema";
import { TOPIC_PACKS } from "@/packs/catalog";

/** Pack keys of every source in the built-in catalog, e.g. "world:bbc". */
export function catalogKeys(): string[] {
  return TOPIC_PACKS.flatMap((t) => t.sources.map((s) => `${t.id}:${s.key}`));
}

/**
 * Make the database match the built-in catalog without touching user choices:
 * topic enabled/boost and source enabled/weight are never overwritten.
 * Built-in sources that left the catalog are turned off (kept, so their stories stay linked).
 */
export async function syncPacks(db: Db, now = Date.now()): Promise<void> {
  await db.transaction(async (tx) => {
    for (const [position, t] of TOPIC_PACKS.entries()) {
      await tx
        .insert(topics)
        .values({ id: t.id, name: t.name, description: t.description, position, builtin: true })
        .onConflictDoUpdate({ target: topics.id, set: { name: t.name, description: t.description, position } });

      for (const s of t.sources) {
        const packKey = `${t.id}:${s.key}`;
        const row = {
          topicId: t.id,
          kind: s.kind ?? "rss",
          name: s.name,
          url: s.url,
          siteUrl: s.site ?? null,
          country: s.country,
          type: s.type,
          config: JSON.stringify(s.config ?? {}),
        } as const;
        // A custom source with the same URL gets adopted by the pack instead of conflicting.
        const [sameUrl] = await tx.select().from(sources).where(eq(sources.url, s.url)).limit(1);
        if (sameUrl && !sameUrl.packKey) {
          await tx.update(sources).set({ packKey, builtin: true, ...row }).where(eq(sources.id, sameUrl.id));
          continue;
        }
        if (sameUrl && sameUrl.packKey !== packKey) continue; // another pack already owns this URL
        await tx
          .insert(sources)
          .values({ packKey, ...row, weight: s.weight ?? 1, enabled: true, builtin: true, createdAt: now })
          .onConflictDoUpdate({ target: sources.packKey, set: row });
      }
    }

    await tx
      .update(sources)
      .set({ enabled: false })
      .where(and(eq(sources.builtin, true), isNotNull(sources.packKey), notInArray(sources.packKey, catalogKeys())));
  });
}
