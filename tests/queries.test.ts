import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { followTopic, makeUser, resetDb, testDb } from "./db";
import { items, sources, stories, topics } from "@/db/schema";
import { ingestAll } from "@/ingest/run";
import type { RawItem } from "@/ingest/parse";
import { setUserSetting, USER_SETTING } from "@/lib/settings";
import { getPosted, getSaved, getStory, getToday, searchStories } from "@/stories/queries";
import { addKeywordRule, patchState, recordVisit, setDismissed, setPosted, setRead, setSaved } from "@/stories/state";
import { postStreak } from "@/lib/time";

const NOW = Date.parse("2026-12-10T12:00:00Z");
const ago = (h: number) => NOW - h * 3_600_000;
let db: Db;
let user: string;

async function ingest(feeds: Record<string, RawItem[]>, now = NOW) {
  await ingestAll({
    db,
    now,
    hostDelayMs: 0,
    fetcher: async (s) => ({ notModified: false, items: feeds[s.packKey ?? ""] ?? [] }),
  });
}
const it1 = (guid: string, title: string, hours: number, extra: Partial<RawItem> = {}): RawItem => ({
  guid,
  url: `https://news.example.com/${guid}`,
  title,
  summary: `Summary of ${title}`,
  publishedAt: ago(hours),
  ...extra,
});
const enable = async (...ids: string[]) => {
  for (const id of ids) await followTopic(db, user, id);
};

beforeEach(async () => {
  await resetDb(db);
  user = await makeUser(db);
});

beforeAll(async () => {
  db = await testDb();
});


describe("getToday", () => {
  it("returns nothing until a topic is enabled", async () => {
    expect(await getToday(db, user, { now: NOW })).toMatchObject({ cards: [], enabledTopicCount: 0 });
  });

  it("ranks stories covered by more outlets higher and shows source chips", async () => {
    await enable("world");
    await ingest({
      "world:bbc": [it1("1", "Nvidia unveils Blackwell Ultra chip at GTC conference", 4), it1("9", "Minor local council election result announced", 2)],
      "world:guardian": [it1("2", "Nvidia reveals Blackwell Ultra AI chip at GTC", 3)],
      "world:npr": [it1("3", "At GTC, Nvidia introduces Blackwell Ultra processor", 3)],
    });
    const today = await getToday(db, user, { now: NOW });
    expect(today.cards).toHaveLength(2);
    expect(today.cards[0].headline).toContain("Nvidia");
    expect(today.cards[0].sourceCount).toBe(3);
    expect(today.cards[0].sources.map((s) => s.name)).toEqual(["BBC News", "The Guardian", "NPR"]);
    expect(today.unreadTotal).toBe(2);
  });

  it("prefers fresh stories over old ones with equal coverage", async () => {
    await enable("world");
    await ingest({ "world:bbc": [it1("old", "Old story about harbour dredging plans", 30), it1("new", "Fresh story about airport expansion vote", 1)] });
    expect((await getToday(db, user, { now: NOW })).cards.map((c) => c.headline)).toEqual(["Fresh story about airport expansion vote", "Old story about harbour dredging plans"]);
  });

  it("drops read and dismissed stories, and lists read ones in the read view", async () => {
    await enable("world");
    await ingest({ "world:bbc": [it1("a", "Story about the harbour dredging plan", 2), it1("b", "Story about the airport expansion vote", 3), it1("c", "Story about the new rail timetable", 4)] });
    const [a, b] = (await getToday(db, user, { now: NOW })).cards;
    await setRead(db, user, a.id, true, NOW);
    await setDismissed(db, user, b.id, true, NOW);
    const today = await getToday(db, user, { now: NOW });
    expect(today.cards).toHaveLength(1);
    expect(today.readCount).toBe(1);
    expect((await getToday(db, user, { now: NOW, view: "read" })).cards.map((c) => c.id)).toEqual([a.id]);
  });

  it("applies mute and boost keywords", async () => {
    await enable("world");
    await ingest({
      "world:bbc": [it1("a", "Celebrity wedding dominates the weekend headlines", 1), it1("b", "Central bank signals interest rate decision soon", 5), it1("c", "Harbour dredging plan approved by council", 4)],
    });
    await addKeywordRule(db, user, "mute", "celebrity", NOW);
    let cards = (await getToday(db, user, { now: NOW })).cards;
    expect(cards.map((c) => c.id)).toHaveLength(2);
    expect(cards.some((c) => c.headline.includes("Celebrity"))).toBe(false);

    const before = cards.findIndex((c) => c.headline.includes("Harbour"));
    await addKeywordRule(db, user, "boost", "harbour", NOW);
    cards = (await getToday(db, user, { now: NOW })).cards;
    expect(cards.findIndex((c) => c.headline.includes("Harbour"))).toBeLessThanOrEqual(before);
    expect(cards[0].headline).toContain("Harbour");
  });

  it("hides stories whose only sources are switched off", async () => {
    await enable("world");
    await ingest({
      "world:bbc": [it1("a", "Harbour dredging plan approved by city council", 2)],
      "world:npr": [it1("b", "Parliament passes the new energy bill", 2)],
    });
    const bbc = (await db.select().from(sources).where(eq(sources.packKey, "world:bbc")))[0]!;
    await db.update(sources).set({ enabled: false }).where(eq(sources.id, bbc.id));
    expect((await getToday(db, user, { now: NOW })).cards.map((c) => c.headline)).toEqual(["Parliament passes the new energy bill"]);
  });

  it("filters by topic and balances topics when mixed", async () => {
    await enable("world", "technology");
    await ingest({
      "world:bbc": [1, 2, 3, 4, 5].map((n) => it1(`w${n}`, `World headline number ${n} about elections and treaties`, n)),
      "world:npr": [1, 2, 3, 4, 5].map((n) => it1(`w${n}b`, `World headline number ${n} about elections and treaties`, n)),
      "technology:verge": [it1("t1", "Quirky gadget startup raises seed funding round", 2)],
    });
    const mixed = await getToday(db, user, { now: NOW });
    expect(mixed.cards.map((c) => c.topicId)).toContain("technology");
    const techOnly = await getToday(db, user, { now: NOW, topic: "technology" });
    expect(techOnly.cards).toHaveLength(1);
    expect(mixed.topics.map((t) => t.id).sort()).toEqual(["technology", "world"]);
  });

  it("limits the feed to the feed size and offers more", async () => {
    await enable("world");
    await setUserSetting(db, user, USER_SETTING.feedSize, "3");
    const headlines = [
      "Harbour dredging plan approved by council",
      "Airport expansion vote delayed again",
      "New rail timetable cuts commuter delays",
      "Teachers union announces strike ballot",
      "Wildfire forces evacuation near Lisbon",
      "Scientists discover ancient cave paintings in Sulawesi",
      "Bank of Japan raises interest rates",
      "Marathon record broken in Valencia",
    ];
    await ingest({ "world:bbc": headlines.map((h, n) => it1(`m${n}`, h, n + 1)) });
    const first = await getToday(db, user, { now: NOW });
    expect(first.cards).toHaveLength(3);
    expect(first.hasMore).toBe(true);
    expect(first.unreadTotal).toBe(8);
    expect((await getToday(db, user, { now: NOW, more: 1 })).cards).toHaveLength(8);
    expect((await getToday(db, user, { now: NOW, more: 1 })).hasMore).toBe(false);
  });

  it("marks stories that arrived since the previous visit as new", async () => {
    await enable("world");
    await ingest({ "world:bbc": [it1("a", "Early story about harbour dredging plans", 6)] }, NOW - 5 * 3_600_000);
    await recordVisit(db, user, NOW - 4 * 3_600_000);
    await recordVisit(db, user, NOW - 1000); // a new session starts: the previous visit is now remembered
    await ingest({ "world:bbc": [it1("b", "Later story about airport expansion vote", 1)] }, NOW);
    const cards = (await getToday(db, user, { now: NOW })).cards;
    expect(cards.find((c) => c.headline.startsWith("Later"))?.isNew).toBe(true);
    expect(cards.find((c) => c.headline.startsWith("Early"))?.isNew).toBe(false);
    expect((await getToday(db, user, { now: NOW })).newCount).toBe(1);
  });
});

describe("story, saved, posted, search", () => {
  beforeEach(async () => {
    await enable("world");
    await ingest({
      "world:bbc": [it1("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 3), it1("z", "Parliament passes the new energy bill", 2)],
      "world:guardian": [it1("b", "Nvidia reveals Blackwell Ultra AI chip at GTC", 2)],
    });
  });

  it("returns a story with every outlet's version", async () => {
    const id = (await getToday(db, user, { now: NOW })).cards.find((c) => c.headline.includes("Nvidia"))!.id;
    const story = (await getStory(db, user, id, NOW))!;
    expect(story.items.map((i) => i.source.name)).toEqual(["BBC News", "The Guardian"]);
    expect(story.card.sourceCount).toBe(2);
    expect(await getStory(db, user, 99999, NOW)).toBeNull();
  });

  it("saves and lists stories, newest save first", async () => {
    const [a, b] = (await getToday(db, user, { now: NOW })).cards;
    await setSaved(db, user, a.id, true, NOW - 1000);
    await setSaved(db, user, b.id, true, NOW);
    expect((await getSaved(db, user, NOW)).map((c) => c.id)).toEqual([b.id, a.id]);
    await setSaved(db, user, b.id, false, NOW);
    expect((await getSaved(db, user, NOW)).map((c) => c.id)).toEqual([a.id]);
    expect(await patchState(db, user, 424242, { savedAt: NOW })).toBe(false);
  });

  it("tracks posted stories", async () => {
    const [a] = (await getToday(db, user, { now: NOW })).cards;
    await setPosted(db, user, a.id, true, NOW);
    expect(await getPosted(db, user, NOW)).toHaveLength(1);
    expect((await getPosted(db, user, NOW))[0].postedAt).toBe(NOW);
    expect((await getStory(db, user, a.id, NOW))?.card.posted).toBe(true);
  });

  it("finds stories by every word, ignoring case, and survives odd input", async () => {
    expect(await searchStories(db, user, "blackwell GTC", NOW)).toHaveLength(1);
    expect(await searchStories(db, user, '"energy bill"', NOW)).toHaveLength(1);
    expect(await searchStories(db, user, "blackwell energy", NOW)).toHaveLength(0);
    expect(await searchStories(db, user, "100%_", NOW)).toHaveLength(0);
    expect(await searchStories(db, user, "'; drop table items; --", NOW)).toHaveLength(0);
    expect(await searchStories(db, user, "a", NOW)).toEqual([]);
  });
});

describe("postStreak", () => {
  const day = 86_400_000;
  it("counts consecutive days ending today or yesterday", async () => {
    expect(postStreak([NOW, NOW - day, NOW - 2 * day], NOW, "UTC")).toBe(3);
    expect(postStreak([NOW - day, NOW - 2 * day], NOW, "UTC")).toBe(2);
    expect(postStreak([NOW - 3 * day], NOW, "UTC")).toBe(0);
    expect(postStreak([], NOW, "UTC")).toBe(0);
  });
});

describe("search on Postgres", () => {
  it("search ignores case and matches Amharic", async () => {
    await resetDb(db, { seed: false });
    await db.insert(topics).values({ id: "t", name: "T" });
    const [src] = await db.insert(sources).values({ topicId: "t", kind: "rss", name: "S", url: "https://s.test/feed", createdAt: NOW }).returning();
    const titles = ["Nvidia unveils new chip", "የኢትዮጵያ ብሔራዊ ባንክ አዲስ መመሪያ አወጣ"];
    for (const [i, title] of titles.entries()) {
      const [story] = await db.insert(stories).values({ topicId: "t", headline: title, firstAt: ago(1), lastAt: ago(1), createdAt: NOW, updatedAt: NOW }).returning();
      await db.insert(items).values({ sourceId: src.id, topicId: "t", storyId: story.id, guid: `g${i}`, url: `https://s.test/${i}`, canonicalUrl: `https://s.test/${i}`, title, publishedAt: ago(1), fetchedAt: NOW });
    }
    expect((await searchStories(db, user, "nvidia", NOW)).map((c) => c.headline)).toEqual([titles[0]]);
    expect((await searchStories(db, user, "ብሔራዊ", NOW)).map((c) => c.headline)).toEqual([titles[1]]);
    expect(await searchStories(db, user, "50%", NOW)).toEqual([]);
  });
});
