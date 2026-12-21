// Scores a story matcher on hand-labelled pairs of headlines (same event or not).
// Phase 0 measures v1's word matcher; phase 2 plugs an embedding matcher into the same evaluatePairs.
import { titleTokens } from "@/lib/text";
import { isSameStory, makeSig, type MatchOptions } from "@/stories/cluster";

export interface StoryPair {
  id?: string;
  a: string;
  b: string;
  /** ISO 639-1 language codes. */
  langA: string;
  langB: string;
  same: boolean;
  note?: string;
}

export type LanguageBucket = [name: string, pairs: StoryPair[]];

/** Slices shared by the evaluation scripts: overall, English, any Amharic, and cross-language. */
export function languageBuckets(pairs: StoryPair[]): LanguageBucket[] {
  const isAm = (p: StoryPair) => p.langA === "am" || p.langB === "am";
  const isAmEn = (p: StoryPair) => (p.langA === "am" && p.langB === "en") || (p.langA === "en" && p.langB === "am");
  return [
    ["All", pairs],
    ["English only", pairs.filter((p) => !isAm(p))],
    ["Amharic involved", pairs.filter(isAm)],
    ["Amharic ↔ English", pairs.filter(isAmEn)],
  ];
}

export type Matcher = (a: string, b: string) => boolean;

export interface PairScore {
  tp: number;
  fp: number;
  fn: number;
  tn: number;
  precision: number;
  recall: number;
  f1: number;
}

/** v1 grouping: headline words only. Distinct dummy URLs so only the titles decide. */
export const titleMatcher: Matcher = (a, b) =>
  isSameStory({ canonicalUrl: "a", sig: makeSig(titleTokens(a)) }, { canonicalUrl: "b", sig: makeSig(titleTokens(b)) });

/**
 * The production rule for one labelled pair, with optional embeddings and language codes.
 * Distinct dummy URLs so only the text decides.
 */
export function pairMatcher(
  a: string,
  b: string,
  langA: string,
  langB: string,
  embeddingA?: ArrayLike<number> | null,
  embeddingB?: ArrayLike<number> | null,
  opts: MatchOptions = {},
): boolean {
  return isSameStory(
    { canonicalUrl: "a", sig: makeSig(titleTokens(a)), embedding: embeddingA, language: langA },
    { canonicalUrl: "b", sig: makeSig(titleTokens(b)), embedding: embeddingB, language: langB },
    opts,
  );
}

const ratio = (n: number, d: number) => (d > 0 ? n / d : 0);

export function evaluatePairs(pairs: StoryPair[], match: Matcher): PairScore {
  let tp = 0, fp = 0, fn = 0, tn = 0;
  for (const p of pairs) {
    const predicted = match(p.a, p.b);
    if (predicted && p.same) tp++;
    else if (predicted) fp++;
    else if (p.same) fn++;
    else tn++;
  }
  const precision = ratio(tp, tp + fp);
  const recall = ratio(tp, tp + fn);
  const f1 = ratio(2 * precision * recall, precision + recall);
  return { tp, fp, fn, tn, precision, recall, f1 };
}
