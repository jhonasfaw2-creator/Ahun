import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { evaluatePairs, languageBuckets, titleMatcher, type StoryPair } from "@/stories/eval";

const pair = (a: string, b: string, same: boolean): StoryPair => ({ a, b, langA: "en", langB: "en", same });
const fixtures = path.resolve(import.meta.dirname, "fixtures");
const load = (name: string) => JSON.parse(readFileSync(path.join(fixtures, name), "utf8")) as StoryPair[];
const norm = (s: string) => s.replace(/\s+/g, " ").trim();

describe("evaluatePairs", () => {
  it("counts tp, fp, fn, tn and derives precision, recall, f1", () => {
    const pairs = [pair("tp", "x", true), pair("fp", "x", false), pair("fn", "x", true), pair("tn", "x", false)];
    const stub = (a: string) => a === "tp" || a === "fp";
    expect(evaluatePairs(pairs, stub)).toEqual({ tp: 1, fp: 1, fn: 1, tn: 1, precision: 0.5, recall: 0.5, f1: 0.5 });
  });
  it("returns zeros, not NaN, when nothing is predicted or expected", () => {
    const pairs = [pair("a", "b", false), pair("c", "d", false)];
    const r = evaluatePairs(pairs, () => false);
    expect(r).toEqual({ tp: 0, fp: 0, fn: 0, tn: 2, precision: 0, recall: 0, f1: 0 });
  });
});

describe("languageBuckets", () => {
  it("splits pairs into overall, English, Amharic-involved and Amharic↔English slices", () => {
    const pairs: StoryPair[] = [
      { a: "a", b: "b", langA: "en", langB: "en", same: true },
      { a: "c", b: "d", langA: "en", langB: "en", same: false },
      { a: "e", b: "f", langA: "am", langB: "am", same: true },
      { a: "g", b: "h", langA: "am", langB: "en", same: true },
      { a: "i", b: "j", langA: "en", langB: "am", same: false },
    ];
    const buckets = Object.fromEntries(languageBuckets(pairs));
    expect(buckets.All).toHaveLength(5);
    expect(buckets["English only"]).toHaveLength(2);
    expect(buckets["Amharic involved"]).toHaveLength(3);
    expect(buckets["Amharic ↔ English"]).toHaveLength(2);
  });
});

describe("held-out test fixture", () => {
  const pairs = load("story-pairs-test.json");

  it("has 150–200 unique complete pairs with notes and no overlap with dev", () => {
    expect(pairs.length).toBeGreaterThanOrEqual(150);
    expect(pairs.length).toBeLessThanOrEqual(200);
    expect(new Set(pairs.map((p) => p.id)).size).toBe(pairs.length);
    const keys = pairs.map((p) => [p.a, p.b].sort().join("\u0000"));
    expect(new Set(keys).size).toBe(pairs.length);
    for (const p of pairs) {
      expect(p.id).toMatch(/^test-\d{3}$/);
      expect(p.a.length).toBeGreaterThan(0);
      expect(p.b.length).toBeGreaterThan(0);
      expect(p.a).not.toBe(p.b);
      expect(["en", "am"]).toContain(p.langA);
      expect(["en", "am"]).toContain(p.langB);
      expect(typeof p.same).toBe("boolean");
      expect(p.note?.length ?? 0).toBeGreaterThan(0);
    }
    const devHeadlines = new Set(load("story-pairs.json").flatMap((p) => [norm(p.a), norm(p.b)]));
    for (const p of pairs) {
      expect(devHeadlines.has(norm(p.a))).toBe(false);
      expect(devHeadlines.has(norm(p.b))).toBe(false);
    }
  });

  it("has both labels in every language bucket", () => {
    for (const [name, list] of languageBuckets(pairs)) {
      expect(list.some((p) => p.same), `${name} needs same-event pairs`).toBe(true);
      expect(list.some((p) => !p.same), `${name} needs different-event pairs`).toBe(true);
    }
  });

  it("is balanced across English, Amharic and cross-language categories", () => {
    const count = (match: (p: StoryPair) => boolean) => pairs.filter(match).length;
    const enEn = (p: StoryPair) => p.langA === "en" && p.langB === "en";
    const amAm = (p: StoryPair) => p.langA === "am" && p.langB === "am";
    const cross = (p: StoryPair) => p.langA !== p.langB;
    expect(count((p) => enEn(p) && p.same)).toBeGreaterThanOrEqual(40);
    expect(count((p) => enEn(p) && !p.same)).toBeGreaterThanOrEqual(40);
    expect(count((p) => amAm(p) && p.same)).toBeGreaterThanOrEqual(5);
    expect(count((p) => amAm(p) && !p.same)).toBeGreaterThanOrEqual(20);
    expect(count((p) => cross(p) && p.same)).toBeGreaterThanOrEqual(8);
    expect(count((p) => cross(p) && !p.same)).toBeGreaterThanOrEqual(20);
  });
});

describe("titleMatcher", () => {
  it("matches the same event from two outlets", () => {
    expect(titleMatcher("Nvidia unveils Blackwell Ultra chip at GTC conference", "Nvidia reveals Blackwell Ultra AI chip at GTC")).toBe(true);
  });
  it("does not match similar words about different events", () => {
    expect(titleMatcher("Police arrest man after shooting", "Police arrest woman after stabbing")).toBe(false);
  });
  it("evaluates Amharic pairs", () => {
    // Ge'ez letters are \p{L}, so v1 keeps Amharic words as tokens: identical titles match.
    const t = "የኢትዮጵያ ብሔራዊ ባንክ አዲስ የውጭ ምንዛሪ መመሪያ አወጣ";
    expect(titleMatcher(t, t)).toBe(true);
    // Across scripts v1 has no shared tokens, so an Amharic title never matches its English translation.
    expect(titleMatcher(t, "National Bank of Ethiopia issues new foreign exchange directive")).toBe(false);
  });
});
