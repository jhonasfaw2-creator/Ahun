import { closeDb, getDb } from "@/db/client";
import { topics } from "@/db/schema";
import { eq } from "drizzle-orm";
import { ingestAll } from "@/ingest/run";

// Usage: npm run ingest [-- --enable world,technology]
const arg = process.argv.indexOf("--enable");
const db = getDb();
if (arg > -1 && process.argv[arg + 1]) {
  for (const id of process.argv[arg + 1].split(",")) db.update(topics).set({ enabled: true }).where(eq(topics.id, id.trim())).run();
}

const started = Date.now();
const r = await ingestAll({ trigger: "cli" });
if (r.skipped) {
  console.log("Another refresh is already running.");
} else {
  console.log(`Fetched ${r.sourcesOk}/${r.sourcesTotal} sources in ${((Date.now() - started) / 1000).toFixed(1)}s: ${r.newItems} new items, ${r.storiesCreated} new stories, ${r.storiesMerged} merges.`);
  for (const e of r.errors) console.log(`  failed: ${e.name} (${e.error})`);
  if (r.sourcesTotal === 0) console.log("No topics are switched on yet. Open Ahun and pick some, or run: npm run ingest -- --enable world,technology");
}
closeDb();
