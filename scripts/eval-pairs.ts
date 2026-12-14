import { readFileSync } from "node:fs";
import path from "node:path";
import { evaluatePairs, titleMatcher, type PairScore, type StoryPair } from "@/stories/eval";

// Usage: npm run eval:pairs
// Scores v1 headline matching on tests/fixtures/story-pairs.json and prints a markdown table.
const file = path.resolve(import.meta.dirname, "..", "tests", "fixtures", "story-pairs.json");
const pairs = JSON.parse(readFileSync(file, "utf8")) as StoryPair[];

const isAm = (p: StoryPair) => p.langA === "am" || p.langB === "am";
const groups: [string, StoryPair[]][] = [
  ["All", pairs],
  ["English only", pairs.filter((p) => !isAm(p))],
  ["Amharic involved", pairs.filter(isAm)],
  ["Amharic ↔ English", pairs.filter((p) => p.langA !== p.langB)],
];

const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
const row = (name: string, n: number, s: PairScore) =>
  `| ${name} | ${n} | ${s.tp} | ${s.fp} | ${s.fn} | ${s.tn} | ${pct(s.precision)} | ${pct(s.recall)} | ${pct(s.f1)} |`;

console.log("| Set | Pairs | TP | FP | FN | TN | Precision | Recall | F1 |");
console.log("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
for (const [name, list] of groups) console.log(row(name, list.length, evaluatePairs(list, titleMatcher)));
