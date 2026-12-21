import path from "node:path";
import { getLocalEmbedder } from "@/embeddings/local";
import { cfg } from "@/lib/env";

// Usage: npm run models:download
// Fetches the configured embedding model into AHUN_MODEL_CACHE once and warms it up.
const model = cfg().embedModel;
const cacheDir = path.resolve(cfg().modelCacheDir);
console.log(`Embedding model: ${model}`);
console.log(`Cache directory: ${cacheDir}`);

const t0 = performance.now();
const embedder = await getLocalEmbedder({ model });
const loadMs = performance.now() - t0;

const t1 = performance.now();
const [vector] = await embedder.embed(["Ahun warm-up headline about a news event"]);
const embedMs = performance.now() - t1;

console.log(
  `Ready: ${embedder.dimensions} dimensions, loaded in ${loadMs.toFixed(0)} ms, warm-up ${embedMs.toFixed(0)} ms (${vector.length} values).`,
);
