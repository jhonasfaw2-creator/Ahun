import { describe, expect, it } from "vitest";
import { evaluatePairs, titleMatcher, type StoryPair } from "@/stories/eval";

const pair = (a: string, b: string, same: boolean): StoryPair => ({ a, b, langA: "en", langB: "en", same });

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
