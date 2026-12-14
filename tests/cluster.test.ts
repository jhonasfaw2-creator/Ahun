import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { resetDb, testDb } from "./db";
import { items, sources, stories, topics } from "@/db/schema";
import { ingestAll } from "@/ingest/run";
import type { RawItem } from "@/ingest/parse";
import { isSameStory, makeSig, similarity } from "@/stories/cluster";
import { titleTokens } from "@/lib/text";

const sim = (a: string, b: string) => similarity(titleTokens(a), titleTokens(b));

describe("similarity", () => {
  it("scores the same event from different outlets high", async () => {
    const s = sim("Nvidia unveils Blackwell Ultra chip at GTC conference", "Nvidia reveals Blackwell Ultra AI chip at GTC");
    expect(s.score).toBeGreaterThan(0.6);
    expect(s.shared).toBeGreaterThanOrEqual(4);
  });
  it("scores unrelated headlines low", async () => {
    const s = sim("Nvidia unveils Blackwell Ultra chip at GTC conference", "Parliament passes the new energy bill after long debate");
    expect(s.score).toBeLessThan(0.2);
  });
});

describe("isSameStory", () => {
  const same = (a: string, b: string) =>
    isSameStory({ canonicalUrl: "a.test/1", sig: makeSig(titleTokens(a)) }, { canonicalUrl: "b.test/2", sig: makeSig(titleTokens(b)) });

  it("matches the same event worded differently", async () => {
    expect(same("Nvidia unveils Blackwell Ultra chip at GTC conference", "At GTC, Nvidia introduces Blackwell Ultra processor")).toBe(true);
    expect(same("Heavy rain floods streets across the capital", "Capital streets flooded after heavy rain")).toBe(true);
    expect(same("Apple unveils new M5 chip for the Mac", "Apple's M5 chip unveiled for Mac")).toBe(true);
  });

  it("does not merge different events that share generic news words", async () => {
    expect(same("Police arrest man after shooting in city centre", "Police arrest woman after stabbing in city centre")).toBe(false);
    expect(same("Minister resigns over budget row", "Minister announces new budget for schools")).toBe(false);
    expect(same("Apple reports record quarterly revenue", "Microsoft reports record quarterly revenue")).toBe(false);
  });

  it("always matches an identical canonical URL", async () => {
    expect(isSameStory({ canonicalUrl: "x.test/a", sig: makeSig([]) }, { canonicalUrl: "x.test/a", sig: makeSig(["foo"]) })).toBe(true);
  });
});

/** Run ingest with canned feeds, keyed by source packKey. */
async function ingestCanned(db: Db, feeds: Record<string, RawItem[]>, now: number) {
  const bySource = new Map((await db.select().from(sources)).map((s) => [s.packKey, s]));
  await ingestAll({
    db,
    now,
    hostDelayMs: 0,
    fetcher: async (source) => ({ notModified: false, items: feeds[source.packKey ?? ""] ?? [] }),
  });
  return bySource;
}

const NOW = Date.parse("2026-12-10T12:00:00Z");
const ago = (h: number) => NOW - h * 3_600_000;
let db: Db;

beforeAll(async () => {
  db = await testDb();
});

beforeEach(async () => {
  await resetDb(db);
  await db.update(topics).set({ enabled: true }).where(eq(topics.id, "world"));
  await db.update(topics).set({ enabled: true }).where(eq(topics.id, "technology"));
});

const item = (guid: string, title: string, hours: number, extra: Partial<RawItem> = {}): RawItem => ({
  guid,
  url: `https://news.example.com/${guid}`,
  title,
  publishedAt: ago(hours),
  summary: "",
  ...extra,
});

describe("clustering", () => {
  it("merges the same story from three outlets and leads with the most trusted source", async () => {
    await ingestCanned(
      db,
      {
        "world:bbc": [item("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 3, { summary: "Nvidia has shown its newest chip." })],
        "world:guardian": [item("b", "Nvidia reveals Blackwell Ultra AI chip at GTC", 2)],
        "world:npr": [item("c", "At GTC, Nvidia introduces Blackwell Ultra processor", 1)],
        "world:dw": [item("d", "Parliament passes the new energy bill after a long debate", 1)],
      },
      NOW,
    );
    const all = (await db.select().from(stories));
    expect(all).toHaveLength(2);
    const nvidia = all.find((s) => s.headline.includes("Nvidia"))!;
    expect(nvidia.sourceCount).toBe(3);
    expect(nvidia.itemCount).toBe(3);
    expect(nvidia.headline).toBe("Nvidia unveils Blackwell Ultra chip at GTC conference"); // BBC has weight 1.2
    expect(nvidia.summary).toBe("Nvidia has shown its newest chip.");
    expect(nvidia.firstAt).toBe(ago(3));
    expect(nvidia.lastAt).toBe(ago(1));
    expect(nvidia.coverage).toBeCloseTo(1.2 + 1 + 1, 5);
  });

  it("joins a new item to an existing story on a later run", async () => {
    await ingestCanned(db, { "world:bbc": [item("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 5)] }, NOW);
    expect((await db.select().from(stories))).toHaveLength(1);
    await ingestCanned(db, { "world:guardian": [item("b", "Nvidia reveals Blackwell Ultra AI chip at GTC", 1)] }, NOW + 1000);
    const all = (await db.select().from(stories));
    expect(all).toHaveLength(1);
    expect(all[0].sourceCount).toBe(2);
  });

  it("merges two stories when an item bridges them", async () => {
    await ingestCanned(
      db,
      {
        "world:bbc": [item("x", "Fed holds interest rates steady as inflation cools", 6, { url: "https://news.example.com/shared" })],
        "world:npr": [item("y", "Federal Reserve leaves rates unchanged amid cooling inflation", 5)],
      },
      NOW,
    );
    expect((await db.select().from(stories))).toHaveLength(2);

    // Same URL as the first item, headline close to the second one.
    await ingestCanned(
      db,
      { "world:guardian": [item("z", "Fed holds rates as inflation cooling, Federal Reserve unchanged", 2, { url: "https://news.example.com/shared" })] },
      NOW + 1000,
    );
    const all = (await db.select().from(stories));
    expect(all).toHaveLength(1);
    expect(all[0].itemCount).toBe(3);
    expect(all[0].sourceCount).toBe(3);
    expect((await db.select().from(items).where(eq(items.storyId, all[0].id)))).toHaveLength(3);
  });

  it("clusters by identical URL even when headlines differ (Hacker News + a news site)", async () => {
    const url = "https://www.example.org/post/launch?utm_source=hn";
    await ingestCanned(
      db,
      {
        "technology:verge": [item("v1", "A quiet launch that changes everything for open hardware", 4, { url: "https://example.org/post/launch" })],
        "technology:hn": [item("1234", "Show HN: our project", 3, { url, points: 250 })],
      },
      NOW,
    );
    const all = (await db.select().from(stories));
    expect(all).toHaveLength(1);
    expect(all[0].maxPoints).toBe(250);
  });

  it("never clusters across topics", async () => {
    await ingestCanned(
      db,
      {
        "world:bbc": [item("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 3)],
        "technology:verge": [item("b", "Nvidia unveils Blackwell Ultra chip at GTC conference", 3)],
      },
      NOW,
    );
    expect((await db.select().from(stories))).toHaveLength(2);
  });

  it("does not merge stories published days apart", async () => {
    await ingestCanned(db, { "world:bbc": [item("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 120)] }, NOW);
    await ingestCanned(db, { "world:guardian": [item("b", "Nvidia reveals Blackwell Ultra AI chip at GTC", 1)] }, NOW + 1000);
    expect((await db.select().from(stories))).toHaveLength(2);
  });
});
