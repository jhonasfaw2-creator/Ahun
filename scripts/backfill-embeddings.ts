import { closeDb } from "@/db/client";
import { readyDb } from "@/db/ready";
import { backfillItemEmbeddings } from "@/embeddings/backfill";
import { getLocalEmbedder, releaseLocalEmbedders } from "@/embeddings/local";

// Usage: npm run backfill:embeddings
// Fills items.embedding for rows that have none. Safe to run again; existing stories are not re-clustered.
const db = await readyDb();
try {
  const embedder = await getLocalEmbedder();
  const { updated } = await backfillItemEmbeddings(db, embedder);
  console.log(`Embedded ${updated} items with ${embedder.id}.`);
} finally {
  await releaseLocalEmbedders();
  await closeDb();
}
