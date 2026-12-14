import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { syncPacks } from "@/packs/sync";
import { resetDb, testDb } from "./db";
import { sources, topics } from "@/db/schema";
import { SESSION_MAX_AGE_MS, checkPassword, loginAllowed, loginFailed, loginSucceeded, signSession, verifySession } from "@/lib/auth";
import { buildDigest } from "@/digest/build";
import { ingestAll } from "@/ingest/run";
import type { RawItem } from "@/ingest/parse";
import { buildOpml, importOpml, parseOpml } from "@/sources/opml";
import { addSourceFromInput, removeSource } from "@/sources/service";
import { runDueTasks } from "@/worker/scheduler";
import { SETTING, getSetting, setSetting } from "@/lib/settings";
import { pruneOld } from "@/ingest/prune";
import { patchState, setSaved } from "@/stories/state";
import { stories } from "@/db/schema";
import { rss, startServer, hoursAgo, type TestServer } from "./helpers";

let db: Db;
beforeAll(async () => {
  db = await testDb();
});
beforeEach(async () => resetDb(db));

describe("auth", () => {
  beforeEach(async () => {
    process.env.AHUN_PASSWORD = "correct horse";
    process.env.AHUN_SECRET = "s3cret";
  });
  afterEach(async () => {
    delete process.env.AHUN_PASSWORD;
    delete process.env.AHUN_SECRET;
  });

  it("accepts only the right password", async () => {
    expect(checkPassword("correct horse")).toBe(true);
    expect(checkPassword("correct horsf")).toBe(false);
    expect(checkPassword("")).toBe(false);
  });

  it("signs and verifies session cookies, rejecting tampering and expiry", async () => {
    const now = 1_000_000;
    const token = signSession(now);
    expect(verifySession(token, now + 1000)).toBe(true);
    expect(verifySession(token, now + SESSION_MAX_AGE_MS + 1)).toBe(false);
    const [exp, mac] = token.split(".");
    expect(verifySession(`${Number(exp) + 999999}.${mac}`, now)).toBe(false);
    expect(verifySession(`${exp}.${mac.slice(0, -2)}xx`, now)).toBe(false);
    expect(verifySession("garbage", now)).toBe(false);
    expect(verifySession(undefined, now)).toBe(false);
    process.env.AHUN_SECRET = "different";
    expect(verifySession(token, now)).toBe(false);
  });

  it("limits repeated login failures", async () => {
    const key = "1.2.3.4";
    for (let i = 0; i < 8; i++) {
      expect(loginAllowed(key, 1000)).toBe(true);
      loginFailed(key, 1000);
    }
    expect(loginAllowed(key, 2000)).toBe(false);
    expect(loginAllowed(key, 1000 + 11 * 60 * 1000)).toBe(true);
    loginSucceeded(key);
    expect(loginAllowed(key, 2000)).toBe(true);
  });
});

describe("OPML", () => {
  it("exports sources grouped by topic and re-imports them", async () => {
    const xml = await buildOpml(db, new Date("2026-12-10T00:00:00Z"));
    expect(xml).toContain('<outline text="Technology"');
    expect(xml).toContain('xmlUrl="https://www.theverge.com/rss/index.xml"');
    const entries = parseOpml(xml);
    expect(entries.length).toBe((await db.select().from(sources)).length);
  });

  it("imports feeds from nested folders, skipping duplicates and non-http links", async () => {
    const opml = `<?xml version="1.0"?><opml version="2.0"><body>
      <outline text="Reading"><outline text="Blog &amp; Co" xmlUrl="https://blog.example.com/feed.xml" htmlUrl="https://blog.example.com"/>
        <outline text="Videos" xmlUrl="https://www.youtube.com/feeds/videos.xml?channel_id=UCabcdefghijklmnopqrstuv"/>
        <outline text="Bad" xmlUrl="javascript:alert(1)"/></outline>
      <outline text="The Verge" xmlUrl="https://www.theverge.com/rss/index.xml"/></body></opml>`;
    const r = await importOpml(db, opml, "dev", 1);
    expect(r).toMatchObject({ added: 2, skipped: 1 });
    const rows = await db.select().from(sources).where(eq(sources.topicId, "dev"));
    expect(rows.find((s) => s.url.includes("blog.example.com"))).toMatchObject({ name: "Blog & Co", kind: "rss" });
    expect(rows.find((s) => s.url.includes("youtube"))).toMatchObject({ kind: "youtube", type: "video" });
    expect((await db.select().from(topics).where(eq(topics.id, "dev")))[0]?.enabled).toBe(true);
    expect(() => parseOpml("<html/>")).toThrow(/not valid OPML/);
    await expect(importOpml(db, opml, "nope")).rejects.toThrow(/Unknown topic/);
  });
});

describe("sources service", () => {
  let server: TestServer;
  afterEach(async () => server?.close());

  it("adds a source from a website link, fetches it and turns the topic on", async () => {
    server = await startServer({
      "/": `<html><head><link rel="alternate" type="application/rss+xml" href="/rss"></head></html>`,
      "/rss": rss("My Blog", [{ title: "A brand new post about databases", link: "https://blog.test/1", date: hoursAgo(1) }]),
    });
    const r = await addSourceFromInput(db, server.url, "dev");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.source).toMatchObject({ name: "My Blog", topicId: "dev", builtin: false, failureCount: 0 });
    expect(r.preview.count).toBe(1);
    expect((await db.select().from(topics).where(eq(topics.id, "dev")))[0]?.enabled).toBe(true);
    expect(await db.select().from(stories)).toHaveLength(1);

    const again = await addSourceFromInput(db, server.url, "dev");
    expect(again).toMatchObject({ ok: false });
    expect(await removeSource(db, r.source.id)).toBe("deleted");
  });

  it("only disables built-in sources and explains bad links", async () => {
    server = await startServer({});
    const [builtin] = await db.select().from(sources).where(eq(sources.packKey, "world:bbc"));
    expect(await removeSource(db, builtin.id)).toBe("disabled");
    expect((await db.select().from(sources).where(eq(sources.id, builtin.id)))[0]?.enabled).toBe(false);
    expect(await removeSource(db, 999999)).toBe("missing");
    expect(await addSourceFromInput(db, `${server.url}/nothing`, "dev")).toMatchObject({ ok: false });
    expect(await addSourceFromInput(db, "", "dev")).toMatchObject({ ok: false });
    expect(await addSourceFromInput(db, server.url, "no-such-topic")).toMatchObject({ ok: false });
  });
});

describe("syncPacks", () => {
  it("syncPacks disables catalog sources that left the catalog", async () => {
    const [own] = await db
      .insert(sources)
      .values({ topicId: "ethiopia", kind: "rss", name: "Mine", url: "https://mine.test/feed", createdAt: 1 })
      .returning();
    const [gone] = await db
      .insert(sources)
      .values({ packKey: "ethiopia:borkena", topicId: "ethiopia", kind: "rss", name: "Borkena", url: "https://borkena.com/feed/", builtin: true, enabled: true, createdAt: 1 })
      .returning();
    await syncPacks(db);
    expect((await db.select().from(sources).where(eq(sources.id, gone.id)))[0]?.enabled).toBe(false);
    expect((await db.select().from(sources).where(eq(sources.id, own.id)))[0]?.enabled).toBe(true);
    expect((await db.select().from(sources).where(eq(sources.packKey, "world:bbc")))[0]?.enabled).toBe(true);
  });
});

describe("digest", () => {
  it("builds an email with escaped headlines, links and a plain-text twin", async () => {
    await db.update(topics).set({ enabled: true }).where(eq(topics.id, "world"));
    const now = Date.parse("2026-12-10T05:00:00Z");
    const feed: RawItem[] = [{ guid: "1", url: "https://n.test/1", title: 'Tom & Jerry <script>alert("x")</script> win big', publishedAt: now - 3_600_000, summary: "A summary." }];
    await ingestAll({ db, now, hostDelayMs: 0, fetcher: async (s) => ({ notModified: false, items: s.packKey === "world:bbc" ? feed : [] }) });
    const d = await buildDigest(db, { now, tz: "Africa/Addis_Ababa", publicUrl: "https://ahun.example" });
    expect(d.count).toBe(1);
    expect(d.subject).toMatch(/1 story for Thursday,? 10 December/);
    expect(d.html).toContain("Tom &amp; Jerry");
    expect(d.html).not.toContain("<script");
    expect(d.html).toContain("https://ahun.example/story/1");
    expect(d.text).toContain("1. Tom & Jerry");
    await resetDb(db);
    const empty = await buildDigest(db, { now, tz: "UTC", publicUrl: "https://ahun.example" });
    expect(empty.count).toBe(0);
    expect(empty.html).toContain("all caught up");
  });
});

describe("scheduler", () => {
  const calls: string[] = [];
  const deps = (sent = true) => ({
    ingest: async (t: string) => {
      calls.push(`ingest:${t}`);
      return { skipped: false, sourcesTotal: 1, sourcesOk: 1, sourcesFailed: 0, newItems: 0, storiesCreated: 0, storiesMerged: 0, errors: [] };
    },
    send: async () => {
      calls.push("send");
      return sent ? { sent: true, count: 3 } : { sent: false, reason: "smtp down" };
    },
    log: () => undefined,
  });

  beforeEach(async () => {
    calls.length = 0;
    process.env.AHUN_TZ = "UTC";
    process.env.SMTP_URL = "smtp://localhost:2525";
    process.env.DIGEST_TO = "me@example.com";
    process.env.DIGEST_TIME = "07:30";
    await db.update(topics).set({ enabled: true }).where(eq(topics.id, "world"));
  });
  afterEach(async () => {
    for (const k of ["AHUN_TZ", "SMTP_URL", "DIGEST_TO", "DIGEST_TIME"]) delete process.env[k];
  });

  const at = (hhmm: string, day = "2026-12-10") => Date.parse(`${day}T${hhmm}:00Z`);

  it("refreshes feeds only when due", async () => {
    await runDueTasks(db, at("06:00"), deps());
    expect(calls).toEqual(["ingest:schedule"]);
    await setSetting(db, SETTING.lastIngestAt, String(at("06:00")));
    calls.length = 0;
    await runDueTasks(db, at("06:10"), deps());
    expect(calls).toEqual([]);
    await runDueTasks(db, at("06:31"), deps());
    expect(calls).toEqual(["ingest:schedule"]);
  });

  it("sends the digest once a day after the chosen time", async () => {
    await setSetting(db, SETTING.lastIngestAt, String(at("07:29")));
    await runDueTasks(db, at("07:29"), deps());
    expect(calls).not.toContain("send");
    await runDueTasks(db, at("07:31"), deps());
    expect(calls).toContain("send");
    expect(await getSetting(db, SETTING.lastDigestDate)).toBe("2026-12-10");
    calls.length = 0;
    await runDueTasks(db, at("09:00"), deps());
    expect(calls).not.toContain("send");
    await runDueTasks(db, at("07:31", "2026-12-11"), deps());
    expect(calls).toContain("send");
  });

  it("retries a failed digest a few times and then gives up for the day", async () => {
    await setSetting(db, SETTING.lastIngestAt, String(at("07:35")));
    const failing = deps(false);
    await runDueTasks(db, at("07:31"), failing);
    await runDueTasks(db, at("07:35"), failing); // too soon to retry
    expect(calls.filter((c) => c === "send")).toHaveLength(1);
    await runDueTasks(db, at("07:50"), failing);
    await runDueTasks(db, at("08:10"), failing);
    await runDueTasks(db, at("09:00"), failing);
    expect(calls.filter((c) => c === "send")).toHaveLength(3);
    expect(await getSetting(db, SETTING.lastDigestDate)).toBe("2026-12-10");
  });

  it("does nothing for the digest when email is not configured", async () => {
    delete process.env.SMTP_URL;
    await setSetting(db, SETTING.lastIngestAt, String(at("07:31")));
    await runDueTasks(db, at("07:31"), deps());
    expect(calls).not.toContain("send");
  });
});

describe("pruneOld", () => {
  it("removes old stories but keeps saved ones", async () => {
    await db.update(topics).set({ enabled: true }).where(eq(topics.id, "world"));
    const now = Date.parse("2026-12-10T12:00:00Z");
    const old = now - 20 * 86_400_000;
    // Items older than 14 days are skipped at ingest, so create the old stories through the 14-day window and age them.
    await ingestAll({
      db,
      now: old,
      hostDelayMs: 0,
      fetcher: async (s) => ({
        notModified: false,
        items:
          s.packKey === "world:bbc"
            ? [
                { guid: "a", url: "https://n.test/a", title: "Harbour dredging plan approved by council", publishedAt: old - 3600_000 },
                { guid: "b", url: "https://n.test/b", title: "Parliament passes the new energy bill", publishedAt: old - 3600_000 },
              ]
            : [],
      }),
    });
    const [first] = (await db.select().from(stories));
    await setSaved(db, first.id, true, now);
    await patchState(db, first.id, { notes: "keep" }, now);
    const result = await pruneOld(db, now, 14);
    expect(result.stories).toBe(1);
    expect((await db.select().from(stories)).map((s) => s.id)).toEqual([first.id]);
  });
});
