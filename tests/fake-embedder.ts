// Deterministic bag-of-keywords embedder for unit tests: one dimension per word group,
// weighted by keyword count, L2-normalized. Never loads a model or touches the network.
import { normalize } from "@/embeddings/math";
import type { Embedder } from "@/embeddings/types";

/**
 * `dimensions` pads the vector with zeros when it is larger than the number of groups, which lets
 * database tests fill a real 384-dimension pgvector column without a model.
 */
export function keywordEmbedder(groups: string[][], id = "fake-keywords", dimensions = groups.length): Embedder {
  if (dimensions < groups.length) throw new Error("keywordEmbedder: dimensions cannot be smaller than the group count");
  return {
    id,
    dimensions,
    async embed(texts) {
      return texts.map((text) => {
        const lower = text.toLowerCase();
        const vector = new Float32Array(dimensions);
        groups.forEach((words, i) => {
          for (const word of words) if (lower.includes(word.toLowerCase())) vector[i] += 1;
        });
        return normalize(vector);
      });
    },
  };
}
