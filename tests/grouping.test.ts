import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { Db } from "@/db/client";
import { EMBED_DIM, items, stories } from "@/db/schema";
import { backfillItemEmbeddings } from "@/embeddings/backfill";
import type { Embedder } from "@/embeddings/types";
import { ingestAll } from "@/ingest/run";
import type { RawItem } from "@/ingest/parse";
import { titleTokens } from "@/lib/text";
import { EMBED_THRESHOLD_CROSS, EMBED_THRESHOLD_SAME, isSameStory, makeSig } from "@/stories/cluster";
import { followTopic, makeUser, resetDb, testDb } from "./db";
import { keywordEmbedder } from "./fake-embedder";

const sig = (title: string) => makeSig(titleTokens(title));
const vec = (cosine: number): [number, number] => [cosine, Math.sqrt(1 - cosine * cosine)];

function match(
  a: { title: string; language?: string; embedding?: ArrayLike<number> | null },
  b: { title: string; language?: string; embedding?: ArrayLike<number> | null },
  opts: { sameThreshold?: number; crossThreshold?: number } = {},
): boolean {
  return isSameStory(
    { canonicalUrl: "a.test/1", sig: sig(a.title), language: a.language, embedding: a.embedding },
    { canonicalUrl: "b.test/2", sig: sig(b.title), language: b.language, embedding: b.embedding },
    opts,
  );
}

describe("isSameStory with embeddings", () => {
  const a = "Beirut port blast investigation resumes";
  const b = "ቤይሩት ወደብ ፍንዳታ ምርመራ ተጀመረ";

  it("merges same-language headlines above the same-language threshold", () => {
    expect(match({ title: a, language: "en", embedding: [1, 0] }, { title: "Different words entirely", language: "en", embedding: vec(0.99) })).toBe(true);
    expect(EMBED_THRESHOLD_SAME).toBe(0.95);
  });

  it("refuses same-language headlines below the same-language threshold", () => {
    expect(match({ title: a, language: "en", embedding: [1, 0] }, { title: "Different words entirely", language: "en", embedding: vec(0.9) })).toBe(false);
  });

  it("uses the lower cross-language threshold when both languages are known and differ", () => {
    expect(match({ title: a, language: "en", embedding: [1, 0] }, { title: b, language: "am", embedding: vec(0.9) })).toBe(true);
    expect(match({ title: a, language: "en", embedding: [1, 0] }, { title: b, language: "am", embedding: vec(0.8) })).toBe(false);
    expect(EMBED_THRESHOLD_CROSS).toBe(0.86);
  });

  it("uses the same-language threshold when either language is unknown", () => {
    expect(match({ title: a, language: "en", embedding: [1, 0] }, { title: b, language: "und", embedding: vec(0.9) })).toBe(false);
    expect(match({ title: a, language: "und", embedding: [1, 0] }, { title: b, language: "am", embedding: vec(0.99) })).toBe(true);
  });

  it("needs a vector on both sides", () => {
    expect(match({ title: a, language: "en", embedding: [1, 0] }, { title: b, language: "am" })).toBe(false);
    expect(match({ title: a, language: "en" }, { title: b, language: "am", embedding: [1, 0] })).toBe(false);
  });

  it("accepts overrides and turns the embedding rule off above 1", () => {
    const near = { title: "Different words entirely", language: "en", embedding: vec(0.9) };
    expect(match({ title: a, language: "en", embedding: [1, 0] }, near, { sameThreshold: 0.85 })).toBe(true);
    expect(match({ title: a, language: "en", embedding: [1, 0] }, near, { sameThreshold: 1.01 })).toBe(false);
    expect(match({ title: a, language: "en", embedding: [1, 0] }, { title: b, language: "am", embedding: vec(0.9) }, { crossThreshold: 0.95 })).toBe(false);
  });

  it("keeps lexical matches without vectors and always matches an identical URL", () => {
    expect(match({ title: "Nvidia unveils Blackwell Ultra chip at GTC conference" }, { title: "Nvidia reveals Blackwell Ultra AI chip at GTC" })).toBe(true);
    expect(
      isSameStory({ canonicalUrl: "x.test/a", sig: makeSig([]) }, { canonicalUrl: "x.test/a", sig: makeSig(["foo"]), embedding: [1, 0] }),
    ).toBe(true);
  });
});

// --- Ingest -----------------------------------------------------------------

const NOW = Date.parse("2026-12-10T12:00:00Z");
const ago = (h: number) => NOW - h * 3_600_000;
let db: Db;

const item = (guid: string, title: string, hours: number): RawItem => ({
  guid,
  url: `https://news.example.com/${guid}`,
  title,
  publishedAt: ago(hours),
  summary: "",
});

async function ingestCanned(feeds: Record<string, RawItem[]>, embedder: Embedder | null = null, now = NOW) {
  await ingestAll({
    db,
    now,
    hostDelayMs: 0,
    embedder,
    fetcher: async (source) => ({ notModified: false, items: feeds[source.packKey ?? ""] ?? [] }),
  });
}

beforeAll(async () => {
  db = await testDb();
});

beforeEach(async () => {
  await resetDb(db);
  const userId = await makeUser(db);
  await followTopic(db, userId, "world");
});

const keyword = keywordEmbedder(
  [
    ["beirut", "ቤይሩት"],
    ["blast", "ፍንዳታ"],
    ["investigation", "ምርመራ"],
  ],
  "fake-keywords",
  EMBED_DIM,
);

describe("ingest with embeddings", () => {
  it("stores vectors and groups an English and an Amharic headline about the same event", async () => {
    await ingestCanned(
      {
        "world:bbc": [item("en", "Beirut port blast investigation resumes", 3)],
        "world:guardian": [item("am", "ቤይሩት ወደብ ፍንዳታ ምርመራ ተጀመረ", 2)],
        "world:npr": [item("other", "Parliament passes the new energy bill after a long debate", 1)],
      },
      keyword,
    );

    const rows = await db.select().from(items);
    expect(rows).toHaveLength(3);
    expect(rows.every((r) => r.embedding !== null)).toBe(true);
    expect(rows.find((r) => r.guid === "en")?.embedding).toHaveLength(EMBED_DIM);

    const all = await db.select().from(stories);
    expect(all).toHaveLength(2);
    const beirut = all.find((s) => s.headline.includes("Beirut"))!;
    expect(beirut.itemCount).toBe(2);
    expect(beirut.sourceCount).toBe(2);
  });

  it("joins a later item to an existing story by embedding on another run", async () => {
    await ingestCanned({ "world:bbc": [item("en", "Beirut port blast investigation resumes", 5)] }, keyword);
    expect(await db.select().from(stories)).toHaveLength(1);
    await ingestCanned({ "world:guardian": [item("am", "ቤይሩት ወደብ ፍንዳታ ምርመራ ተጀመረ", 1)] }, keyword, NOW + 1000);
    const all = await db.select().from(stories);
    expect(all).toHaveLength(1);
    expect(all[0].sourceCount).toBe(2);
  });

  it("falls back to headline grouping when the embedder throws, without failing ingest", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    let warnings: string[] = [];
    const broken: Embedder = {
      id: "broken",
      dimensions: EMBED_DIM,
      async embed() {
        throw new Error("model unavailable");
      },
    };
    try {
      await ingestCanned(
        {
          "world:bbc": [item("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 3)],
          "world:guardian": [item("b", "Nvidia reveals Blackwell Ultra AI chip at GTC", 2)],
        },
        broken,
      );
    } finally {
      warnings = warn.mock.calls.map((c) => String(c[0]));
      warn.mockRestore();
    }
    expect(warnings.join("\n")).toMatch(/could not embed 2 new items/);
    const rows = await db.select().from(items);
    expect(rows).toHaveLength(2);
    expect(rows.every((r) => r.embedding === null)).toBe(true);
    const all = await db.select().from(stories);
    expect(all).toHaveLength(1);
    expect(all[0].itemCount).toBe(2);
  });

  it("skips a mismatched embedder dimension and still groups lexically", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    let warnings: string[] = [];
    try {
      await ingestCanned(
        {
          "world:bbc": [item("a", "Nvidia unveils Blackwell Ultra chip at GTC conference", 3)],
          "world:guardian": [item("b", "Nvidia reveals Blackwell Ultra AI chip at GTC", 2)],
        },
        keywordEmbedder([["nvidia"]], "two-dim", 2),
      );
    } finally {
      warnings = warn.mock.calls.map((c) => String(c[0]));
      warn.mockRestore();
    }
    expect(warnings.join("\n")).toMatch(/384/);
    const rows = await db.select().from(items);
    expect(rows.every((r) => r.embedding === null)).toBe(true);
    expect(await db.select().from(stories)).toHaveLength(1);
  });
});

describe("backfillItemEmbeddings", () => {
  it("embeds only rows without a vector and is safe to run again", async () => {
    await ingestCanned({
      "world:bbc": [item("a", "Beirut port blast investigation resumes", 3)],
      "world:npr": [item("b", "Parliament passes the new energy bill after a long debate", 1)],
    });
    expect((await db.select().from(items)).every((r) => r.embedding === null)).toBe(true);

    expect(await backfillItemEmbeddings(db, keyword)).toEqual({ updated: 2 });
    expect((await db.select().from(items)).every((r) => r.embedding !== null)).toBe(true);
    expect(await backfillItemEmbeddings(db, keyword)).toEqual({ updated: 0 });

    await ingestCanned({ "world:guardian": [item("c", "A fresh headline with no vector yet", 1)] }, null, NOW + 1000);
    expect(await backfillItemEmbeddings(db, keyword)).toEqual({ updated: 1 });
  });

  it("rejects an embedder whose dimensions do not match the column", async () => {
    await expect(backfillItemEmbeddings(db, keywordEmbedder([["a"]], "two-dim", 2))).rejects.toThrow(/384/);
  });
});
