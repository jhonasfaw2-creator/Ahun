import { sql } from "drizzle-orm";
import type { Db } from "@/db/client";

export const RETENTION_DAYS = 30;

export interface PruneResult {
  stories: number;
  items: number;
  runs: number;
}

/**
 * Delete old stories and items. Saved stories, stories you posted about, and stories with
 * notes are kept forever.
 */
export function pruneOld(db: Db, now = Date.now(), days = RETENTION_DAYS): PruneResult {
  const cutoff = now - days * 24 * 60 * 60 * 1000;
  const s = db.run(sql`
    DELETE FROM stories
    WHERE last_at < ${cutoff}
      AND id NOT IN (
        SELECT story_id FROM story_state
        WHERE saved_at IS NOT NULL OR posted_at IS NOT NULL OR notes <> ''
      )`);
  const i = db.run(sql`DELETE FROM items WHERE published_at < ${cutoff} AND story_id IS NULL`);
  const r = db.run(sql`
    DELETE FROM ingest_runs
    WHERE started_at < ${now - 60 * 24 * 60 * 60 * 1000}`);
  return { stories: s.changes, items: i.changes, runs: r.changes };
}
