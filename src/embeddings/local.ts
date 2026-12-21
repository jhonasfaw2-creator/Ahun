import { mkdir } from "node:fs/promises";
import path from "node:path";
import type { DataType, FeatureExtractionPipeline } from "@huggingface/transformers";
import { cfg } from "@/lib/env";
import { normalize } from "./math";
import type { Embedder } from "./types";

/** Quantized weights keep the small models around 120 MB and fast on CPU. */
export const DEFAULT_DTYPE: DataType = "q8";

const KNOWN_DIMENSIONS: Record<string, number> = {
  "Xenova/multilingual-e5-small": 384,
  "intfloat/multilingual-e5-small": 384,
  "Xenova/multilingual-e5-base": 768,
  "intfloat/multilingual-e5-base": 768,
  "Xenova/paraphrase-multilingual-MiniLM-L12-v2": 384,
};

export function defaultDimensions(model: string): number {
  return KNOWN_DIMENSIONS[model] ?? 384;
}

export interface LocalEmbedderOptions {
  /** Transformers.js model id or local directory. Defaults to cfg().embedModel. */
  model?: string;
  /** Directory for cached model files. Defaults to cfg().modelCacheDir, resolved to absolute. */
  cacheDir?: string;
  /** Weight dtype. Default q8. */
  dtype?: DataType;
  /**
   * Text prefix prepended before tokenization. Default none: on the labelled pairs, E5 with
   * "query: " scored worse on Amharic↔English matching than the same model without a prefix.
   */
  prefix?: string;
  /** Override model dimensions. Defaults to known sizes, then 384. */
  dimensions?: number;
  /** Allow downloading missing files from Hugging Face. Default true. */
  allowDownload?: boolean;
}

interface Loaded {
  embedder: Embedder;
  dispose: () => Promise<void>;
}

const loaded = new Map<string, Promise<Loaded>>();

function messageOf(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

async function load(opts: LocalEmbedderOptions): Promise<Loaded> {
  const c = cfg();
  const model = opts.model ?? c.embedModel;
  const cacheDir = path.resolve(opts.cacheDir ?? c.modelCacheDir);
  const dtype = opts.dtype ?? DEFAULT_DTYPE;
  const prefix = opts.prefix ?? "";
  const dimensions = opts.dimensions ?? defaultDimensions(model);
  const allowDownload = opts.allowDownload ?? true;

  let extractor: FeatureExtractionPipeline;
  try {
    await mkdir(cacheDir, { recursive: true });
    const { env, pipeline } = await import("@huggingface/transformers");
    env.cacheDir = cacheDir;
    env.allowRemoteModels = allowDownload;
    // Downloads are silent here; scripts print the model id and cache path themselves.
    extractor = await pipeline("feature-extraction", model, {
      dtype,
      progress_callback: () => {},
    });
  } catch (err) {
    throw new Error(
      `Could not load embedding model "${model}" (cache: ${cacheDir}; run npm run models:download): ${messageOf(err)}`,
      { cause: err },
    );
  }

  const embedder: Embedder = {
    id: model,
    dimensions,
    async embed(texts: string[]): Promise<Float32Array[]> {
      if (!texts.length) return [];
      const inputs = prefix ? texts.map((text) => prefix + text) : texts;
      let output;
      try {
        output = await extractor(inputs, { pooling: "mean", normalize: true });
      } catch (err) {
        throw new Error(`Embedding failed for model "${model}": ${messageOf(err)}`, { cause: err });
      }
      const list = output.tolist();
      const rows = (Array.isArray(list[0]) ? list : [list]) as number[][];
      if (rows.length !== texts.length) {
        throw new Error(`Embedding model "${model}" returned ${rows.length} vectors for ${texts.length} texts`);
      }
      return rows.map((row) => {
        if (row.length !== dimensions) {
          throw new Error(`Embedding model "${model}" returned ${row.length} dimensions, expected ${dimensions}`);
        }
        return normalize(row);
      });
    },
  };

  return {
    embedder,
    dispose: async () => {
      const disposable = extractor as FeatureExtractionPipeline & { dispose?: () => Promise<void> };
      await disposable.dispose?.();
    },
  };
}

/** Load the local ONNX embedder once per model/dtype/cache combination. */
export function getLocalEmbedder(opts: LocalEmbedderOptions = {}): Promise<Embedder> {
  const c = cfg();
  const model = opts.model ?? c.embedModel;
  const cacheDir = path.resolve(opts.cacheDir ?? c.modelCacheDir);
  const dtype = opts.dtype ?? DEFAULT_DTYPE;
  const prefix = opts.prefix ?? "";
  const allowDownload = opts.allowDownload ?? true;
  const dimensions = opts.dimensions;
  const key = [model, dtype, cacheDir, prefix, allowDownload ? "remote" : "local", dimensions ?? "auto"].join("|");

  let entry = loaded.get(key);
  if (!entry) {
    entry = load({ model, cacheDir, dtype, prefix, allowDownload, dimensions });
    loaded.set(key, entry);
    // Let a later call retry after a transient download or load failure.
    entry.catch(() => loaded.delete(key));
  }
  return entry.then((x) => x.embedder);
}

/** Drop cached embedder instances and release their ONNX sessions (benchmark scripts). */
export async function releaseLocalEmbedders(): Promise<void> {
  const entries = [...loaded.values()];
  loaded.clear();
  for (const pending of entries) {
    const entry = await pending.catch(() => null);
    if (entry) await entry.dispose().catch(() => {});
  }
}

/**
 * The production embedder, or null when the model cannot be loaded. Grouping then stays lexical
 * instead of failing the whole ingest; the warning names the model but never logs story text.
 */
export async function getLocalEmbedderOrNull(): Promise<Embedder | null> {
  try {
    return await getLocalEmbedder();
  } catch (err) {
    console.warn(`[ahun] embeddings unavailable, grouping by headline only: ${messageOf(err)}`);
    return null;
  }
}
