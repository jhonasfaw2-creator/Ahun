import { closeDb } from "@/db/client";
import { readyDb } from "@/db/ready";
import { closeBoss, defaultHandlers, startWorker } from "@/worker/boss";

// Standalone worker: `npm run worker`. Use it when the web server runs with AHUN_EMBED_WORKER=0.
const db = await readyDb();
const stop = await startWorker({ handlers: defaultHandlers(db) });

let stopping = false;
const shutdown = async (signal: string) => {
  if (stopping) return;
  stopping = true;
  console.log(`[ahun] ${signal} received, finishing running jobs`);
  await stop();
  await closeBoss();
  await closeDb();
  process.exit(0);
};
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
