import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { evaluatePairs, languageBuckets, titleMatcher, type PairScore, type StoryPair } from "@/stories/eval";

// Usage: npm run eval:pairs
// Scores v1 headline matching on the dev pairs and (when present) the held-out test pairs.
const dir = path.resolve(import.meta.dirname, "..", "tests", "fixtures");
const fixtures: [string, string][] = [
  ["Dev (tuning)", "story-pairs.json"],
  ["Held-out test", "story-pairs-test.json"],
];

const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
const row = (name: string, n: number, s: PairScore) =>
  `| ${name} | ${n} | ${s.tp} | ${s.fp} | ${s.fn} | ${s.tn} | ${pct(s.precision)} | ${pct(s.recall)} | ${pct(s.f1)} |`;

for (const [title, name] of fixtures) {
  const file = path.join(dir, name);
  if (!existsSync(file)) continue;
  const pairs = JSON.parse(readFileSync(file, "utf8")) as StoryPair[];
  console.log(`\n### ${title} (${name})`);
  console.log("| Set | Pairs | TP | FP | FN | TN | Precision | Recall | F1 |");
  console.log("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const [bucket, list] of languageBuckets(pairs)) console.log(row(bucket, list.length, evaluatePairs(list, titleMatcher)));
}
