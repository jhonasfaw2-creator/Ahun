import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { sources } from "@/db/schema";
import { apiError, apiUser, json } from "@/api/http";
import {
  handleMe,
  handlePosted,
  handleSaved,
  handleSearch,
  handleSources,
  handleStory,
  handleToday,
  handleTopics,
} from "@/api/v1";
import { ingestAll } from "@/ingest/run";
import type { RawItem } from "@/ingest/parse";
import { setSourceEnabled } from "@/sources/service";
import { patchState, setPosted, setRead, setSaved } from "@/stories/state";
import { followTopic, makeUser, resetDb, testDb } from "./db";

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));

const NOW = Date.parse("2026-12-10T12:00:00Z");
const ago = (h: number) => NOW - h * 3_600_000;
let db: Db;
let userA: string;
let userB: string;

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

const body = async <T = Record<string, unknown>>(res: Response): Promise<T> => (await res.json()) as T;

beforeAll(async () => {
  db = await testDb();
});

beforeEach(async () => {
  await resetDb(db);
  userA = await makeUser(db, { id: "reader-a", name: "A", country: "ET", language: "am" });
  userB = await makeUser(db, { id: "reader-b", name: "B" });
});

describe("http helpers", () => {
  it("sets no-store and returns the shared error shape", async () => {
    const ok = json({ hello: "world" });
    expect(ok.headers.get("cache-control")).toBe("no-store");
    expect(await ok.json()).toEqual({ hello: "world" });

    const err = apiError(404, "not_found", "Story not found.");
    expect(err.status).toBe(404);
    expect(err.headers.get("cache-control")).toBe("no-store");
    expect(await err.json()).toEqual({ error: { code: "not_found", message: "Story not found." } });
  });

  it("returns null from apiUser without a session instead of redirecting", async () => {
    expect(await apiUser()).toBeNull();
  });
});

describe("GET /me", () => {
  it("returns only the profile fields the client needs", async () => {
    const res = handleMe({ id: userA, email: `${userA}@example.com`, name: "A", country: "ET", language: "am" });
    expect(res.status).toBe(200);
    expect(await body(res)).toEqual({ id: userA, email: `${userA}@example.com`, name: "A", country: "ET", language: "am" });
  });
});

describe("GET /today", () => {
  beforeEach(async () => {
    await followTopic(db, userA, "world");
    await ingest({
      "world:bbc": [item("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 3), item("b", "Parliament passes the new energy bill", 2)],
      "world:guardian": [item("c", "Nvidia reveals Blackwell Ultra AI chip at GTC", 2)],
    });
  });

  it("returns the requesting user's feed and counts", async () => {
    const res = await handleToday(db, userA, new URLSearchParams(), NOW);
    expect(res.status).toBe(200);
    const data = await body<{ cards: Array<{ id: number; headline: string }>; unreadTotal: number; enabledTopicCount: number }>(res);
    expect(data.cards).toHaveLength(2);
    expect(data.unreadTotal).toBe(2);
    expect(data.enabledTopicCount).toBe(1);
    expect(data.cards[0]?.headline).toContain("Nvidia");

    const other = await body<{ cards: unknown[]; enabledTopicCount: number }>(await handleToday(db, userB, new URLSearchParams(), NOW));
    expect(other.cards).toHaveLength(0);
    expect(other.enabledTopicCount).toBe(0);
  });

  it("keeps read and saved state per user", async () => {
    const cards = (await body<{ cards: Array<{ id: number }> }>(await handleToday(db, userA, new URLSearchParams(), NOW))).cards;
    const first = cards[0]!.id;
    await setRead(db, userA, first, true, NOW);
    await setSaved(db, userA, first, true, NOW);

    const aToday = await body<{ cards: Array<{ id: number }>; readCount: number }>(await handleToday(db, userA, new URLSearchParams(), NOW));
    expect(aToday.cards.map((c) => c.id)).not.toContain(first);
    expect(aToday.readCount).toBe(1);
    const aRead = await body<{ cards: Array<{ id: number; saved: boolean }> }>(
      await handleToday(db, userA, new URLSearchParams({ view: "read" }), NOW),
    );
    expect(aRead.cards.find((c) => c.id === first)?.saved).toBe(true);

    const bToday = await body<{ cards: Array<{ id: number; read: boolean; saved: boolean }> }>(
      await handleToday(db, userB, new URLSearchParams(), NOW),
    );
    expect(bToday.cards).toHaveLength(0);

    await followTopic(db, userB, "world");
    const bFeed = await body<{ cards: Array<{ id: number; read: boolean; saved: boolean }> }>(
      await handleToday(db, userB, new URLSearchParams(), NOW),
    );
    const bCard = bFeed.cards.find((c) => c.id === first)!;
    expect(bCard.read).toBe(false);
    expect(bCard.saved).toBe(false);
  });

  it("validates view, topic and more", async () => {
    const badView = await handleToday(db, userA, new URLSearchParams({ view: "all" }), NOW);
    expect(badView.status).toBe(400);
    expect(await body(badView)).toMatchObject({ error: { code: "invalid_view" } });

    const badTopic = await handleToday(db, userA, new URLSearchParams({ topic: "not-a-topic" }), NOW);
    expect(badTopic.status).toBe(400);
    expect(await body(badTopic)).toMatchObject({ error: { code: "invalid_topic" } });

    for (const more of ["-1", "abc", "21", "1.5"]) {
      const badMore = await handleToday(db, userA, new URLSearchParams({ more }), NOW);
      expect(badMore.status, more).toBe(400);
      expect(await body(badMore)).toMatchObject({ error: { code: "invalid_more" } });
    }

    const ok = await handleToday(db, userA, new URLSearchParams({ view: "today", topic: "world", more: "1" }), NOW);
    expect(ok.status).toBe(200);
  });
});

describe("GET /stories/:id", () => {
  let storyId: number;

  beforeEach(async () => {
    await followTopic(db, userA, "world");
    await followTopic(db, userB, "world");
    await ingest({
      "world:bbc": [item("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 3)],
      "world:guardian": [item("b", "Nvidia reveals Blackwell Ultra AI chip at GTC", 2)],
    });
    storyId = (await body<{ cards: Array<{ id: number }> }>(await handleToday(db, userA, new URLSearchParams(), NOW))).cards[0]!.id;
  });

  it("returns the story detail and parses the stored outline", async () => {
    await patchState(db, userA, storyId, { notes: "My angle", outline: JSON.stringify({ hooks: ["Hook"] }) }, NOW);
    const res = await handleStory(db, userA, String(storyId), NOW);
    expect(res.status).toBe(200);
    const data = await body<{ card: { id: number; sourceCount: number }; items: Array<{ source: { name: string } }>; notes: string; outline: unknown }>(res);
    expect(data.card).toMatchObject({ id: storyId, sourceCount: 2 });
    expect(data.items.map((i) => i.source.name)).toEqual(["BBC News", "The Guardian"]);
    expect(data.notes).toBe("My angle");
    expect(data.outline).toEqual({ hooks: ["Hook"] });
  });

  it("keeps notes, saved state and outline private to each user", async () => {
    await setSaved(db, userA, storyId, true, NOW);
    await patchState(db, userA, storyId, { notes: "Private notes", outline: JSON.stringify({ hooks: ["A"] }) }, NOW);
    const data = await body<{ card: { saved: boolean }; notes: string; outline: unknown; savedAt: number | null }>(
      await handleStory(db, userB, String(storyId), NOW),
    );
    expect(data.card.saved).toBe(false);
    expect(data.notes).toBe("");
    expect(data.outline).toBeNull();
    expect(data.savedAt).toBeNull();
  });

  it("answers 404 for a missing story and 400 for a bad id", async () => {
    const missing = await handleStory(db, userA, "99999", NOW);
    expect(missing.status).toBe(404);
    expect(await body(missing)).toMatchObject({ error: { code: "not_found" } });

    for (const raw of ["abc", "0", "-2", "1.5"]) {
      const bad = await handleStory(db, userA, raw, NOW);
      expect(bad.status, raw).toBe(400);
      expect(await body(bad)).toMatchObject({ error: { code: "invalid_id" } });
    }
  });
});

describe("GET /saved and /posted", () => {
  let ids: number[];

  beforeEach(async () => {
    await followTopic(db, userA, "world");
    await followTopic(db, userB, "world");
    await ingest({
      "world:bbc": [item("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 3), item("b", "Parliament passes the new energy bill", 2)],
    });
    ids = (await body<{ cards: Array<{ id: number }> }>(await handleToday(db, userA, new URLSearchParams(), NOW))).cards.map((c) => c.id);
  });

  it("lists only the requesting user's saved stories", async () => {
    await setSaved(db, userA, ids[0]!, true, NOW);
    await setSaved(db, userB, ids[1]!, true, NOW);

    const a = await body<{ stories: Array<{ id: number }> }>(await handleSaved(db, userA, NOW));
    expect(a.stories.map((s) => s.id)).toEqual([ids[0]]);
    const b = await body<{ stories: Array<{ id: number }> }>(await handleSaved(db, userB, NOW));
    expect(b.stories.map((s) => s.id)).toEqual([ids[1]]);
  });

  it("lists only the requesting user's posted stories with postedAt", async () => {
    await setPosted(db, userA, ids[0]!, true, NOW);
    await setPosted(db, userB, ids[1]!, true, NOW);

    const a = await body<{ stories: Array<{ id: number; postedAt: number }> }>(await handlePosted(db, userA, NOW));
    expect(a.stories).toHaveLength(1);
    expect(a.stories[0]).toMatchObject({ id: ids[0], postedAt: NOW });
    const b = await body<{ stories: Array<{ id: number }> }>(await handlePosted(db, userB, NOW));
    expect(b.stories.map((s) => s.id)).toEqual([ids[1]]);
  });
});

describe("GET /search", () => {
  beforeEach(async () => {
    await followTopic(db, userA, "world");
    await followTopic(db, userB, "world");
    await ingest({
      "world:bbc": [item("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 3), item("b", "Parliament passes the new energy bill", 2)],
    });
  });

  it("validates q", async () => {
    for (const params of [new URLSearchParams(), new URLSearchParams({ q: "a" }), new URLSearchParams({ q: "   " }), new URLSearchParams({ q: "x".repeat(121) })]) {
      const res = await handleSearch(db, userA, params, NOW);
      expect(res.status, params.toString()).toBe(400);
      expect(await body(res)).toMatchObject({ error: { code: "invalid_q" } });
    }
  });

  it("returns matching stories with the requesting user's state", async () => {
    const found = await body<{ query: string; stories: Array<{ id: number }> }>(
      await handleSearch(db, userA, new URLSearchParams({ q: "blackwell GTC" }), NOW),
    );
    expect(found.query).toBe("blackwell GTC");
    expect(found.stories).toHaveLength(1);
    const id = found.stories[0]!.id;
    await setSaved(db, userA, id, true, NOW);

    const a = await body<{ stories: Array<{ saved: boolean }> }>(await handleSearch(db, userA, new URLSearchParams({ q: "blackwell" }), NOW));
    expect(a.stories[0]?.saved).toBe(true);
    const b = await body<{ stories: Array<{ saved: boolean }> }>(await handleSearch(db, userB, new URLSearchParams({ q: "blackwell" }), NOW));
    expect(b.stories[0]?.saved).toBe(false);
  });
});

describe("GET /topics and /sources", () => {
  beforeEach(async () => {
    await followTopic(db, userA, "world", 1.6);
    await followTopic(db, userB, "technology");
    await db.insert(sources).values({
      topicId: "science",
      kind: "rss",
      name: "B private feed",
      url: "https://private.example.com/feed.xml",
      type: "blog",
      builtin: false,
      addedBy: userB,
      createdAt: NOW,
    });
  });

  it("returns every topic with per-user choices", async () => {
    const a = await body<{ topics: Array<{ id: string; name: string; enabled: boolean; boost: number; sourceCount: number }> }>(
      await handleTopics(db, userA),
    );
    expect(a.topics).toHaveLength(10);
    expect(a.topics.find((t) => t.id === "world")).toMatchObject({ enabled: true, boost: 1.6 });
    expect(a.topics.find((t) => t.id === "technology")).toMatchObject({ enabled: false, boost: 1 });
    expect(a.topics.find((t) => t.id === "world")?.sourceCount).toBeGreaterThan(0);

    const b = await body<{ topics: Array<{ id: string; enabled: boolean; sourceCount: number }> }>(await handleTopics(db, userB));
    expect(b.topics.find((t) => t.id === "technology")?.enabled).toBe(true);
    expect(b.topics.find((t) => t.id === "world")?.enabled).toBe(false);

    // B's private science feed counts for B only.
    const scienceA = a.topics.find((t) => t.id === "science")!.sourceCount;
    const scienceB = b.topics.find((t) => t.id === "science")!.sourceCount;
    expect(scienceB).toBe(scienceA + 1);
  });

  it("lists built-in and own sources with per-user on/off state", async () => {
    const bbc = (await db.select().from(sources).where(eq(sources.packKey, "world:bbc")))[0]!;
    await setSourceEnabled(db, userA, bbc.id, false);

    const a = await body<{ sources: Array<Record<string, unknown>> }>(await handleSources(db, userA));
    const b = await body<{ sources: Array<Record<string, unknown>> }>(await handleSources(db, userB));
    expect(a.sources.some((s) => s.name === "BBC News")).toBe(true);
    expect(a.sources.find((s) => s.id === bbc.id)).toMatchObject({ enabled: false, owned: false });
    expect(b.sources.find((s) => s.id === bbc.id)).toMatchObject({ enabled: true, owned: false });
    expect(a.sources.some((s) => s.name === "B private feed")).toBe(false);
    expect(b.sources.find((s) => s.name === "B private feed")).toMatchObject({ topicId: "science", owned: true, enabled: true });
    expect(Object.keys(a.sources[0]!).sort()).toEqual([
      "addedAt",
      "country",
      "enabled",
      "failureCount",
      "id",
      "kind",
      "lastError",
      "lastOkAt",
      "name",
      "owned",
      "pausedAt",
      "siteUrl",
      "topicId",
      "type",
      "url",
      "weight",
    ]);
  });
});
