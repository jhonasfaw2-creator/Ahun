import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle, type BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { cfg } from "@/lib/env";
import * as schema from "@/db/schema";
import { syncPacks } from "@/packs/sync";

export type Db = BetterSQLite3Database<typeof schema> & { $client: Database.Database };

/** Open a SQLite database, apply migrations and (optionally) sync the built-in topic packs. */
export function createDb(file: string, opts: { seed?: boolean } = {}): Db {
  if (file !== ":memory:") fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
  const sqlite = new Database(file);
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("synchronous = NORMAL");
  sqlite.pragma("foreign_keys = ON");
  sqlite.pragma("busy_timeout = 5000");
  const db = drizzle(sqlite, { schema }) as Db;
  migrate(db, { migrationsFolder: cfg().migrationsDir });
  if (opts.seed !== false) syncPacks(db);
  return db;
}

const globalRef = globalThis as unknown as { __ahunDb?: Db };

/** Process-wide singleton (also survives hot reloads in development). */
export function getDb(): Db {
  if (!globalRef.__ahunDb) globalRef.__ahunDb = createDb(cfg().dbPath);
  return globalRef.__ahunDb;
}

export function closeDb(): void {
  globalRef.__ahunDb?.$client.close();
  globalRef.__ahunDb = undefined;
}

export { schema };
