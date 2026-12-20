import Database from "better-sqlite3";
import { count, eq, getTableColumns, sql } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import type { Db } from "@/db/client";
import {
  ingestRuns,
  items,
  keywordRules,
  settings,
  sources,
  stories,
  storyState,
  topics,
  users,
  userSettings,
  userTopics,
} from "@/db/schema";
import { SETTING } from "@/lib/settings";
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

async function insertChunks(tx: Db, table: PgTable, rows: Record<string, unknown>[]): Promise<void> {
  if (!rows.length) return;
  for (let i = 0; i < rows.length; i += CHUNK) {
    await tx.insert(table).values(rows.slice(i, i + CHUNK) as never);
  }
}

/**
 * Copy a v1 SQLite database into an empty (or freshly seeded) Postgres database,
 * keeping every id so links between rows survive. Shared news goes to the shared tables;
 * the v1 single user's topics, story state, keywords and settings go to `userId`.
 * Runs in one transaction.
 */
export async function importV1(sqlitePath: string, db: Db, userId: string): Promise<ImportReport> {
  const src = new Database(sqlitePath, { readonly: true, fileMustExist: true });
  try {
    const read = (name: string) => src.prepare(`select * from ${name}`).all() as Record<string, unknown>[];
    const report = {} as ImportReport;

    await db.transaction(async (tx) => {
      const [user] = await tx.select({ id: users.id }).from(users).where(eq(users.id, userId)).limit(1);
      if (!user) throw new Error(`Unknown user: ${userId}`);

      const [{ n: existingStories }] = await tx.select({ n: count() }).from(stories);
      const [{ n: userSourcesCount }] = await tx.select({ n: count() }).from(sources).where(eq(sources.builtin, false));
      if (existingStories > 0 || userSourcesCount > 0) throw new Error("Target database already has data");

      // Only the built-in packs are here (no stories, no user sources): v1's own rows replace them.
      await tx.delete(sources);
      await tx.delete(topics);
      await tx.delete(settings);

      // --- Shared catalog and news ---
      const topicRaw = read("topics");
      const topicRows = topicRaw.map((raw) => toRow(topics, raw));
      await insertChunks(tx as unknown as Db, topics, topicRows);
      report.topics = topicRows.length;

      const sourceRows = read("sources").map((raw) => toRow(sources, raw));
      if (sourceRows.length) await tx.insert(sources).values(sourceRows as never);
      report.sources = sourceRows.length;

      const leads: { id: number; lead: number }[] = [];
      const storyRaw = read("stories");
      const storyRows = storyRaw.map((raw) => {
        if (raw.lead_item_id != null) {
          // Items are inserted after stories, so the lead link is set once they exist.
          leads.push({ id: raw.id as number, lead: raw.lead_item_id as number });
          return toRow(stories, { ...raw, lead_item_id: null });
        }
        return toRow(stories, raw);
      });
      await insertChunks(tx as unknown as Db, stories, storyRows);
      report.stories = storyRows.length;

      const itemRows = read("items").map((raw) => toRow(items, raw));
      await insertChunks(tx as unknown as Db, items, itemRows);
      report.items = itemRows.length;

      for (const { id, lead } of leads) {
        await tx.update(stories).set({ leadItemId: lead }).where(eq(stories.id, id));
      }

      // --- The v1 user's personal choices ---
      const userTopicRows = topicRaw.map((raw) => ({
        userId,
        topicId: raw.id as string,
        enabled: Boolean(raw.enabled),
        boost: typeof raw.boost === "number" ? raw.boost : 1,
      }));
      await insertChunks(tx as unknown as Db, userTopics, userTopicRows);

      const stateRows = read("story_state").map((raw) => ({ ...toRow(storyState, raw), userId }));
      await insertChunks(tx as unknown as Db, storyState, stateRows);
      report.storyState = stateRows.length;

      const keywordRows = read("keyword_rules").map((raw) => ({ ...toRow(keywordRules, raw), userId }));
      await insertChunks(tx as unknown as Db, keywordRules, keywordRows);
      report.keywordRules = keywordRows.length;

      const globalKeys = new Set<string>(Object.values(SETTING));
      const settingRows = read("settings");
      const globalSettings: Record<string, unknown>[] = [];
      const userSettingRows: Record<string, unknown>[] = [];
      for (const raw of settingRows) {
        const key = String(raw.key);
        const value = String(raw.value);
        if (globalKeys.has(key)) globalSettings.push({ key, value });
        else userSettingRows.push({ userId, key, value });
      }
      await insertChunks(tx as unknown as Db, settings, globalSettings);
      await insertChunks(tx as unknown as Db, userSettings, userSettingRows);
      report.settings = settingRows.length;

      const runRows = read("ingest_runs").map((raw) => toRow(ingestRuns, raw));
      await insertChunks(tx as unknown as Db, ingestRuns, runRows);
      report.ingestRuns = runRows.length;

      for (const name of IDENTITY_TABLES) {
        await tx.execute(sql.raw(`select setval(pg_get_serial_sequence('${name}', 'id'), coalesce(max(id), 1)) from ${name}`));
      }
    });

    await syncPacks(db); // catalog changes since v1 apply on top of the imported choices
    return report;
  } finally {
    src.close();
  }
}
