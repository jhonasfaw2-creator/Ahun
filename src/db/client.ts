import { PGlite } from "@electric-sql/pglite";
import { vector } from "@electric-sql/pglite-pgvector";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { migrate as migratePg } from "drizzle-orm/node-postgres/migrator";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { drizzle as drizzleLite } from "drizzle-orm/pglite";
import { migrate as migrateLite } from "drizzle-orm/pglite/migrator";
import { Pool } from "pg";
import { cfg } from "@/lib/env";
import * as schema from "@/db/schema";
import { syncPacks } from "@/packs/sync";

/** The database, whichever driver serves it: node-postgres in the app, PGlite in tests. */
export type Db = PgDatabase<PgQueryResultHKT, typeof schema>;

export const MEMORY_URL = "memory://";

interface Handle {
  kind: "pg" | "pglite";
  url: string;
  close: () => Promise<void>;
}
const handles = new WeakMap<Db, Handle>();

/** Thrown when Postgres cannot be reached. The message is safe to print: it never contains the password. */
export class DbUnreachableError extends Error {
  constructor(where: string, reason: string) {
    super(`Cannot reach Postgres at ${where}: ${reason}`);
    this.name = "DbUnreachableError";
  }
}

function hostPort(url: string): string {
  try {
    const u = new URL(url);
    return `${u.hostname}:${u.port || "5432"}`;
  } catch {
    return "(invalid AHUN_DATABASE_URL)";
  }
}

const CONNECTION_CODES = new Set(["ECONNREFUSED", "ENOTFOUND", "EAI_AGAIN", "ETIMEDOUT", "ECONNRESET", "EHOSTUNREACH", "28P01", "3D000"]);

function connectionError(err: unknown): string | null {
  const e = err as { code?: string; message?: string; cause?: { code?: string; message?: string }; errors?: { code?: string }[] };
  const code = e.code ?? e.cause?.code ?? e.errors?.[0]?.code;
  if (code && CONNECTION_CODES.has(code)) return code === "28P01" ? "wrong user or password" : code === "3D000" ? "database does not exist" : code;
  return null;
}

/** Open a database without touching it. `memory://` gives an in-process PGlite with pgvector. */
export function openDb(url: string): Db {
  if (url === MEMORY_URL) {
    const client = new PGlite({ extensions: { vector } });
    const db = drizzleLite(client, { schema }) as unknown as Db;
    handles.set(db, { kind: "pglite", url, close: () => client.close() });
    return db;
  }
  const pool = new Pool({ connectionString: url, max: 10 });
  // An idle client losing its connection must not crash the process.
  pool.on("error", (err) => console.error("[ahun] postgres pool error:", err.message));
  const db = drizzlePg(pool, { schema }) as unknown as Db;
  handles.set(db, { kind: "pg", url, close: () => pool.end() });
  return db;
}

/** Apply pending migrations. */
export async function migrateDb(db: Db): Promise<void> {
  const h = handles.get(db);
  if (!h) throw new Error("migrateDb: unknown database handle");
  const migrationsFolder = cfg().migrationsDir;
  try {
    if (h.kind === "pglite") await migrateLite(db as never, { migrationsFolder });
    else await migratePg(db as never, { migrationsFolder });
  } catch (err) {
    const reason = connectionError(err);
    if (reason && h.kind === "pg") throw new DbUnreachableError(hostPort(h.url), reason);
    throw err;
  }
}

/** Open, migrate and (unless seed is false) sync the built-in topic packs. */
export async function createDb(url: string, opts: { seed?: boolean } = {}): Promise<Db> {
  const db = openDb(url);
  await migrateDb(db);
  if (opts.seed !== false) await syncPacks(db);
  return db;
}

export async function closeHandle(db: Db): Promise<void> {
  await handles.get(db)?.close();
  handles.delete(db);
}

const globalRef = globalThis as unknown as { __ahunDb?: Db };

/** Process-wide database (survives hot reloads). Not migrated here: server start and scripts migrate. */
export function getDb(): Db {
  if (!globalRef.__ahunDb) globalRef.__ahunDb = openDb(cfg().databaseUrl);
  return globalRef.__ahunDb;
}

export async function closeDb(): Promise<void> {
  if (globalRef.__ahunDb) await closeHandle(globalRef.__ahunDb);
  globalRef.__ahunDb = undefined;
}

/** Rows changed by db.execute(), for either driver. */
export function affected(result: unknown): number {
  const r = result as { rowCount?: number | null; affectedRows?: number };
  return r.rowCount ?? r.affectedRows ?? 0;
}

export { schema };
