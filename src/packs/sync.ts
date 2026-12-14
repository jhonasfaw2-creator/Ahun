import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { sources, topics } from "@/db/schema";
import { TOPIC_PACKS } from "@/packs/catalog";

/**
 * Make the database match the built-in catalog without touching user choices:
 * topic enabled/boost and source enabled/weight are never overwritten.
 */
export function syncPacks(db: Db, now = Date.now()): void {
  db.transaction((tx) => {
    TOPIC_PACKS.forEach((t, position) => {
      tx.insert(topics)
        .values({ id: t.id, name: t.name, description: t.description, position, builtin: true })
        .onConflictDoUpdate({ target: topics.id, set: { name: t.name, description: t.description, position } })
        .run();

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
        try {
          // A custom source with the same URL gets adopted by the pack instead of conflicting.
          const sameUrl = tx.select().from(sources).where(eq(sources.url, s.url)).get();
          if (sameUrl && !sameUrl.packKey) {
            tx.update(sources).set({ packKey, builtin: true, ...row }).where(eq(sources.id, sameUrl.id)).run();
            continue;
          }
          tx.insert(sources)
            .values({ packKey, ...row, weight: s.weight ?? 1, enabled: true, builtin: true, createdAt: now })
            .onConflictDoUpdate({ target: sources.packKey, set: row })
            .run();
        } catch {
          // A URL collision with another source must never block startup.
        }
      }
    });
  });
}
