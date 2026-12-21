import { closeDb } from "@/db/client";
import { readyDb } from "@/db/ready";
import { backfillItemLanguages } from "@/ingest/language";

// Usage: npm run backfill:language
// Fills items.language for existing rows that are still "und". Safe to run again.
const db = await readyDb();
try {
  const { updated } = await backfillItemLanguages(db);
  console.log(`Detected language for ${updated} items.`);
} finally {
  await closeDb();
}
