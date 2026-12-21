import { and, eq, inArray, isNull } from "drizzle-orm";
import type { Db } from "@/db/client";
import { EMBED_DIM, items } from "@/db/schema";
import { toVectorLiteral } from "./math";
import type { Embedder } from "./types";

export const DEFAULT_EMBED_BATCH = 32;

export interface EmbedResult {
  updated: number;
}

interface Row {
  id: number;
  title: string;
}

function assertDimensions(embedder: Embedder): void {
  if (embedder.dimensions !== EMBED_DIM) {
    throw new Error(
      `Embedder "${embedder.id}" returns ${embedder.dimensions} dimensions but items.embedding expects ${EMBED_DIM}`,
    );
  }
}

async function embedRows(db: Db, embedder: Embedder, rows: Row[], batchSize: number): Promise<EmbedResult> {
  let updated = 0;
  for (let i = 0; i < rows.length; i += batchSize) {
    const batch = rows.slice(i, i + batchSize);
    const vectors = await embedder.embed(batch.map((row) => row.title));
    if (vectors.length !== batch.length) {
      throw new Error(`Embedder "${embedder.id}" returned ${vectors.length} vectors for ${batch.length} titles`);
    }
    for (let j = 0; j < batch.length; j++) {
      const vector = vectors[j];
      // Reject NaN and infinity before they reach Postgres; pgvector accepts neither.
      toVectorLiteral(vector);
      await db.update(items).set({ embedding: Array.from(vector) }).where(eq(items.id, batch[j].id));
      updated += 1;
    }
  }
  return { updated };
}

/** Embed specific new items (ingest) that do not have a vector yet. Titles only, in id order. */
export async function embedItemIds(
  db: Db,
  embedder: Embedder,
  itemIds: number[],
  opts: { batchSize?: number } = {},
): Promise<EmbedResult> {
  if (!itemIds.length) return { updated: 0 };
  assertDimensions(embedder);
  const rows = await db
    .select({ id: items.id, title: items.title })
    .from(items)
    .where(and(inArray(items.id, itemIds), isNull(items.embedding)))
    .orderBy(items.id);
  return embedRows(db, embedder, rows, Math.max(1, opts.batchSize ?? DEFAULT_EMBED_BATCH));
}

/**
 * Fill `items.embedding` for every row that still has none, oldest id first. Re-runnable.
 * It never re-clusters existing stories: run it before the next ingest, or expect old stories
 * to stay as they are.
 */
export async function backfillItemEmbeddings(
  db: Db,
  embedder: Embedder,
  opts: { batchSize?: number } = {},
): Promise<EmbedResult> {
  assertDimensions(embedder);
  const batchSize = Math.max(1, opts.batchSize ?? DEFAULT_EMBED_BATCH);
  let updated = 0;
  for (;;) {
    const rows = await db
      .select({ id: items.id, title: items.title })
      .from(items)
      .where(isNull(items.embedding))
      .orderBy(items.id)
      .limit(batchSize);
    if (!rows.length) break;
    const result = await embedRows(db, embedder, rows, batchSize);
    updated += result.updated;
    if (result.updated === 0) break;
  }
  return { updated };
}
