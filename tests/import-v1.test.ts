import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import Database from "better-sqlite3";
import { asc, count, eq } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Db } from "@/db/client";
import { importV1 } from "@/db/import-v1";
import { items, keywordRules, settings, sources, stories, storyState, topics, userSettings, userTopics } from "@/db/schema";
import { makeUser, resetDb, testDb } from "./db";

const T = 1_800_000_000_000;
let dir: string;
let file: string;
let db: Db;
let userId: string;

/** A small v1 database built from the real v1 schema. */
function buildV1(target: string) {
  const s = new Database(target);
  for (const stmt of readFileSync("tests/fixtures/v1-schema.sql", "utf8").split("--> statement-breakpoint")) {
    if (stmt.trim()) s.exec(stmt);
  }
  s.exec(`
    INSERT INTO topics (id, name, description, enabled, boost, position, builtin) VALUES
      ('world', 'World', '', 1, 1.6, 0, 1),
      ('ethiopia', 'Ethiopia', '', 0, 0.5, 9, 1);
    INSERT INTO sources (id, pack_key, topic_id, kind, name, url, enabled, builtin, created_at) VALUES
      (1, 'world:bbc', 'world', 'rss', 'BBC News', 'https://feeds.bbci.co.uk/news/world/rss.xml', 1, 1, ${T}),
      (2, 'ethiopia:gone', 'ethiopia', 'rss', 'Gone Feed', 'https://gone.example/rss', 1, 1, ${T}),
      (7, NULL, 'ethiopia', 'rss', 'My Blog', 'https://blog.example/feed', 1, 0, ${T});
    INSERT INTO stories (id, topic_id, lead_item_id, headline, first_at, last_at, created_at, updated_at) VALUES
      (10, 'world', NULL, 'Talks resume', ${T}, ${T + 5}, ${T}, ${T + 5}),
      (11, 'ethiopia', NULL, 'ዜና', ${T}, ${T}, ${T}, ${T});
    INSERT INTO items (id, source_id, topic_id, story_id, guid, url, canonical_url, title, is_video, published_at, fetched_at) VALUES
      (100, 1, 'world', 10, 'g1', 'https://a/1', 'https://a/1', 'Talks resume', 0, ${T}, ${T}),
      (101, 2, 'world', 10, 'g2', 'https://b/1', 'https://b/1', 'Talks resume again', 1, ${T + 5}, ${T + 5}),
      (102, 7, 'ethiopia', 11, 'g3', 'https://c/1', 'https://c/1', 'ዜና', 0, ${T}, ${T}),
      (103, 7, 'ethiopia', NULL, 'g4', 'https://c/2', 'https://c/2', 'Loose', 0, ${T}, ${T});
    UPDATE stories SET lead_item_id = 100 WHERE id = 10;
    UPDATE stories SET lead_item_id = 102 WHERE id = 11;
    INSERT INTO story_state (story_id, saved_at, notes, updated_at) VALUES (10, ${T + 9}, 'ሰላም', ${T + 9});
    INSERT INTO keyword_rules (id, action, value, created_at) VALUES (3, 'mute', 'football', ${T});
    INSERT INTO settings (key, value) VALUES ('digest.enabled', '1'), ('lastIngestAt', '${T}');
    INSERT INTO locks (name, until, owner) VALUES ('ingest', ${T}, 'old');
  `);
  s.close();
}

beforeAll(async () => {
  dir = mkdtempSync(path.join(tmpdir(), "ahun-v1-"));
  file = path.join(dir, "v1.db");
  buildV1(file);
  db = await testDb();
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));
beforeEach(async () => {
  await resetDb(db, { seed: false });
  userId = await makeUser(db);
});

describe("importV1", () => {
  it("copies every row", async () => {
    const report = await importV1(file, db, userId);
    expect(report).toEqual({
      topics: 2,
      sources: 3,
      stories: 2,
      items: 4,
      storyState: 1,
      keywordRules: 1,
      settings: 2,
      ingestRuns: 0,
    });
    const s = await db.select().from(stories).orderBy(asc(stories.id));
    expect(s.map((r) => [r.id, r.leadItemId])).toEqual([
      [10, 100],
      [11, 102],
    ]);
    const [state] = await db.select().from(storyState);
    expect(state).toMatchObject({ userId, storyId: 10, savedAt: T + 9, notes: "ሰላም" });
    const [rule] = await db.select().from(keywordRules);
    expect(rule).toMatchObject({ userId, action: "mute", value: "football" });
    const choices = await db.select().from(userTopics).orderBy(asc(userTopics.topicId));
    expect(choices.map((r) => [r.topicId, r.enabled, r.boost])).toEqual([
      ["ethiopia", false, 0.5],
      ["world", true, 1.6],
    ]);
    const [video] = await db.select().from(items).where(eq(items.id, 101));
    expect(video.isVideo).toBe(true);
    const [mine] = await db.select().from(sources).where(eq(sources.id, 7));
    expect(mine).toMatchObject({ packKey: null, builtin: false, name: "My Blog" });
  });

  it("moves v1 settings to the user or keeps the global ones", async () => {
    await importV1(file, db, userId);
    const mine = await db.select().from(userSettings).where(eq(userSettings.userId, userId));
    expect(mine.map((r) => [r.key, r.value])).toEqual([["digest.enabled", "1"]]);
    const global = await db.select().from(settings);
    expect(global.map((r) => [r.key, r.value])).toEqual([["lastIngestAt", String(T)]]);
  });

  it("new rows continue after imported ids", async () => {
    await importV1(file, db, userId);
    const [s] = await db
      .insert(stories)
      .values({ topicId: "world", headline: "New", firstAt: T, lastAt: T, createdAt: T, updatedAt: T })
      .returning();
    expect(s.id).toBeGreaterThan(11);
    const [src] = await db
      .insert(sources)
      .values({ topicId: "world", kind: "rss", name: "New", url: "https://new.example/rss", createdAt: T })
      .returning();
    expect(src.id).toBeGreaterThan(7);
  });

  it("imports into a freshly seeded database", async () => {
    await resetDb(db); // built-in packs seeded, as db:migrate leaves it
    const userId = await makeUser(db);
    await importV1(file, db, userId);
    const [world] = await db.select().from(userTopics).where(eq(userTopics.topicId, "world"));
    const [ethiopia] = await db.select().from(userTopics).where(eq(userTopics.topicId, "ethiopia"));
    expect([world.enabled, world.boost]).toEqual([true, 1.6]);
    expect([ethiopia.enabled, ethiopia.boost]).toEqual([false, 0.5]);
    // syncPacks ran afterwards: the catalog is back, and the v1 feed that left it is off
    const [{ n }] = await db.select({ n: count() }).from(topics);
    expect(n).toBe(10);
    const [gone] = await db.select().from(sources).where(eq(sources.id, 2));
    expect(gone.enabled).toBe(false);
    const [bbc] = await db.select().from(sources).where(eq(sources.packKey, "world:bbc"));
    expect(bbc.id).toBe(1);
  });

  it("refuses a non-empty target", async () => {
    await importV1(file, db, userId);
    await expect(importV1(file, db, userId)).rejects.toThrow("Target database already has data");
    const [{ n }] = await db.select({ n: count() }).from(items);
    expect(n).toBe(4);
  });
});
