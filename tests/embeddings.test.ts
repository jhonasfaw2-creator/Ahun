import { afterEach, describe, expect, it } from "vitest";
import { defaultDimensions } from "@/embeddings/local";
import { cosineSimilarity, normalize, toVectorLiteral } from "@/embeddings/math";
import { cfg } from "@/lib/env";
import { keywordEmbedder } from "./fake-embedder";

describe("embedding math", () => {
  it("computes cosine similarity for identical, orthogonal, opposite and zero vectors", () => {
    expect(cosineSimilarity([1, 2, 3], [1, 2, 3])).toBeCloseTo(1, 6);
    expect(cosineSimilarity([1, 0], [0, 1])).toBeCloseTo(0, 6);
    expect(cosineSimilarity([1, 2], [-1, -2])).toBeCloseTo(-1, 6);
    expect(cosineSimilarity([0, 0], [1, 2])).toBe(0);
    expect(cosineSimilarity([], [])).toBe(0);
  });

  it("rejects vectors of different lengths", () => {
    expect(() => cosineSimilarity([1, 2], [1])).toThrow(/equal dimensions/);
  });

  it("normalizes to unit length and leaves zero vectors alone", () => {
    const out = normalize([3, 4]);
    expect(out).toBeInstanceOf(Float32Array);
    expect(out[0]).toBeCloseTo(0.6, 6);
    expect(out[1]).toBeCloseTo(0.8, 6);
    expect(Array.from(normalize([0, 0, 0]))).toEqual([0, 0, 0]);
    const unit = normalize([1, 2, 3]);
    expect(Math.hypot(...unit)).toBeCloseTo(1, 6);
  });

  it("formats pgvector literals and rejects non-finite numbers", () => {
    expect(toVectorLiteral([0.5, -1, 2])).toBe("[0.5,-1,2]");
    expect(toVectorLiteral([])).toBe("[]");
    expect(() => toVectorLiteral([0.1, Number.NaN])).toThrow(/index 1/);
    expect(() => toVectorLiteral([Number.POSITIVE_INFINITY])).toThrow(/index 0/);
  });
});

describe("local embedder config", () => {
  const saved = {
    model: process.env.AHUN_EMBED_MODEL,
    cache: process.env.AHUN_MODEL_CACHE,
  };
  afterEach(() => {
    for (const [key, value] of [
      ["AHUN_EMBED_MODEL", saved.model],
      ["AHUN_MODEL_CACHE", saved.cache],
    ] as const) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  it("defaults the embedding model and cache dir, and reads overrides", () => {
    delete process.env.AHUN_EMBED_MODEL;
    delete process.env.AHUN_MODEL_CACHE;
    expect(cfg().embedModel).toBe("Xenova/multilingual-e5-small");
    expect(cfg().modelCacheDir).toBe("data/models");

    process.env.AHUN_EMBED_MODEL = "Xenova/multilingual-e5-base";
    process.env.AHUN_MODEL_CACHE = "/var/cache/ahun";
    expect(cfg().embedModel).toBe("Xenova/multilingual-e5-base");
    expect(cfg().modelCacheDir).toBe("/var/cache/ahun");

    process.env.AHUN_EMBED_MODEL = "";
    process.env.AHUN_MODEL_CACHE = "";
    expect(cfg().embedModel).toBe("Xenova/multilingual-e5-small");
    expect(cfg().modelCacheDir).toBe("data/models");
  });

  it("knows the dimensions of the supported models", () => {
    expect(defaultDimensions("Xenova/multilingual-e5-small")).toBe(384);
    expect(defaultDimensions("Xenova/multilingual-e5-base")).toBe(768);
    expect(defaultDimensions("Xenova/paraphrase-multilingual-MiniLM-L12-v2")).toBe(384);
  });
});

describe("fake embedder", () => {
  it("returns unit vectors in input order with the declared dimensions", async () => {
    const embedder = keywordEmbedder([
      ["beirut", "ቤይሩት"],
      ["flood", "ጎርፍ"],
    ]);
    expect(embedder.id).toBe("fake-keywords");
    expect(embedder.dimensions).toBe(2);
    expect(await embedder.embed([])).toEqual([]);

    const vectors = await embedder.embed(["Beirut protest", "ጎርፍ አደጋ", "unrelated", "beirut and flood"]);
    expect(vectors).toHaveLength(4);
    expect(vectors[0][0]).toBeCloseTo(1, 6);
    expect(vectors[1][1]).toBeCloseTo(1, 6);
    expect(Array.from(vectors[2])).toEqual([0, 0]);
    expect(cosineSimilarity(vectors[0], vectors[3])).toBeCloseTo(Math.SQRT1_2, 6);
  });
});
