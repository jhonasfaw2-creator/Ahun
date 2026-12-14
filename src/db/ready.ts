import { DbUnreachableError, getDb, migrateDb, type Db } from "@/db/client";
import { syncPacks } from "@/packs/sync";

/**
 * The process database, migrated and with the built-in packs loaded. Used at server start and by scripts.
 * When Postgres cannot be reached it prints one clear line and exits with code 1.
 */
export async function readyDb(): Promise<Db> {
  const db = getDb();
  try {
    await migrateDb(db);
    await syncPacks(db);
    return db;
  } catch (err) {
    if (err instanceof DbUnreachableError) {
      console.error(err.message);
      process.exit(1);
    }
    throw err;
  }
}
