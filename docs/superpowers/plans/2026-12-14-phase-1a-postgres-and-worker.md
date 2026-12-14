# Phase 1A · Postgres and background worker Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move Ahun from one SQLite file to Postgres 17 + pgvector with a pg-boss background worker, keeping every v1 feature and test working, and import existing v1 data.

**Architecture:** Drizzle schema rewritten with `pg-core`; one `Db` type served by node-postgres in the app and by in-process PGlite (with the vector extension) in tests, so tests need no Docker. Every data function becomes `async`. The v1 scheduler logic (`runDueTasks`) is kept and run by a pg-boss cron job; manual refresh becomes a pg-boss job instead of work inside the web request. Accounts and per-user data come in plan 1B; this plan keeps the single-user model.

**Tech Stack:** Postgres 17 (`pgvector/pgvector:pg17` image), `pg`, `drizzle-orm` (node-postgres and pglite drivers), `drizzle-kit`, `@electric-sql/pglite`, `pg-boss`, Vitest. `better-sqlite3` stays only for the v1 importer.

**Spec:** `docs/superpowers/specs/2026-12-14-ahun-v2-design.md` (sections 7, 8 "Stack decisions" and "Data model changes", 9 phase 1) and `docs/ROADMAP.md` phase 1.

**Phase 1 is split in three plans**, each ending with a working app:

| Plan | Roadmap items |
| --- | --- |
| **1A (this)** | Postgres + pgvector in Compose · schema on Postgres + v1 import · pg-boss worker · all v1 tests on Postgres |
| 1B Accounts | Better Auth (email, Google) · per-user data · onboarding · per-user data isolation tests |
| 1C Reach | English + Amharic interface (next-intl) · `/api/v1` · `events` table |

## Global Constraints

- Postgres **17** with **pgvector** (spec section 8). Extension created by the first migration: `CREATE EXTENSION IF NOT EXISTS vector`.
- Queue: **pg-boss**, no Redis (spec section 7).
- One VPS, Docker Compose services: **web, worker, postgres** (spec section 8, Hosting).
- All times stay UTC milliseconds as numbers: Postgres columns are `bigint({ mode: "number" })`, never `integer` (ms since 1970 overflows int4).
- New config: `AHUN_DATABASE_URL`, default `postgres://ahun:ahun@localhost:5432/ahun`; value `memory://` means in-process PGlite. `AHUN_DB_PATH` is removed except as the importer's input path.
- Single-user behaviour unchanged in this plan: every page, action and test from v1 behaves the same.
- Commits: small, one concern each, detailed body. **No `Co-Authored-By` or any Claude attribution line** (owner decision 2026-12-14). Push to `origin` after each task.
- A ROADMAP box is ticked only when its tests pass; run `npm run progress` after ticking.

## Review Focus

1. **Postgres down or wrong URL** → `npm run dev`, `npm run worker` and scripts print `Cannot reach Postgres at <host:port>: <reason>` and exit 1, no stack trace. Test `reports an unreachable database clearly` (Task 2).
2. **Web process and standalone worker both running** → each due task runs once, never twice. Test `tick runs once across two workers` (Task 7, real Postgres).
3. **Importing v1 twice, or into a database that already has stories** → refuses with `Target database already has data`, writes nothing. Test `refuses a non-empty target` (Task 8).
4. **Real timestamps** (`Date.now()` ≈ 1.8e12) → stored and read back exactly. Test `round-trips millisecond timestamps` (Task 2).
5. **Search case** — SQLite `LIKE` ignores ASCII case, Postgres `LIKE` does not → search for `nvidia` still finds "Nvidia", and Amharic terms still match. Test `search ignores case and matches Amharic` (Task 5).

---

### Task 1: Postgres in Docker Compose and the database URL setting

**Files:**
- Modify: `docker-compose.yml`, `.env.example`, `src/lib/env.ts`
- Test: `tests/misc.test.ts` (env section)

**Interfaces:**
- Produces: `cfg().databaseUrl: string` (replaces `cfg().dbPath`; keep `migrationsDir`, default `./drizzle`).

- [ ] **Step 1: Write the failing tests** in `tests/misc.test.ts`:
  - `databaseUrl defaults to local Postgres`: with `AHUN_DATABASE_URL` unset, `cfg().databaseUrl === "postgres://ahun:ahun@localhost:5432/ahun"`.
  - `databaseUrl reads AHUN_DATABASE_URL`: set to `memory://` → `"memory://"`.
- [ ] **Step 2:** `npx vitest run tests/misc.test.ts -t databaseUrl` → FAIL.
- [ ] **Step 3:** Add `databaseUrl` to `cfg()` in `src/lib/env.ts`; remove `dbPath`. In `vitest.config.ts` replace `AHUN_DB_PATH: ":memory:"` with `AHUN_DATABASE_URL: "memory://"`.
- [ ] **Step 4:** `docker-compose.yml`: add service `postgres` (`image: pgvector/pgvector:pg17`, env `POSTGRES_USER/PASSWORD/DB = ahun`, volume `pg-data:/var/lib/postgresql/data`, port `127.0.0.1:5432:5432`, healthcheck `pg_isready -U ahun`). Service `ahun` gets `AHUN_DATABASE_URL: postgres://ahun:ahun@postgres:5432/ahun` and `depends_on: postgres: condition: service_healthy`; drop the `ahun-data` volume and `AHUN_DB_PATH`. `.env.example`: replace `AHUN_DB_PATH` with `AHUN_DATABASE_URL` and a comment on `memory://`.
- [ ] **Step 5:** `docker compose up -d postgres` then `docker compose exec postgres psql -U ahun -c "select 1"` → `1`. `npx vitest run tests/misc.test.ts -t databaseUrl` → PASS.
- [ ] **Step 6:** Commit `chore(db): Postgres 17 + pgvector in Docker Compose`, push.

### Task 2: Schema on Postgres, migrations, database client

**Files:**
- Modify: `src/db/schema.ts` (rewrite with `pg-core`), `src/db/client.ts`, `drizzle.config.ts` (`dialect: "postgresql"`), `scripts/migrate.ts`, `package.json`
- Move: `drizzle/0000_shallow_boomerang.sql` → `tests/fixtures/v1-schema.sql` (used by Task 8); delete `drizzle/meta`
- Create: `drizzle/0000_*.sql` (generated), `drizzle/0001_vector.sql` (custom, see Step 4), `tests/db.ts`, `tests/db.test.ts`

**Interfaces:**
- Produces (`src/db/client.ts`):
  - `type Db = PgDatabase<PgQueryResultHKT, typeof schema>` (from `drizzle-orm/pg-core`)
  - `openDb(url: string): Db` — sync; `memory://` → `drizzle(new PGlite({ extensions: { vector } }), { schema })` (`drizzle-orm/pglite`); otherwise `drizzle(new Pool({ connectionString: url }), { schema })` (`drizzle-orm/node-postgres`).
  - `migrateDb(db: Db): Promise<void>` — applies `cfg().migrationsDir` with the matching driver's migrator; on connection failure throws `DbUnreachableError` with message `Cannot reach Postgres at <host:port>: <reason>` (no password in the message).
  - `createDb(url: string, opts?: { seed?: boolean }): Promise<Db>` — `openDb` + `migrateDb` + `syncPacks` unless `seed === false`.
  - `getDb(): Db` — sync process singleton from `cfg().databaseUrl` (no migration; startup migrates, see Task 6).
  - `closeDb(): Promise<void>` — ends the pool / PGlite and clears the singleton.
  - `affected(result: unknown): number` — rows changed by `db.execute`, reading `rowCount` (node-postgres) or `affectedRows` (PGlite), else 0.
- Produces (`tests/db.ts`): `testDb(): Promise<Db>` (one PGlite per test file, migrated, not seeded) and `resetDb(db: Db, opts?: { seed?: boolean }): Promise<void>` (`TRUNCATE` every table `RESTART IDENTITY CASCADE`, then `syncPacks` unless `seed === false`).

- [ ] **Step 1: Write the failing tests** in `tests/db.test.ts`:
  - `applies migrations with pgvector`: `testDb()`, then `select extname from pg_extension where extname = 'vector'` returns one row.
  - `round-trips millisecond timestamps`: insert a `stories` row with `firstAt = lastAt = 1_800_000_000_123`; read back equals `1_800_000_000_123` and `typeof` is `"number"`.
  - `booleans are booleans`: inserted `topics.enabled = true` reads back `true` (not `1`).
  - `reports an unreachable database clearly`: `migrateDb(openDb("postgres://ahun:secret@127.0.0.1:1/ahun"))` rejects with message matching `/^Cannot reach Postgres at 127\.0\.0\.1:1:/` and not containing `secret`.
- [ ] **Step 2:** `npx vitest run tests/db.test.ts` → FAIL.
- [ ] **Step 3:** Rewrite `src/db/schema.ts` with `pgTable`: same tables, columns and indexes as v1; `integer(..., { autoIncrement })` → `integer().generatedAlwaysAsIdentity()` (`serial` is fine too, pick one for all); booleans → `boolean`; real → `doublePrecision`; every time column → `bigint({ mode: "number" })`; text enums stay `text({ enum })`. Exported row types unchanged.
- [ ] **Step 4:** `npx drizzle-kit generate` → `drizzle/0000_*.sql`. Add `drizzle/0001_vector.sql` via `npx drizzle-kit generate --custom --name vector` containing `CREATE EXTENSION IF NOT EXISTS vector;`. Rename so the extension runs first if your drizzle-kit orders by tag (check `drizzle/meta/_journal.json`).
- [ ] **Step 5:** Implement `src/db/client.ts` per Interfaces; `npm i pg pg-boss @electric-sql/pglite && npm i -D @types/pg`. `scripts/migrate.ts`: `await createDb(cfg().databaseUrl)`, print `Database ready`, `await closeDb()`; on `DbUnreachableError` print its message and exit 1.
- [ ] **Step 6:** `npx vitest run tests/db.test.ts` → PASS. `npm run db:migrate` against Docker → `Database ready`. Stop Postgres, run again → the one-line error, exit 1. Start it again.
- [ ] **Step 7:** Commit `feat(db): Drizzle schema and client on Postgres (PGlite in tests)`, push. (Other tests are red until Tasks 3–6; that is expected inside this branch.)

### Task 3: Settings, locks, packs and sources on async Postgres

**Files:**
- Modify: `src/lib/settings.ts`, `src/packs/sync.ts`, `src/sources/service.ts`, `src/sources/opml.ts`, `src/ingest/discover.ts` (DB parts only)
- Test: `tests/misc.test.ts`, `tests/discover.test.ts`

**Interfaces:**
- Produces (all `async`, same names and arguments as v1, returning `Promise<…>` of the v1 type): `getSetting`, `setSetting`, `getNumberSetting`, `acquireLock`, `releaseLock`, `isLocked`, `syncPacks`, and every exported function in `src/sources/service.ts` and `src/sources/opml.ts`.
- Drizzle pg has no `.get()`/`.all()`/`.run()`: `.get()` → `(await q.limit(1))[0]`, `.all()` → `await q`, `.run()` → `await q`. Transactions: `await db.transaction(async (tx) => …)`. `acquireLock` uses `SELECT … FOR UPDATE` inside the transaction instead of SQLite's `behavior: "immediate"`.

- [ ] **Step 1:** Port the tests in `tests/misc.test.ts` and `tests/discover.test.ts` that touch these modules: `beforeAll(async () => { db = await testDb() })`, `beforeEach(() => resetDb(db))`, `await` every call. Add `syncPacks disables catalog sources that left the catalog`: insert a source with `packKey "ethiopia:borkena"`, `builtin true`, `enabled true`; `await syncPacks(db)`; that row has `enabled === false` and still exists (user history kept). Sources the user added (`packKey null`) are untouched.
- [ ] **Step 2:** `npx vitest run tests/misc.test.ts tests/discover.test.ts` → FAIL.
- [ ] **Step 3:** Convert the modules. In `syncPacks`, after upserting, set `enabled = false` on rows where `builtin` and `packKey` not in the current catalog keys.
- [ ] **Step 4:** Same vitest command → the ported tests PASS (scheduler tests may still fail until Task 4).
- [ ] **Step 5:** Commit `refactor(db): async settings, locks, packs and sources on Postgres` (body: list converted modules; note the Borkena fix from phase 0), push.

### Task 4: Ingest, clustering and pruning on async Postgres

**Files:**
- Modify: `src/ingest/run.ts`, `src/ingest/prune.ts`, `src/stories/cluster.ts`, `src/worker/scheduler.ts` (`runDueTasks` only), `src/digest/*.ts` (DB calls)
- Test: `tests/ingest.test.ts`, `tests/cluster.test.ts`, `tests/misc.test.ts` (scheduler and digest sections)

**Interfaces:**
- Produces: `ingestAll(opts): Promise<IngestResult>` (unchanged), `clusterItems(db, itemIds, now?): Promise<ClusterResult>`, `refreshStory(db, storyId, now?): Promise<void>`, `pruneOld(db, now): Promise<{ stories: number; items: number }>`, `isIngesting(db): Promise<boolean>`, `ingestIfStale(intervalMin, db): Promise<void>`, `runDueTasks(db, now, deps): Promise<void>` (unchanged signature).
- `pruneOld`: `db.run(sql…)` → `affected(await db.execute(sql…))`; the SQL itself is standard and stays.
- `kickIngest` is replaced in Task 7; until then keep it, now awaiting the async calls.

- [ ] **Step 1:** Port `tests/ingest.test.ts`, `tests/cluster.test.ts` and the scheduler/digest tests in `tests/misc.test.ts` to `testDb`/`resetDb`/`await`. No assertion values change.
- [ ] **Step 2:** `npx vitest run tests/ingest.test.ts tests/cluster.test.ts tests/misc.test.ts` → FAIL.
- [ ] **Step 3:** Convert the modules. Story merges in `clusterItems` run inside one `db.transaction(async …)`, as in v1.
- [ ] **Step 4:** Same command → PASS.
- [ ] **Step 5:** Commit `refactor(ingest): async ingest, clustering, prune and digest on Postgres`, push.

### Task 5: Story queries, personal state and search

**Files:**
- Modify: `src/stories/queries.ts`, `src/stories/state.ts`, `src/creator/*.ts` (DB calls)
- Test: `tests/queries.test.ts`, `tests/creator.test.ts`

**Interfaces:**
- Produces: every export of `src/stories/queries.ts` and `src/stories/state.ts` with the v1 name and arguments, returning `Promise` of the v1 type.
- Search: `lower(title || ' ' || summary) like …` → `(title || ' ' || summary) ilike ${pattern} escape '\'`; keep `likePattern` escaping of `%` `_` `\`.

- [ ] **Step 1:** Port `tests/queries.test.ts` and `tests/creator.test.ts`. Add `search ignores case and matches Amharic`: stories titled "Nvidia unveils new chip" and "የኢትዮጵያ ብሔራዊ ባንክ አዲስ መመሪያ አወጣ"; `search(db, "nvidia")` returns the first; `search(db, "ብሔራዊ")` returns the second; `search(db, "50%")` returns nothing and does not throw.
- [ ] **Step 2:** `npx vitest run tests/queries.test.ts tests/creator.test.ts` → FAIL.
- [ ] **Step 3:** Convert the modules.
- [ ] **Step 4:** Same command → PASS. Then `npm test` → every test file passes except ones touching pages or scripts (Task 6).
- [ ] **Step 5:** Commit `refactor(stories): async queries, state and search (ILIKE) on Postgres`, push.

### Task 6: App, API routes and scripts on Postgres

**Files:**
- Modify: `src/app/**/*.tsx`, `src/app/actions.ts`, `src/app/api/**/route.ts`, `src/instrumentation.ts`, `scripts/*.ts`
- Test: `tests/ui.test.ts`

**Interfaces:**
- Consumes: everything above. Server Components and actions `await` each data call.
- Produces: `src/instrumentation.ts` `register()` runs `await migrateDb(getDb())` and `await syncPacks(getDb())` once at server start, before starting the worker; on `DbUnreachableError` it logs the one-line message and `process.exit(1)`.

- [ ] **Step 1:** Port `tests/ui.test.ts`.
- [ ] **Step 2:** Convert pages, actions, routes, scripts (`ingest`, `seed-demo`, `verify-sources`, `digest-preview`, `migrate`): `await` calls; scripts end with `await closeDb()`.
- [ ] **Step 3:** `npm run typecheck` → 0 errors. `npm test` → all pass (v1 had 133 tests plus phase 0's 11; count must be ≥ 144 plus this plan's new tests).
- [ ] **Step 4:** With Docker Postgres: `npm run db:migrate && npm run seed-demo && npm run dev`; curl `/`, `/topics`, `/sources`, `/saved`, `/search?q=a`, `/posted`, `/settings`, `/story/1` → 200 each.
- [ ] **Step 5:** Commit `refactor(app): pages, actions and scripts on async Postgres`, push. Tick ROADMAP "Drizzle schema moved to Postgres" only after Task 8 (it includes the v1 import).

### Task 7: pg-boss worker

**Files:**
- Create: `src/worker/boss.ts`, `tests/worker.pg.test.ts`
- Modify: `src/worker/scheduler.ts` (`startScheduler` removed), `src/worker/index.ts`, `src/instrumentation.ts`, `src/ingest/run.ts` (`kickIngest`), `src/app/api/visit/route.ts`

**Interfaces:**
- Produces (`src/worker/boss.ts`):
  - `JOB = { tick: "ahun.tick", ingest: "ahun.ingest" } as const`
  - `getBoss(): Promise<PgBoss>` — started singleton on `cfg().databaseUrl`, schema `pgboss`.
  - `startWorker(db?: Db): Promise<() => Promise<void>>` — creates queues (`tick` and `ingest` with policy `singleton`, so one job active at a time across all processes), schedules `tick` with cron `* * * * *`, registers handlers: `tick` → `runDueTasks(db, Date.now(), deps)` with v1 deps; `ingest` → `ingestAll({ db, trigger: job.data.trigger })`. Returns a stop function (`boss.stop({ graceful: true })`).
  - `enqueueIngest(trigger: string): Promise<void>` — `boss.send(JOB.ingest, { trigger }, { singletonKey: "ingest" })`.
- `kickIngest` and `ingestIfStale` call `enqueueIngest` instead of running ingest inside the web request. `isIngesting` keeps reading the `ingest` lock (unchanged UI polling).
- Decision recorded: clustering stays inside the ingest job, and digest and prune stay inside `tick`'s `runDueTasks` (already tested). Separate per-source fetch jobs come with tiered refresh in phase 2, which needs them per source anyway.
- Not under PGlite: pg-boss needs a real server. `tests/worker.pg.test.ts` runs only when `AHUN_TEST_PG_URL` is set (`describe.skipIf(!process.env.AHUN_TEST_PG_URL)`).

- [ ] **Step 1: Write the failing tests** in `tests/worker.pg.test.ts` (fresh schema per run: drop `pgboss` schema and `TRUNCATE` app tables in `beforeEach`):
  - `ingest jobs run once per singleton key`: `enqueueIngest("a")` twice quickly → one job created (second `send` returns `null`).
  - `tick runs once across two workers`: start two workers on the same URL with a stubbed `runDueTasks` counter; send one `tick` job → counter is 1 after 5 s.
  - `stop is graceful`: a running handler finishes before `stop()` resolves.
- [ ] **Step 2:** `AHUN_TEST_PG_URL=postgres://ahun:ahun@localhost:5432/ahun npx vitest run tests/worker.pg.test.ts` → FAIL. Without the variable → skipped.
- [ ] **Step 3:** Implement `src/worker/boss.ts`; `src/worker/index.ts` → `await migrateDb`, `startWorker()`, graceful stop on SIGINT/SIGTERM then `closeDb()`; `instrumentation.ts` → `startWorker()` when `cfg().embedWorker`.
- [ ] **Step 4:** Same command with the variable → PASS. `npm test` → all pass, `worker.pg` skipped.
- [ ] **Step 5:** Manual: `npm run worker` → logs `worker started`; within a minute a tick runs an ingest (topics enabled). Press Refresh in the app → one `ahun.ingest` job in `pgboss.job`, stories update.
- [ ] **Step 6:** Commit `feat(worker): background jobs on pg-boss`, push. Tick ROADMAP "Background worker on pg-boss", `npm run progress`, commit, push.

### Task 8: Import v1 SQLite data

**Files:**
- Create: `src/db/import-v1.ts`, `scripts/import-v1.ts`, `tests/import-v1.test.ts`
- Modify: `package.json` (`"import-v1": "tsx --env-file-if-exists=.env scripts/import-v1.ts"`)

**Interfaces:**
- Produces: `importV1(sqlitePath: string, db: Db): Promise<ImportReport>` with `interface ImportReport { topics: number; sources: number; stories: number; items: number; storyState: number; keywordRules: number; settings: number; ingestRuns: number }`.
- Reads the SQLite file read-only with `better-sqlite3` (`select * from <table>`), maps 0/1 → booleans, keeps ids, inserts in order topics → sources → stories (with `lead_item_id` null) → items → `update stories set lead_item_id` → story_state → keyword_rules → settings → ingest_runs, all in one transaction (it first deletes the built-in `topics` and `sources` that `syncPacks` seeded, which is safe because no stories exist yet); then resets every identity sequence to `max(id)` (`select setval(pg_get_serial_sequence('<table>','id'), coalesce(max(id),1)) from <table>`). `locks` is not imported. After the transaction it runs `syncPacks(db)` so catalog changes since v1 apply. Throws `Target database already has data` if `stories` or user-added `sources` already has rows.

- [ ] **Step 1: Write the failing tests** in `tests/import-v1.test.ts`: build a temp SQLite file from `tests/fixtures/v1-schema.sql` with 2 topics, 3 sources (one `pack_key` null), 2 stories, 4 items, 1 story_state (`saved_at` set, notes "ሰላም"), 1 keyword rule, 2 settings.
  - `copies every row`: report counts equal the fixture counts; `stories[0].leadItemId` matches; story_state notes is `"ሰላም"`; `topics.enabled` is a boolean.
  - `new rows continue after imported ids`: after import, inserting a story gets `id` > the max imported id.
  - `imports into a freshly seeded database`: target created with `createDb(…)` (packs seeded) → import succeeds and v1 topic choices (`enabled`, `boost`) win.
  - `refuses a non-empty target`: second `importV1` into the same db rejects with `Target database already has data`; counts unchanged.
- [ ] **Step 2:** `npx vitest run tests/import-v1.test.ts` → FAIL.
- [ ] **Step 3:** Implement `importV1` and the script (`npm run import-v1 -- ./data/ahun.db`, prints the report as one line per table).
- [ ] **Step 4:** Same command → PASS. Manual: fresh Docker database (`docker compose down -v postgres && docker compose up -d postgres && npm run db:migrate`), then `npm run import-v1 -- ./data/baseline.db` → report shows 1,559 items, 1,425 stories; the app shows the phase 0 stories.
- [ ] **Step 5:** Commit `feat(db): import v1 SQLite data into Postgres`, push. Tick ROADMAP "Drizzle schema moved to Postgres, migration from v1 SQLite data", `npm run progress`, commit, push.

### Task 9: Compose services, docs and the phase 1A gate

**Files:**
- Modify: `docker-compose.yml` (add `worker` service: same image, `command: npm run worker`, `AHUN_EMBED_WORKER` off in `ahun`), `Dockerfile` (no `/data` volume needed), `README.md` (run with Docker Postgres), `docs/ARCHITECTURE.md` (sections 2, 3, 5: Postgres, pg-boss, PGlite tests), `docs/ROADMAP.md`

- [ ] **Step 1:** `docker compose up -d --build` → `postgres`, `ahun`, `worker` all `healthy`/`running`; `curl -s -o /dev/null -w "%{http_code}" localhost:3000/` → `200`; `docker compose logs worker` shows a tick within 2 minutes.
- [ ] **Step 2:** Update README and ARCHITECTURE: how to run (`docker compose up -d postgres`, `npm run db:migrate`, `npm run dev`), how tests run (PGlite, plus `AHUN_TEST_PG_URL` for worker tests), how to import v1.
- [ ] **Step 3:** Full gate: `npm run typecheck` → 0 errors; `npm test` → all pass; `AHUN_TEST_PG_URL=… npx vitest run tests/worker.pg.test.ts` → pass. Tick ROADMAP "Postgres 17 + pgvector in Docker Compose for development" and "All v1 tests ported and passing on Postgres"; `npm run progress` → Phase 1 at 4 / 10.
- [ ] **Step 4:** Commit `docs: run Ahun on Postgres with the pg-boss worker`, push. Open a pull request `Phase 1A: Postgres and background worker` into `main` (no Claude attribution in the body).
