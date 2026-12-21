import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { getLocalEmbedder, releaseLocalEmbedders } from "@/embeddings/local";
import type { Embedder } from "@/embeddings/types";
import { EMBED_THRESHOLD_CROSS, EMBED_THRESHOLD_SAME } from "@/stories/cluster";
import { languageBuckets, pairMatcher, titleMatcher, type PairScore, type StoryPair } from "@/stories/eval";

// Usage: npm run eval:grouping
// Compares the lexical baseline with the production rule (lexical or title embedding) on the dev
// fixture and the frozen held-out fixture. Thresholds were tuned on dev only (phase 2.0, task 3).
// Both fixtures hold headlines only, so this measures title-only grouping.
const dir = path.resolve(import.meta.dirname, "..", "tests", "fixtures");
const load = (name: string) => JSON.parse(readFileSync(path.join(dir, name), "utf8")) as StoryPair[];
const fixtures: [string, string, StoryPair[]][] = [
  ["Dev (tuning)", "story-pairs.json", load("story-pairs.json")],
  ["Held-out test", "story-pairs-test.json", existsSync(path.join(dir, "story-pairs-test.json")) ? load("story-pairs-test.json") : []],
].filter(([, , pairs]) => pairs.length > 0) as [string, string, StoryPair[]][];

const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
const ratio = (n: number, d: number) => (d > 0 ? n / d : 0);

function score(pairs: StoryPair[], predict: (p: StoryPair) => boolean): PairScore {
  let tp = 0, fp = 0, fn = 0, tn = 0;
  for (const p of pairs) {
    const predicted = predict(p);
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

async function embedAll(embedder: Embedder, texts: string[], batchSize = 32): Promise<Map<string, Float32Array>> {
  const unique = [...new Set(texts)];
  const vectors = new Map<string, Float32Array>();
  for (let i = 0; i < unique.length; i += batchSize) {
    const batch = unique.slice(i, i + batchSize);
    const rows = await embedder.embed(batch);
    batch.forEach((text, j) => vectors.set(text, rows[j]));
  }
  return vectors;
}

const embedder = await getLocalEmbedder();
console.log(
  `# Grouping evaluation — ${embedder.id} (${embedder.dimensions} dims), title-only, same threshold ${EMBED_THRESHOLD_SAME}, cross threshold ${EMBED_THRESHOLD_CROSS}`,
);

try {
  for (const [title, file, pairs] of fixtures) {
    const vectors = await embedAll(embedder, pairs.flatMap((p) => [p.a, p.b]));
    const lexical = (p: StoryPair) => titleMatcher(p.a, p.b);
    const combined = (p: StoryPair) =>
      pairMatcher(p.a, p.b, p.langA, p.langB, vectors.get(p.a), vectors.get(p.b));

    console.log(`\n### ${title} (${file})`);
    console.log("| Matcher | Set | Pairs | TP | FP | FN | TN | Precision | Recall | F1 |");
    console.log("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
    for (const [bucket, list] of languageBuckets(pairs)) {
      for (const [name, predict] of [
        ["Lexical only", lexical],
        ["Lexical + embeddings", combined],
      ] as const) {
        const s = score(list, predict);
        console.log(
          `| ${name} | ${bucket} | ${list.length} | ${s.tp} | ${s.fp} | ${s.fn} | ${s.tn} | ${pct(s.precision)} | ${pct(s.recall)} | ${pct(s.f1)} |`,
        );
      }
    }
  }
} finally {
  await releaseLocalEmbedders();
}
