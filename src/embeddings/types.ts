/**
 * A source of text embeddings. Implementations return unit-length vectors in input order.
 * The local ONNX provider is the production implementation; tests inject a deterministic fake.
 */
export interface Embedder {
  /** Model identifier, safe to print in logs. */
  readonly id: string;
  /** Length of every vector returned by `embed`. */
  readonly dimensions: number;
  /** Embed each text; vectors are L2-normalized. Rejects on model/runtime failure. */
  embed(texts: string[]): Promise<Float32Array[]>;
}
