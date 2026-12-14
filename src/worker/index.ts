import { getDb, closeDb } from "@/db/client";
import { startScheduler } from "@/worker/scheduler";

// Standalone worker: `npm run worker`. Use it when you run the web server with AHUN_EMBED_WORKER=0.
const db = getDb();
const stop = startScheduler(db);

const shutdown = (signal: string) => {
  console.log(`[ahun] ${signal} received, shutting down`);
  stop();
  closeDb();
  process.exit(0);
};
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
