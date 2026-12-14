/** Runs once when the Next.js server starts: prepares the database, then starts the job worker in this process. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { readyDb } = await import("@/db/ready");
  await readyDb();
  const { cfg } = await import("@/lib/env");
  const { MEMORY_URL } = await import("@/db/client");
  if (!cfg().embedWorker || cfg().databaseUrl === MEMORY_URL) return;
  const globalRef = globalThis as unknown as { __ahunWorker?: boolean };
  if (globalRef.__ahunWorker) return; // hot reload in development
  globalRef.__ahunWorker = true;
  const { startWorker } = await import("@/worker/boss");
  await startWorker();
}
