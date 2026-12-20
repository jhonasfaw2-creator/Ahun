import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { followTopic, makeUser, resetDb, testDb } from "./db";
import { keywordRules, sources, userSources } from "@/db/schema";
import { ingestAll } from "@/ingest/run";
import type { RawItem } from "@/ingest/parse";
import { setUserSetting, USER_SETTING } from "@/lib/settings";
import { getPosted, getSaved, getStory, getToday } from "@/stories/queries";
import { addKeywordRule, patchState, removeKeywordRule, setDismissed, setPosted, setRead, setSaved } from "@/stories/state";

const NOW = Date.parse("2026-12-10T12:00:00Z");
const ago = (h: number) => NOW - h * 3_600_000;
let db: Db;
let alice: string;
let bob: string;

async function ingest(feeds: Record<string, RawItem[]>, now = NOW) {
  await ingestAll({
    db,
    now,
    hostDelayMs: 0,
    fetcher: async (s) => ({ notModified: false, items: feeds[s.packKey ?? ""] ?? [] }),
  });
}

const item = (guid: string, title: string, hours: number): RawItem => ({
  guid,
  url: `https://news.example.com/${guid}`,
  title,
  summary: `Summary of ${title}`,
  publishedAt: ago(hours),
});

beforeAll(async () => {
  db = await testDb();
});

beforeEach(async () => {
  await resetDb(db);
  alice = await makeUser(db, { id: "alice", name: "Alice", email: "alice@example.com" });
  bob = await makeUser(db, { id: "bob", name: "Bob", email: "bob@example.com" });
});

describe("per-user data isolation", () => {
  it("personal state is isolated between users", async () => {
    await followTopic(db, alice, "world");
    await followTopic(db, bob, "world");
    await ingest({
      "world:bbc": [item("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 3)],
      "world:guardian": [item("b", "Nvidia reveals Blackwell Ultra AI chip at GTC", 2)],
    });

    const [story] = (await getToday(db, alice, { now: NOW })).cards;
    await setSaved(db, alice, story.id, true, NOW);
    await setRead(db, alice, story.id, true, NOW);
    await setPosted(db, alice, story.id, true, NOW);
    await patchState(db, alice, story.id, { notes: "Alice's angle", outline: "{}" }, NOW);

    // Bob sees the same story, but none of Alice's personal state.
    const bobToday = await getToday(db, bob, { now: NOW });
    expect(bobToday.cards).toHaveLength(1);
    expect(bobToday.cards[0]).toMatchObject({ saved: false, read: false, posted: false, hasNotes: false });
    expect(await getSaved(db, bob, NOW)).toEqual([]);
    expect(await getPosted(db, bob, NOW)).toEqual([]);
    const bobStory = (await getStory(db, bob, story.id, NOW))!;
    expect(bobStory).toMatchObject({ notes: "", outline: null, savedAt: null, readAt: null, postedAt: null });

    // Alice still has everything.
    expect((await getStory(db, alice, story.id, NOW))!).toMatchObject({ notes: "Alice's angle", savedAt: NOW, readAt: NOW, postedAt: NOW });
    expect((await getSaved(db, alice, NOW)).map((c) => c.id)).toEqual([story.id]);
    expect((await getPosted(db, alice, NOW)).map((c) => c.id)).toEqual([story.id]);

    // Hiding it for Alice does not hide it for Bob.
    await setDismissed(db, alice, story.id, true, NOW);
    expect((await getToday(db, alice, { now: NOW })).cards).toEqual([]);
    expect((await getToday(db, bob, { now: NOW })).cards).toHaveLength(1);

    // Bob can save the same story without touching Alice's row.
    await setSaved(db, bob, story.id, true, NOW + 1);
    expect((await getSaved(db, alice, NOW)).map((c) => c.id)).toEqual([story.id]);
    expect((await getSaved(db, bob, NOW + 1)).map((c) => c.id)).toEqual([story.id]);
    expect((await getStory(db, alice, story.id, NOW))!.savedAt).toBe(NOW);
  });

  it("feeds use each user's own topics, keywords and settings", async () => {
    await followTopic(db, alice, "world");
    await followTopic(db, bob, "technology");
    await setUserSetting(db, alice, USER_SETTING.feedSize, "1");
    await addKeywordRule(db, alice, "mute", "celebrity", NOW);
    await ingest({
      "world:bbc": [
        item("a", "Celebrity wedding dominates the weekend headlines", 1),
        item("b", "Central bank signals interest rate decision soon", 4),
        item("c", "Harbour dredging plan approved by council", 5),
      ],
      "technology:verge": [
        item("d", "Quirky gadget startup raises seed funding round", 2),
        item("e", "New phone chip promises longer battery life", 3),
      ],
    });

    const aliceToday = await getToday(db, alice, { now: NOW });
    expect(aliceToday.topics.map((t) => t.id)).toEqual(["world"]);
    expect(aliceToday.cards).toHaveLength(1);
    expect(aliceToday.unreadTotal).toBe(2);
    expect(aliceToday.cards.some((c) => c.headline.includes("Celebrity"))).toBe(false);
    expect((await getToday(db, alice, { now: NOW, more: 1 })).cards.map((c) => c.headline)).toEqual([
      "Central bank signals interest rate decision soon",
      "Harbour dredging plan approved by council",
    ]);

    const bobToday = await getToday(db, bob, { now: NOW });
    expect(bobToday.topics.map((t) => t.id)).toEqual(["technology"]);
    expect(bobToday.cards).toHaveLength(2);
    expect(bobToday.cards.every((c) => c.topicId === "technology")).toBe(true);
    expect(bobToday.unreadTotal).toBe(2);
  });

  it("a user cannot remove another user's keyword rule", async () => {
    await addKeywordRule(db, alice, "mute", "football", NOW);
    const [rule] = await db.select().from(keywordRules).where(eq(keywordRules.userId, alice));
    expect(rule).toBeTruthy();

    await removeKeywordRule(db, bob, rule.id);
    expect(await db.select().from(keywordRules).where(eq(keywordRules.id, rule.id))).toHaveLength(1);

    await removeKeywordRule(db, alice, rule.id);
    expect(await db.select().from(keywordRules).where(eq(keywordRules.id, rule.id))).toHaveLength(0);
  });

  it("a disabled source only affects that user", async () => {
    await followTopic(db, alice, "world");
    await followTopic(db, bob, "world");
    await ingest({
      "world:bbc": [item("a", "Harbour dredging plan approved by city council", 2)],
      "world:npr": [item("b", "Parliament passes the new energy bill", 2)],
    });
    const bbc = (await db.select().from(sources).where(eq(sources.packKey, "world:bbc")))[0]!;
    // Alice turns BBC off for herself; the global source stays enabled.
    await db.insert(userSources).values({ userId: alice, sourceId: bbc.id, enabled: false });

    expect((await getToday(db, alice, { now: NOW })).cards.map((c) => c.headline)).toEqual([
      "Parliament passes the new energy bill",
    ]);
    expect((await getToday(db, bob, { now: NOW })).cards.map((c) => c.headline).sort()).toEqual([
      "Harbour dredging plan approved by city council",
      "Parliament passes the new energy bill",
    ]);
    expect((await db.select().from(sources).where(eq(sources.id, bbc.id)))[0]?.enabled).toBe(true);
  });

  it("topic boost is per user", async () => {
    await followTopic(db, alice, "world", 2);
    await followTopic(db, alice, "technology", 1);
    await followTopic(db, bob, "world", 0.5);
    await followTopic(db, bob, "technology", 2);
    await ingest({
      "world:bbc": [item("a", "Harbour dredging plan approved by council", 2)],
      "technology:verge": [item("b", "Quirky gadget startup raises seed funding round", 2)],
    });
    const aliceTop = (await getToday(db, alice, { now: NOW })).cards[0].headline;
    const bobTop = (await getToday(db, bob, { now: NOW })).cards[0].headline;
    expect(aliceTop).toBe("Harbour dredging plan approved by council");
    expect(bobTop).toBe("Quirky gadget startup raises seed funding round");
  });
});
