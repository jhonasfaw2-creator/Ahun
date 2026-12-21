import { closeDb } from "@/db/client";
import { readyDb } from "@/db/ready";
import { userTopics } from "@/db/schema";
import { getLocalEmbedderOrNull } from "@/embeddings/local";
import { ingestAll } from "@/ingest/run";
import { resolveUserId } from "./user-arg";

// Usage: npm run ingest [-- --enable world,technology] [--user <id>]
const arg = process.argv.indexOf("--enable");
const db = await readyDb();
try {
  if (arg > -1 && process.argv[arg + 1]) {
    const userId = await resolveUserId(db);
    for (const id of process.argv[arg + 1].split(",")) {
      await db
        .insert(userTopics)
        .values({ userId, topicId: id.trim(), enabled: true, boost: 1 })
        .onConflictDoUpdate({ target: [userTopics.userId, userTopics.topicId], set: { enabled: true } });
    }
  }

  const started = Date.now();
  const r = await ingestAll({ trigger: "cli", embedder: await getLocalEmbedderOrNull() });
  if (r.skipped) {
    console.log("Another refresh is already running.");
  } else {
    console.log(
      `Fetched ${r.sourcesOk}/${r.sourcesTotal} sources in ${((Date.now() - started) / 1000).toFixed(1)}s: ${r.newItems} new items, ${r.storiesCreated} new stories, ${r.storiesMerged} merges.`,
    );
    for (const e of r.errors) console.log(`  failed: ${e.name} (${e.error})`);
    if (r.sourcesTotal === 0)
      console.log("No topics are switched on yet. Open Ahun and pick some, or run: npm run ingest -- --enable world,technology");
  }
} finally {
  await closeDb();
}
