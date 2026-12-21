import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { Db } from "@/db/client";
import { items, sources } from "@/db/schema";
import { detectLanguage, UNKNOWN_LANGUAGE } from "@/lib/language";
import { backfillItemLanguages } from "@/ingest/language";
import { ingestAll } from "@/ingest/run";
import type { RawItem } from "@/ingest/parse";
import { followTopic, makeUser, resetDb, testDb } from "./db";

const NOW = Date.parse("2026-12-10T12:00:00Z");
const ago = (h: number) => NOW - h * 3_600_000;

let db: Db;

beforeAll(async () => {
  db = await testDb();
});

beforeEach(async () => {
  await resetDb(db);
  const userId = await makeUser(db);
  await followTopic(db, userId, "world");
});

describe("detectLanguage", () => {
  it("detects the main news languages", async () => {
    expect(await detectLanguage("National Bank of Ethiopia issues new foreign exchange directive")).toBe("en");
    expect(await detectLanguage("የኢትዮጵያ ብሔራዊ ባንክ አዲስ የውጭ ምንዛሪ መመሪያ አወጣ")).toBe("am");
    expect(await detectLanguage("Le Premier ministre annonce de nouvelles mesures économiques")).toBe("fr");
    expect(await detectLanguage("رئيس الوزراء يعلن عن إجراءات اقتصادية جديدة")).toBe("ar");
  });

  it("follows the dominant language of mixed-script headlines", async () => {
    expect(await detectLanguage("Nvidia አዲስ ቺፕ በGTC አውደ ርዕስ አሳወቀች")).toBe("am");
    expect(await detectLanguage("Ethiopia and ኢትዮጵያ sign a new trade agreement in Addis Ababa")).toBe("en");
  });

  it("returns und for empty, short or ambiguous text", async () => {
    for (const text of ["", "   ", "!!!", "12345", "OK", "AI", "COVID-19", "https://example.com/news"]) {
      expect(await detectLanguage(text)).toBe(UNKNOWN_LANGUAGE);
    }
  });
});

describe("ingest language", () => {
  it("stores the detected language of every new item", async () => {
    const a = (
      await db
        .insert(sources)
        .values({ packKey: "test-en", topicId: "world", kind: "rss", name: "English Test", url: "https://en.test/feed", createdAt: NOW })
        .returning()
    )[0];
    const b = (
      await db
        .insert(sources)
        .values({ packKey: "test-am", topicId: "world", kind: "rss", name: "Amharic Test", url: "https://am.test/feed", createdAt: NOW })
        .returning()
    )[0];
    const bySource = new Map<number, RawItem[]>([
      [a.id, [{ guid: "en-1", url: "https://en.test/1", title: "National Bank of Ethiopia issues new foreign exchange directive", publishedAt: ago(1) }]],
      [b.id, [{ guid: "am-1", url: "https://am.test/1", title: "የኢትዮጵያ ብሔራዊ ባንክ አዲስ የውጭ ምንዛሪ መመሪያ አወጣ", publishedAt: ago(1) }]],
    ]);

    await ingestAll({
      db,
      now: NOW,
      hostDelayMs: 0,
      fetcher: async (source) => ({ notModified: false, items: bySource.get(source.id) ?? [] }),
    });

    const rows = await db.select({ title: items.title, language: items.language }).from(items);
    expect(rows).toHaveLength(2);
    expect(rows.find((r) => r.title.startsWith("National Bank"))?.language).toBe("en");
    expect(rows.find((r) => r.title.startsWith("የኢትዮጵያ"))?.language).toBe("am");
  });
});

describe("backfillItemLanguages", () => {
  it("fills only und rows and never overwrites a detected language", async () => {
    const source = (
      await db
        .insert(sources)
        .values({ packKey: "test-backfill", topicId: "world", kind: "rss", name: "Backfill Test", url: "https://bf.test/feed", createdAt: NOW })
        .returning()
    )[0];
    const base = { sourceId: source.id, topicId: "world", summary: "", fetchedAt: NOW, publishedAt: ago(1) };
    await db.insert(items).values([
      { ...base, guid: "1", url: "https://bf.test/1", canonicalUrl: "bf.test/1", title: "Parliament passes the new energy bill after a long debate" },
      { ...base, guid: "2", url: "https://bf.test/2", canonicalUrl: "bf.test/2", title: "ፓርላማ አዲሱን የኢነርጂ ረቂቅ አጸደቀ", tokens: "" },
      { ...base, guid: "3", url: "https://bf.test/3", canonicalUrl: "bf.test/3", title: "ፓርላማ አዲሱን የኢነርጂ ረቂቅ አጸደቀ", tokens: "", language: "en" },
      { ...base, guid: "4", url: "https://bf.test/4", canonicalUrl: "bf.test/4", title: "OK", tokens: "" },
    ]);

    const first = await backfillItemLanguages(db, { batchSize: 2 });
    expect(first.updated).toBe(2);
    const after = await db.select({ guid: items.guid, language: items.language }).from(items);
    const byGuid = new Map(after.map((r) => [r.guid, r.language]));
    expect(byGuid.get("1")).toBe("en");
    expect(byGuid.get("2")).toBe("am");
    expect(byGuid.get("3")).toBe("en"); // deliberately set; never overwritten
    expect(byGuid.get("4")).toBe("und");

    const second = await backfillItemLanguages(db);
    expect(second.updated).toBe(0);
    expect((await db.select().from(items)).find((r) => r.guid === "1")?.language).toBe("en");
  });
});
