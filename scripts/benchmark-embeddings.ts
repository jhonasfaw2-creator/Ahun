import { existsSync, readFileSync } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { getLocalEmbedder, releaseLocalEmbedders } from "@/embeddings/local";
import { cosineSimilarity } from "@/embeddings/math";
import type { Embedder } from "@/embeddings/types";
import { cfg } from "@/lib/env";
import { languageBuckets, titleMatcher, type PairScore, type StoryPair } from "@/stories/eval";

// Usage: npm run eval:embeddings
// Benchmarks candidate local embedding models on the dev fixture. Model, prefix and thresholds
// are tuned on dev only; the held-out test fixture is reported for each candidate as a check.
// Both labelled fixtures hold headlines only (no summaries), so this measures the title-only
// input. Title+summary waits for a labelled summary set; RSS descriptions are inconsistent.
const dir = path.resolve(import.meta.dirname, "..", "tests", "fixtures");
const load = (name: string) => JSON.parse(readFileSync(path.join(dir, name), "utf8")) as StoryPair[];
const dev = load("story-pairs.json");
const test = existsSync(path.join(dir, "story-pairs-test.json")) ? load("story-pairs-test.json") : [];

const CANDIDATES = [
  { label: "e5-small, no prefix", model: "Xenova/multilingual-e5-small", dtype: "q8" as const, prefix: "" },
  { label: "e5-small, query prefix", model: "Xenova/multilingual-e5-small", dtype: "q8" as const, prefix: "query: " },
  { label: "e5-base, no prefix", model: "Xenova/multilingual-e5-base", dtype: "q8" as const, prefix: "" },
  {
    label: "MiniLM-L12, no prefix",
    model: "Xenova/paraphrase-multilingual-MiniLM-L12-v2",
    dtype: "q8" as const,
    prefix: "",
  },
];

const SWEEP = Array.from({ length: 21 }, (_, i) => Math.round((0.75 + i * 0.01) * 100) / 100);
const SAME_GRID = [...Array.from({ length: 20 }, (_, i) => Math.round((0.8 + i * 0.01) * 100) / 100), 1.01];
const CROSS_GRID = [...Array.from({ length: 21 }, (_, i) => Math.round((0.75 + i * 0.01) * 100) / 100), 1.01];
/** Off value for a threshold so the embedding rule never fires. */
const OFF = 1.01;

const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
const ratio = (n: number, d: number) => (d > 0 ? n / d : 0);

function summarize(pairs: StoryPair[], predict: (p: StoryPair) => boolean): PairScore {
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

function pairCosines(pairs: StoryPair[], vectors: Map<string, Float32Array>): Map<StoryPair, number> {
  const cosines = new Map<StoryPair, number>();
  for (const p of pairs) cosines.set(p, cosineSimilarity(vectors.get(p.a)!, vectors.get(p.b)!));
  return cosines;
}

async function dirSize(target: string): Promise<number> {
  let total = 0;
  let entries;
  try {
    entries = await readdir(target, { withFileTypes: true });
  } catch {
    return 0;
  }
  for (const entry of entries) {
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) total += await dirSize(full);
    else total += (await stat(full)).size;
  }
  return total;
}

function embeddingOnly(cosines: Map<StoryPair, number>, threshold: number) {
  return (p: StoryPair) => (cosines.get(p) ?? -1) >= threshold;
}

function combined(cosines: Map<StoryPair, number>, sameThreshold: number, crossThreshold: number) {
  return (p: StoryPair) => {
    if (titleMatcher(p.a, p.b)) return true;
    const threshold = p.langA === p.langB ? sameThreshold : crossThreshold;
    return threshold <= 1 && (cosines.get(p) ?? -1) >= threshold;
  };
}

function bucketTable(title: string, pairs: StoryPair[], predict: (p: StoryPair) => boolean): void {
  console.log(`\n${title}`);
  console.log("| Set | Pairs | TP | FP | FN | TN | Precision | Recall | F1 |");
  console.log("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const [name, list] of languageBuckets(pairs)) {
    const s = summarize(list, predict);
    console.log(
      `| ${name} | ${list.length} | ${s.tp} | ${s.fp} | ${s.fn} | ${s.tn} | ${pct(s.precision)} | ${pct(s.recall)} | ${pct(s.f1)} |`,
    );
  }
}

const lexicalBaseline = summarize(dev, (p) => titleMatcher(p.a, p.b));
console.log(
  `# Lexical baseline (dev): P ${pct(lexicalBaseline.precision)}, R ${pct(lexicalBaseline.recall)}, F1 ${pct(lexicalBaseline.f1)}`,
);
console.log(`Precision floor for threshold selection: dev P ≥ ${pct(lexicalBaseline.precision)}`);
const cacheDir = path.resolve(cfg().modelCacheDir);

for (const candidate of CANDIDATES) {
  console.log(`\n## ${candidate.label} — ${candidate.model} (${candidate.dtype}, prefix ${JSON.stringify(candidate.prefix)})`);
  const t0 = performance.now();
  const embedder = await getLocalEmbedder({ model: candidate.model, dtype: candidate.dtype, prefix: candidate.prefix });
  const loadMs = performance.now() - t0;

  const devTexts = dev.flatMap((p) => [p.a, p.b]);
  await embedder.embed([dev[0].a]); // warm-up, not timed
  const t1 = performance.now();
  const devVectors = await embedAll(embedder, devTexts);
  const msPerHeadline = (performance.now() - t1) / new Set(devTexts).size;
  const testVectors = test.length ? await embedAll(embedder, test.flatMap((p) => [p.a, p.b])) : new Map();

  const sizeMb = (await dirSize(path.join(cacheDir, candidate.model))) / 1e6;
  console.log(
    `- dims: ${embedder.dimensions} · load: ${loadMs.toFixed(0)} ms · speed: ${msPerHeadline.toFixed(1)} ms/headline · cache: ${sizeMb.toFixed(1)} MB`,
  );

  const devCos = pairCosines(dev, devVectors);
  const sweep = SWEEP.map((threshold) => ({
    threshold,
    score: summarize(dev, embeddingOnly(devCos, threshold)),
  }));
  console.log("\nDev single-threshold sweep (embeddings only):");
  console.log("| Threshold | TP | FP | FN | TN | Precision | Recall | F1 |");
  console.log("| --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const row of sweep) {
    const s = row.score;
    console.log(
      `| ${row.threshold.toFixed(2)} | ${s.tp} | ${s.fp} | ${s.fn} | ${s.tn} | ${pct(s.precision)} | ${pct(s.recall)} | ${pct(s.f1)} |`,
    );
  }

  // Precision-first dual-threshold search: same-language and cross-language cosines are not
  // on the same scale (cross-lingual pairs sit lower), so each side gets its own threshold.
  let best: { same: number; cross: number; score: PairScore } | null = null;
  for (const same of SAME_GRID) {
    for (const cross of CROSS_GRID) {
      const score = summarize(dev, combined(devCos, same, cross));
      if (score.precision + 1e-12 < lexicalBaseline.precision) continue;
      const better =
        !best ||
        score.recall > best.score.recall + 1e-12 ||
        (Math.abs(score.recall - best.score.recall) <= 1e-12 && score.f1 > best.score.f1 + 1e-12) ||
        (Math.abs(score.recall - best.score.recall) <= 1e-12 &&
          Math.abs(score.f1 - best.score.f1) <= 1e-12 &&
          (same > best.same || (same === best.same && cross > best.cross)));
      if (better) best = { same, cross, score };
    }
  }
  if (!best) {
    console.log("\nNo threshold pair met the dev precision floor.");
    await releaseLocalEmbedders();
    continue;
  }
  const show = (t: number) => (t === OFF ? "off" : t.toFixed(2));
  console.log(
    `\nChosen on dev (precision floor ${pct(lexicalBaseline.precision)}, highest recall): same-language **${show(best.same)}**, cross-language **${show(best.cross)}** → dev combined P ${pct(best.score.precision)}, R ${pct(best.score.recall)}, F1 ${pct(best.score.f1)}`,
  );

  const predict = combined(devCos, best.same, best.cross);
  bucketTable("Dev (combined: lexical or embedding, chosen thresholds)", dev, predict);
  if (test.length) {
    const testCos = pairCosines(test, testVectors);
    const testPredict = combined(testCos, best.same, best.cross);
    bucketTable("Held-out test (combined, same thresholds)", test, testPredict);
  }

  await releaseLocalEmbedders();
}
