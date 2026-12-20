import Database from "better-sqlite3";
import { count, eq, getTableColumns, getTableName, sql } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import type { Db } from "@/db/client";
import { ingestRuns, items, keywordRules, settings, sources, stories, storyState, topics } from "@/db/schema";
import { syncPacks } from "@/packs/sync";

export interface ImportReport {
  topics: number;
  sources: number;
  stories: number;
  items: number;
  storyState: number;
  keywordRules: number;
  settings: number;
  ingestRuns: number;
}

/** Import order: every table after the ones it references. `locks` is not carried over. */
const TABLES = [
  ["topics", topics],
  ["sources", sources],
  ["stories", stories],
  ["items", items],
  ["storyState", storyState],
  ["keywordRules", keywordRules],
  ["settings", settings],
  ["ingestRuns", ingestRuns],
] as const satisfies readonly (readonly [keyof ImportReport, PgTable])[];

/** Tables with an identity id whose sequence must continue after the imported ids. */
const IDENTITY_TABLES = ["sources", "stories", "items", "keyword_rules", "ingest_runs"];

/** Stay well under Postgres' 65,535 bind parameters per statement. */
const CHUNK = 500;

/** Turn a SQLite row (snake_case, 0/1 booleans) into a Drizzle insert value for `table`. */
function toRow(table: PgTable, raw: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, col] of Object.entries(getTableColumns(table))) {
    if (!(col.name in raw)) continue; // a column v1 did not have keeps its default
    const v = raw[col.name];
    out[key] = col.dataType === "boolean" && v !== null ? Boolean(v) : v;
  }
  return out;
}

/**
 * Copy a v1 SQLite database into an empty (or freshly seeded) Postgres database,
 * keeping every id so links between rows survive. Runs in one transaction.
 */
export async function importV1(sqlitePath: string, db: Db): Promise<ImportReport> {
  const src = new Database(sqlitePath, { readonly: true, fileMustExist: true });
  try {
    const read = (name: string) => src.prepare(`select * from ${name}`).all() as Record<string, unknown>[];
    const report = {} as ImportReport;

    await db.transaction(async (tx) => {
      const [{ n: storyRows }] = await tx.select({ n: count() }).from(stories);
      const [{ n: userSources }] = await tx.select({ n: count() }).from(sources).where(eq(sources.builtin, false));
      if (storyRows > 0 || userSources > 0) throw new Error("Target database already has data");

      // Only the built-in packs are here (no stories, no user sources): v1's own rows replace them.
      await tx.delete(sources);
      await tx.delete(topics);
      await tx.delete(settings);

      const leads: { id: number; lead: number }[] = [];
      for (const [key, table] of TABLES) {
        const name = getTableName(table);
        const rows = read(name).map((raw) => {
          if (name === "stories" && raw.lead_item_id != null) {
            // Items are inserted after stories, so the lead link is set once they exist.
            leads.push({ id: raw.id as number, lead: raw.lead_item_id as number });
            return toRow(table, { ...raw, lead_item_id: null });
          }
          return toRow(table, raw);
        });
        for (let i = 0; i < rows.length; i += CHUNK) {
          await tx.insert(table).values(rows.slice(i, i + CHUNK));
        }
        report[key] = rows.length;
      }

      for (const { id, lead } of leads) {
        await tx.update(stories).set({ leadItemId: lead }).where(eq(stories.id, id));
      }
      for (const name of IDENTITY_TABLES) {
        await tx.execute(
          sql.raw(`select setval(pg_get_serial_sequence('${name}', 'id'), coalesce(max(id), 1)) from ${name}`),
        );
      }
    });

    await syncPacks(db); // catalog changes since v1 apply on top of the imported choices
    return report;
  } finally {
    src.close();
  }
}
