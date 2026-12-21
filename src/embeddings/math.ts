// Small vector helpers shared by the embedder, ingestion and the evaluation scripts.

/** Cosine similarity of two vectors of equal length; 0 when either vector has no length. */
export function cosineSimilarity(a: ArrayLike<number>, b: ArrayLike<number>): number {
  if (a.length !== b.length) {
    throw new Error(`Cosine similarity needs equal dimensions (${a.length} vs ${b.length})`);
  }
  if (a.length === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    const x = a[i];
    const y = b[i];
    dot += x * y;
    normA += x * x;
    normB += y * y;
  }
  const denom = Math.sqrt(normA * normB);
  if (denom === 0) return 0;
  return Math.min(1, Math.max(-1, dot / denom));
}

/** L2-normalize a vector into a Float32Array. An all-zero vector stays zero. */
export function normalize(v: ArrayLike<number>): Float32Array {
  const out = Float32Array.from(v);
  let sum = 0;
  for (let i = 0; i < out.length; i++) sum += out[i] * out[i];
  if (sum === 0) return out;
  const scale = 1 / Math.sqrt(sum);
  for (let i = 0; i < out.length; i++) out[i] *= scale;
  return out;
}

/** pgvector text literal, for example `[0.5,-1,0.25]`. Rejects non-finite values. */
export function toVectorLiteral(v: ArrayLike<number>): string {
  const parts: string[] = [];
  for (let i = 0; i < v.length; i++) {
    const x = v[i];
    if (!Number.isFinite(x)) throw new Error(`Vector contains a non-finite value at index ${i}`);
    parts.push(String(x));
  }
  return `[${parts.join(",")}]`;
}
