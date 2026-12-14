/** Runs once when the Next.js server starts. Starts the scheduler inside the web process. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { cfg } = await import("@/lib/env");
  if (!cfg().embedWorker) return;
  const { startScheduler } = await import("@/worker/scheduler");
  startScheduler();
}
