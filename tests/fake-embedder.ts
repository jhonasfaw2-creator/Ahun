// Deterministic bag-of-keywords embedder for unit tests: one dimension per word group,
// weighted by keyword count, L2-normalized. Never loads a model or touches the network.
import { normalize } from "@/embeddings/math";
import type { Embedder } from "@/embeddings/types";

export function keywordEmbedder(groups: string[][], id = "fake-keywords"): Embedder {
  return {
    id,
    dimensions: groups.length,
    async embed(texts) {
      return texts.map((text) => {
        const lower = text.toLowerCase();
        const vector = new Float32Array(groups.length);
        groups.forEach((words, i) => {
          for (const word of words) if (lower.includes(word.toLowerCase())) vector[i] += 1;
        });
        return normalize(vector);
      });
    },
  };
}
