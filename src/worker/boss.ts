import { PgBoss } from "pg-boss";
import { getDb, type Db } from "@/db/client";
import { sendDigest } from "@/digest/send";
import { getLocalEmbedderOrNull } from "@/embeddings/local";
import { ingestAll } from "@/ingest/run";
import { cfg } from "@/lib/env";
import { runDueTasks } from "@/worker/scheduler";

/**
 * Background jobs on pg-boss (a queue stored in Postgres, no Redis).
 * - ahun.tick runs every minute and does whatever is due: refresh feeds, send the digest, prune.
 * - ahun.ingest refreshes feeds on demand (Refresh button, new topic, resumed source).
 * Both queues use the "exclusive" policy: at most one job per key is queued or running, across every
 * process, so the web server and a separate worker never do the same work twice.
 * Separate per-source fetch jobs come with tiered refresh in phase 2.
 */
export const JOB = { tick: "ahun.tick", ingest: "ahun.ingest" } as const;
const SCHEMA = "pgboss";

export interface IngestJob {
  trigger: string;
  sourceIds?: number[];
}

export interface WorkerHandlers {
  tick: () => Promise<void>;
  ingest: (job: IngestJob) => Promise<void>;
}

const log = (msg: string) => console.log(`[ahun] ${msg}`);

function newBoss(): PgBoss {
  const boss = new PgBoss({ connectionString: cfg().databaseUrl, schema: SCHEMA });
  boss.on("error", (err: Error) => console.error("[ahun] job queue error:", err.message));
  return boss;
}

async function ensureQueues(boss: PgBoss): Promise<void> {
  const existing = new Set((await boss.getQueues()).map((q) => q.name));
  for (const name of Object.values(JOB)) {
    if (!existing.has(name)) await boss.createQueue(name, { policy: "exclusive" });
  }
}

const globalRef = globalThis as unknown as { __ahunBoss?: Promise<PgBoss> };

/** A started pg-boss used to send jobs from this process. */
export function getBoss(): Promise<PgBoss> {
  globalRef.__ahunBoss ??= (async () => {
    const boss = newBoss();
    await boss.start();
    await ensureQueues(boss);
    return boss;
  })();
  return globalRef.__ahunBoss;
}

export async function closeBoss(): Promise<void> {
  const pending = globalRef.__ahunBoss;
  globalRef.__ahunBoss = undefined;
  if (pending) await (await pending).stop({ graceful: true });
}

/** Queue a feed refresh. Returns the job id, or null when the same refresh is already queued or running. */
export async function enqueueIngest(trigger: string, sourceIds?: number[]): Promise<string | null> {
  const key = sourceIds?.length ? `sources:${[...sourceIds].sort((a, b) => a - b).join(",")}` : "all";
  const data: IngestJob = sourceIds?.length ? { trigger, sourceIds } : { trigger };
  return (await getBoss()).send(JOB.ingest, data, { singletonKey: key });
}

/** What the jobs do in production. */
export function defaultHandlers(db: Db = getDb()): WorkerHandlers {
  return {
    tick: () =>
      runDueTasks(db, Date.now(), {
        ingest: async (trigger) => ingestAll({ db, trigger, embedder: await getLocalEmbedderOrNull() }),
        send: (userId) => sendDigest(db, userId),
        log,
      }),
    ingest: async (job) => {
      const r = await ingestAll({
        db,
        trigger: job.trigger,
        sourceIds: job.sourceIds,
        embedder: await getLocalEmbedderOrNull(),
      });
      if (!r.skipped) log(`ingest (${job.trigger}): ${r.sourcesOk}/${r.sourcesTotal} sources ok, ${r.newItems} new items`);
    },
  };
}

export interface StartWorkerOptions {
  handlers?: WorkerHandlers;
  /** Register the every-minute tick schedule. Default true. */
  schedule?: boolean;
}

/** Start processing jobs in this process. Returns a function that stops gracefully (running jobs finish). */
export async function startWorker(opts: StartWorkerOptions = {}): Promise<() => Promise<void>> {
  const handlers = opts.handlers ?? defaultHandlers();
  const boss = newBoss();
  await boss.start();
  await ensureQueues(boss);
  if (opts.schedule !== false) await boss.schedule(JOB.tick, "* * * * *", {}, { singletonKey: "tick" });

  await boss.work(JOB.tick, async () => {
    await handlers.tick();
  });
  await boss.work<IngestJob>(JOB.ingest, async ([job]) => {
    await handlers.ingest(job.data);
  });
  log(`worker started (feeds refresh every ${cfg().ingestIntervalMin} min, time zone ${cfg().tz})`);
  return () => boss.stop({ graceful: true });
}
