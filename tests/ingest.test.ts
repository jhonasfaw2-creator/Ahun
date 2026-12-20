import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { followTopic, makeUser, resetDb, testDb } from "./db";
import { ingestRuns, items, sources, stories, topics, userTopics, type Source } from "@/db/schema";
import { ingestAll, PAUSE_AFTER_FAILURES } from "@/ingest/run";
import { acquireLock } from "@/lib/settings";
import { atom, hoursAgo, rss, startServer, type TestServer } from "./helpers";

let db: Db;
let user: string;
let server: TestServer;

async function addSource(name: string, path: string, extra: Partial<typeof sources.$inferInsert> = {}): Promise<Source> {
  return (await db
    .insert(sources)
    .values({ topicId: "technology", kind: "rss", name, url: `${server.url}${path}`, createdAt: Date.now(), ...extra })
    .returning()
    )[0];
}

beforeAll(async () => {
  db = await testDb();
});

beforeEach(async () => {
  await resetDb(db, { seed: false });
  user = await makeUser(db);
  await db.insert(topics).values({ id: "technology", name: "Technology" });
  await followTopic(db, user, "technology");
});
afterEach(async () => server?.close());

const base = { hostDelayMs: 0 };

describe("ingestAll", () => {
  it("stores items from several feeds, clusters them and is idempotent", async () => {
    server = await startServer({
      "/a.xml": rss("Outlet A", [
        { title: "Nvidia unveils Blackwell Ultra chip at GTC conference", link: "https://a.test/1", date: hoursAgo(3), desc: "<p>Chip news.</p>" },
        { title: "Quantum computer breaks a new record", link: "https://a.test/2", date: hoursAgo(5) },
      ]),
      "/b.xml": atom("Outlet B", [{ title: "Nvidia reveals Blackwell Ultra AI chip at GTC", link: "https://b.test/9", date: hoursAgo(2) }]),
    });
    await addSource("Outlet A", "/a.xml");
    await addSource("Outlet B", "/b.xml");

    const first = await ingestAll({ db, ...base });
    expect(first).toMatchObject({ skipped: false, sourcesTotal: 2, sourcesOk: 2, sourcesFailed: 0, newItems: 3 });
    expect((await db.select().from(items))).toHaveLength(3);
    expect((await db.select().from(stories))).toHaveLength(2);

    const second = await ingestAll({ db, ...base });
    expect(second.newItems).toBe(0);
    expect((await db.select().from(items))).toHaveLength(3);
    expect((await db.select().from(stories))).toHaveLength(2);
    expect((await db.select().from(ingestRuns))).toHaveLength(2);
  });

  it("uses conditional requests and treats 304 as success", async () => {
    let calls = 0;
    server = await startServer({
      "/c.xml": (req, res) => {
        calls++;
        if (req.headers["if-none-match"] === '"v1"') return res.writeHead(304).end();
        res.writeHead(200, { "content-type": "application/xml", etag: '"v1"' }).end(rss("C", [{ title: "A headline worth reading today", link: "https://c.test/1", date: hoursAgo(1) }]));
      },
    });
    const s = await addSource("C", "/c.xml");
    await ingestAll({ db, ...base });
    expect((await db.select().from(sources).where(eq(sources.id, s.id)))[0]?.etag).toBe('"v1"');
    const again = await ingestAll({ db, ...base });
    expect(calls).toBe(2);
    expect(again).toMatchObject({ sourcesOk: 1, sourcesFailed: 0, newItems: 0 });
  });

  it("records failures, keeps going, and pauses a source after repeated errors", async () => {
    server = await startServer({
      "/ok.xml": rss("OK", [{ title: "Something that works fine", link: "https://ok.test/1", date: hoursAgo(1) }]),
      "/bad.xml": (_req, res) => res.writeHead(500).end("boom"),
    });
    await addSource("OK", "/ok.xml");
    const bad = await addSource("Bad", "/bad.xml");

    const r = await ingestAll({ db, ...base });
    expect(r).toMatchObject({ sourcesOk: 1, sourcesFailed: 1, newItems: 1 });
    expect(r.errors[0]).toMatchObject({ name: "Bad", error: "HTTP 500" });

    for (let i = 1; i < PAUSE_AFTER_FAILURES; i++) await ingestAll({ db, ...base });
    const row = (await db.select().from(sources).where(eq(sources.id, bad.id)))[0]!;
    expect(row.failureCount).toBe(PAUSE_AFTER_FAILURES);
    expect(row.pausedAt).not.toBeNull();
    expect(row.lastError).toBe("HTTP 500");

    const after = await ingestAll({ db, ...base });
    expect(after.sourcesTotal).toBe(1); // paused source is skipped
  });

  it("only fetches sources of enabled topics", async () => {
    server = await startServer({ "/a.xml": rss("A", [{ title: "Hello from a disabled topic", link: "https://a.test/1", date: hoursAgo(1) }]) });
    await addSource("A", "/a.xml");
    await db.update(userTopics).set({ enabled: false }).where(eq(userTopics.userId, user));
    const r = await ingestAll({ db, ...base });
    expect(r.sourcesTotal).toBe(0);
  });

  it("skips old items, clamps future dates and ignores junk entries", async () => {
    server = await startServer({
      "/d.xml": rss("D", [
        { title: "Old news from a month ago", link: "https://d.test/old", date: hoursAgo(24 * 30) },
        { title: "A story dated next week", link: "https://d.test/future", date: hoursAgo(-24 * 7) },
        { title: "x", link: "https://d.test/short", date: hoursAgo(1) },
        { title: "Fresh and valid headline", link: "https://d.test/fresh", date: hoursAgo(2) },
      ]),
    });
    await addSource("D", "/d.xml");
    const now = Date.now();
    await ingestAll({ db, now, ...base });
    const rows = (await db.select().from(items));
    expect(rows.map((r) => r.title).sort()).toEqual(["A story dated next week", "Fresh and valid headline"]);
    expect(rows.find((r) => r.title.startsWith("A story"))!.publishedAt).toBeLessThanOrEqual(now);
  });

  it("maps Hacker News hits, filters by points and refreshes points on later runs", async () => {
    let points = 150;
    server = await startServer({
      "/hn": (_req, res) =>
        res.writeHead(200, { "content-type": "application/json" }).end(
          JSON.stringify({
            hits: [
              { objectID: "1", title: "Big launch of a new database engine", url: "https://db.test/launch", points, num_comments: 80, created_at_i: Math.floor(Date.now() / 1000) - 3600, author: "pg" },
              { objectID: "2", title: "Low scoring post nobody noticed", url: "https://low.test/x", points: 10, num_comments: 1, created_at_i: Math.floor(Date.now() / 1000) - 3600 },
              { objectID: "3", title: "Ask HN: what are you building this year", points: 300, num_comments: 400, created_at_i: Math.floor(Date.now() / 1000) - 7200 },
            ],
          }),
        ),
    });
    await addSource("Hacker News", "/hn", { kind: "hackernews", config: JSON.stringify({ minPoints: 100 }), type: "community" });

    await ingestAll({ db, ...base });
    const rows = (await db.select().from(items));
    expect(rows.map((r) => r.guid).sort()).toEqual(["1", "3"]);
    expect(rows.find((r) => r.guid === "1")).toMatchObject({ points: 150, commentsUrl: "https://news.ycombinator.com/item?id=1", url: "https://db.test/launch" });
    expect(rows.find((r) => r.guid === "3")?.url).toBe("https://news.ycombinator.com/item?id=3");

    points = 900;
    await ingestAll({ db, ...base });
    expect((await db.select().from(items).where(eq(items.guid, "1")))[0]?.points).toBe(900);
    expect((await db.select().from(stories)).find((s) => s.headline.includes("database"))?.maxPoints).toBe(900);
  });

  it("uses the linked article for Reddit posts so they cluster with the real story", async () => {
    server = await startServer({
      "/r.rss": atom("r/technology", []).replace(
        "</feed>",
        `<entry><title>Big database launch discussed</title><link rel="alternate" href="https://www.reddit.com/r/technology/comments/abc/x/"/><id>t3_abc</id><updated>${hoursAgo(1).toISOString()}</updated>
<content type="html">&lt;a href="https://db.test/launch"&gt;[link]&lt;/a&gt; &lt;a href="https://www.reddit.com/r/technology/comments/abc/x/"&gt;[comments]&lt;/a&gt;</content></entry></feed>`,
      ),
    });
    await addSource("r/technology", "/r.rss", { kind: "reddit", type: "community" });
    await ingestAll({ db, ...base });
    const row = (await db.select().from(items))[0]!;
    expect(row.url).toBe("https://db.test/launch");
    expect(row.commentsUrl).toContain("reddit.com/r/technology/comments/abc");
  });

  it("does not run twice at once", async () => {
    server = await startServer({ "/a.xml": rss("A", [{ title: "Anything at all here", link: "https://a.test/1", date: hoursAgo(1) }]) });
    await addSource("A", "/a.xml");
    expect(await acquireLock(db, "ingest", 60_000, "someone-else")).toBe(true);
    const r = await ingestAll({ db, ...base });
    expect(r.skipped).toBe(true);
    expect((await db.select().from(items))).toHaveLength(0);
  });

  it("limits a bad feed to a clear error message", async () => {
    server = await startServer({ "/html": "<html><body>not a feed</body></html>" });
    await addSource("Page", "/html");
    const r = await ingestAll({ db, ...base });
    expect(r.errors[0].error).toMatch(/web page, not a feed/);
  });
});

describe("isIngesting", () => {
  it("counts a queued refresh until it finishes or goes stale", async () => {
    const { isIngesting } = await import("@/ingest/run");
    const { SETTING, setSetting } = await import("@/lib/settings");
    const now = 1_800_000_000_000;
    expect(await isIngesting(db, now)).toBe(false);
    await setSetting(db, SETTING.ingestQueuedAt, String(now - 1000));
    expect(await isIngesting(db, now)).toBe(true);
    await setSetting(db, SETTING.lastIngestAt, String(now - 500));
    expect(await isIngesting(db, now)).toBe(false);
    await setSetting(db, SETTING.ingestQueuedAt, String(now - 10 * 60 * 1000));
    await setSetting(db, SETTING.lastIngestAt, String(now - 20 * 60 * 1000));
    expect(await isIngesting(db, now)).toBe(false);
  });
});
