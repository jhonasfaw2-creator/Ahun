import { sql } from "drizzle-orm";
import { createDb, MEMORY_URL, type Db } from "@/db/client";
import { syncPacks } from "@/packs/sync";

const TABLES = ["users", "sessions", "accounts", "verifications", "topics", "sources", "stories", "items", "story_state", "keyword_rules", "settings", "ingest_runs", "locks"];

/** One in-process Postgres (PGlite) per test file, migrated, not seeded. */
export function testDb(): Promise<Db> {
  return createDb(MEMORY_URL, { seed: false });
}

/** Empty every table and restart ids; then load the built-in packs unless seed is false. */
export async function resetDb(db: Db, opts: { seed?: boolean } = {}): Promise<void> {
  await db.execute(sql.raw(`TRUNCATE ${TABLES.join(", ")} RESTART IDENTITY CASCADE`));
  if (opts.seed !== false) await syncPacks(db);
}
