/** Runs once when the Next.js server starts: prepares the database, then starts the scheduler in the web process. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { readyDb } = await import("@/db/ready");
  await readyDb();
  const { cfg } = await import("@/lib/env");
  if (!cfg().embedWorker) return;
  const { startScheduler } = await import("@/worker/scheduler");
  startScheduler();
}
