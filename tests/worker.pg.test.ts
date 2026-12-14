import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Pool } from "pg";
import { closeBoss, enqueueIngest, JOB, startWorker } from "@/worker/boss";

// pg-boss needs a real Postgres server, so these tests run only with AHUN_TEST_PG_URL set, e.g.
//   AHUN_TEST_PG_URL=postgres://ahun:ahun@localhost:5433/ahun npx vitest run tests/worker.pg.test.ts
const url = process.env.AHUN_TEST_PG_URL;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function waitFor(check: () => boolean, ms = 15_000): Promise<void> {
  const until = Date.now() + ms;
  while (!check()) {
    if (Date.now() > until) throw new Error("timed out waiting");
    await sleep(100);
  }
}

describe.skipIf(!url)("pg-boss worker (real Postgres)", () => {
  const savedUrl = process.env.AHUN_DATABASE_URL;
  const stops: Array<() => Promise<void>> = [];

  beforeEach(async () => {
    process.env.AHUN_DATABASE_URL = url;
    const pool = new Pool({ connectionString: url });
    await pool.query("DROP SCHEMA IF EXISTS pgboss CASCADE");
    await pool.end();
  });

  afterEach(async () => {
    for (const stop of stops.splice(0)) await stop();
    await closeBoss();
    process.env.AHUN_DATABASE_URL = savedUrl;
  });

  it("ingest jobs run once per singleton key", async () => {
    const first = await enqueueIngest("a");
    const second = await enqueueIngest("b");
    expect(first).toBeTypeOf("string");
    expect(second).toBeNull();
    // A job for specific sources is a different key, so it is kept.
    expect(await enqueueIngest("resume", [7])).toBeTypeOf("string");
  });

  it("tick runs once across two workers", async () => {
    let ticks = 0;
    const handlers = { tick: async () => void (ticks += 1), ingest: async () => undefined };
    stops.push(await startWorker({ handlers, schedule: false }));
    stops.push(await startWorker({ handlers, schedule: false }));
    const { getBoss } = await import("@/worker/boss");
    await (await getBoss()).send(JOB.tick, {});
    await waitFor(() => ticks > 0);
    await sleep(3_000);
    expect(ticks).toBe(1);
  }, 30_000);

  it("stop is graceful", async () => {
    let started = false;
    let finished = false;
    const handlers = {
      tick: async () => undefined,
      ingest: async () => {
        started = true;
        await sleep(1_500);
        finished = true;
      },
    };
    const stop = await startWorker({ handlers, schedule: false });
    await enqueueIngest("manual");
    await waitFor(() => started);
    await stop();
    expect(finished).toBe(true);
  }, 30_000);
});
