# Phase 0 · Ground truth Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Prove the v1 code runs on this machine, fix its broken feeds, add the roadmap progress tool, and record the baseline numbers and test set that phase 2 will be measured against.

**Architecture:** No product changes. One small pure module (`src/tooling/roadmap.ts`) plus a CLI script for progress bars; one pure evaluation module (`src/stories/eval.ts`) plus a CLI to score story matching on a labelled set; catalog fixes in `src/packs/catalog.ts`; findings in `docs/phase0/`.

**Tech Stack:** Node 26, TypeScript, Vitest, tsx, better-sqlite3 (existing).

**Spec:** `docs/superpowers/specs/2026-12-14-ahun-v2-design.md` (phase 0 row, sections 6 and 11) and `docs/ROADMAP.md` (phase 0 checklist).

## Global Constraints

- Node `>=22.9` (package.json `engines`). This machine runs v26.14.0.
- Keep `.npmrc` `ignore-scripts=true` unless Task 1 proves better-sqlite3 has no binary for Node 26; then rebuild only that package and record why in `docs/phase0/baseline.md`.
- A roadmap box is ticked only when its tests pass (ROADMAP rule).
- No product behaviour changes in this phase except feed URL fixes.
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Node 26 + better-sqlite3:** the native module may have no prebuilt binary for this Node ABI → Task 1 must surface the exact error and the fix, not hide it.
2. **Ethiopic titles:** `titleTokens` may drop Ge'ez script entirely, so Amharic stories never match → Task 5 test `evaluates Amharic pairs` pins what the baseline does today.
3. **Progress tool on a damaged ROADMAP:** missing `<!-- progress:start/end -->` markers must raise a clear error and leave the file untouched → Task 3 test `throws when markers are missing`.
4. **Phase with zero tasks:** must render 0% without dividing by zero → Task 3 test `bar handles zero total`.
5. **Feeds that fail only from this network** (geo-blocks, Reddit needing a user agent): Task 4 records the error per source and distinguishes "dead URL" from "blocked here" before deleting anything.

---

### Task 1: Install and baseline health

**Files:**
- Create: `docs/phase0/baseline.md`

**Interfaces:**
- Produces: a working `node_modules`; `docs/phase0/baseline.md` section "Health" that later tasks append to.

- [ ] **Step 1:** Run `npm ci`. Expected: exits 0. If better-sqlite3 fails to load later, run `npm rebuild better-sqlite3 --ignore-scripts=false` and note it.
- [ ] **Step 2:** Run `npm run typecheck`. Expected: no errors. Fix only real breakage from newer dependency versions; record each fix.
- [ ] **Step 3:** Run `npm test`. Expected: all tests pass (docs claim 133). Any failure: diagnose with superpowers:systematic-debugging before changing code.
- [ ] **Step 4:** Write `docs/phase0/baseline.md` → section `## Health` with Node/npm versions, test count, typecheck result, every fix made and why.
- [ ] **Step 5:** Tick ROADMAP phase 0 box 1 (install, tests, typecheck). Commit `chore(phase0): install and verify v1 health`.

### Task 2: App runs locally

**Files:**
- Modify: `docs/phase0/baseline.md` (section `## Runs`)

- [ ] **Step 1:** `AHUN_DB_PATH=./data/demo.db npm run seed-demo`. Expected: exits 0, prints stories created.
- [ ] **Step 2:** Start `AHUN_DB_PATH=./data/demo.db npm run dev` in the background. Expected: "Ready" on port 3000.
- [ ] **Step 3:** `curl -s -o /dev/null -w "%{http_code}\n"` for `/`, `/topics`, `/sources`, `/saved`, `/search?q=a`, `/posted`, `/settings`, and one `/story/<id>` taken from the demo DB. Expected: `200` for each (no password set).
- [ ] **Step 4:** Open `/` with the webapp-testing skill (Playwright), take a mobile (390px) and desktop screenshot into `docs/phase0/img/`. Expected: stories visible, no console errors.
- [ ] **Step 5:** Stop the dev server (by its own process id). Record results in `## Runs`. Tick ROADMAP phase 0 box 2. Commit `chore(phase0): app runs with demo data`.

### Task 3: Roadmap progress tool

**Files:**
- Create: `src/tooling/roadmap.ts`, `scripts/progress.ts`, `tests/roadmap.test.ts`
- Modify: `package.json` (script `"progress": "tsx scripts/progress.ts"`)

**Interfaces:**
- Produces:
  - `interface PhaseCount { label: string; done: number; total: number }` — `label` is the heading text after `## Phase `, e.g. `"0 · Ground truth"`.
  - `countPhases(md: string): PhaseCount[]` — tasks are lines starting `- [ ]` or `- [x]`/`- [X]` under a `## Phase ` heading, until the next `## ` heading.
  - `bar(done: number, total: number, width = 20): string` — `filled = round(done/total*width)`, `"█".repeat(filled) + "░".repeat(width-filled)`; total 0 → all `░`.
  - `percent(done: number, total: number): number` — `round(done/total*100)`, 0 when total is 0.
  - `renderProgress(md: string): string` — returns `md` with everything between `<!-- progress:start -->` and `<!-- progress:end -->` replaced by the table; throws `Error("ROADMAP progress markers not found")` if either marker is missing.

- [ ] **Step 1: Write the failing tests** in `tests/roadmap.test.ts`:
  - `countPhases` on a fixture with `## Phase 0 · A` (2 tasks, 1 `[x]`) and `## Phase 1 · B` (1 task) → `[{label:"0 · A",done:1,total:2},{label:"1 · B",done:0,total:1}]`; a `- [ ]` under `## Other` is not counted.
  - `bar(0, 6)` → `"░".repeat(20)`; `bar(3, 6)` → `"█".repeat(10)+"░".repeat(10)`; `bar(6, 6)` → `"█".repeat(20)`.
  - `bar handles zero total`: `bar(0, 0)` → `"░".repeat(20)`, `percent(0, 0)` → `0`.
  - `renderProgress` output contains `` | **Overall** | `██████░░░░░░░░░░░░░░` 33% | 1 / 3 | `` and `` | 0 · A | `██████████░░░░░░░░░░` 50% | 1 / 2 | ``; text outside the markers is unchanged.
  - `throws when markers are missing`: `renderProgress("# x")` throws `"ROADMAP progress markers not found"`.
- [ ] **Step 2:** `npx vitest run tests/roadmap.test.ts`. Expected: FAIL, module not found.
- [ ] **Step 3:** Implement `src/tooling/roadmap.ts`. Table header exactly `| Phase | Progress | Done |` / `| --- | --- | --- |`, overall row first, one row per phase, same row format as in `docs/ROADMAP.md`.
- [ ] **Step 4:** Implement `scripts/progress.ts`: read `docs/ROADMAP.md`, write `renderProgress` result back, print the overall line. On error, print it and exit 1 without writing.
- [ ] **Step 5:** `npx vitest run tests/roadmap.test.ts` → PASS. `npm run progress` → `docs/ROADMAP.md` table unchanged except formatting (still 2 / 87 after Tasks 1–2).
- [ ] **Step 6:** Tick "`npm run progress` script" in ROADMAP, run `npm run progress`, confirm `3 / 87`. Commit `feat(tooling): roadmap progress bars`.

### Task 4: Fix the built-in feeds

**Files:**
- Modify: `src/packs/catalog.ts`
- Create: `docs/phase0/sources-report.md`

- [ ] **Step 1:** `npm run db:migrate && npm run verify-sources > docs/phase0/verify-before.txt`. Expected: a list with ok/FAIL per source (exit code 1 if any fail is fine).
- [ ] **Step 2:** For each FAIL, classify in `docs/phase0/sources-report.md` as **moved** (new feed URL found on the outlet's site), **blocked here** (HTTP 403/451/timeout from this network but the outlet still publishes; check from a second network or the outlet's site), **dead** (no feed exists any more), or **needs header** (e.g. Reddit user agent).
- [ ] **Step 3:** Update `src/packs/catalog.ts`: new URL for **moved**; remove **dead** sources and add a working replacement of the same country and type where one exists; leave **blocked here** in place and listed in the report. **Needs header** → fix in `src/ingest/fetchers.ts` with a test in `tests/ingest.test.ts` asserting the header is sent.
- [ ] **Step 4:** `npm test` → all pass. `npm run verify-sources > docs/phase0/verify-after.txt`. Expected: every source works except ones listed as **blocked here**.
- [ ] **Step 5:** Report before/after counts at the top of the report. Tick the ROADMAP box, `npm run progress`, commit `fix(packs): repair built-in feed addresses`.

### Task 5: Baseline numbers and the labelled story-pair set

**Files:**
- Create: `src/stories/eval.ts`, `scripts/eval-pairs.ts`, `tests/eval.test.ts`, `tests/fixtures/story-pairs.json`
- Modify: `docs/phase0/baseline.md` (sections `## Ingest`, `## Grouping`), `package.json` (script `"eval:pairs": "tsx scripts/eval-pairs.ts"`)

**Interfaces:**
- Consumes: `titleTokens(title: string): string[]` (`src/lib/text.ts`), `makeSig(tokens: string[]): Sig` and `isSameStory(a, b): boolean` (`src/stories/cluster.ts`).
- Produces:
  - `interface StoryPair { a: string; b: string; langA: string; langB: string; same: boolean; note?: string }` (titles, ISO 639-1 languages).
  - `type Matcher = (a: string, b: string) => boolean`
  - `titleMatcher: Matcher` — `isSameStory` on `makeSig(titleTokens(x))` with distinct dummy canonical URLs (`"a"`, `"b"`).
  - `evaluatePairs(pairs: StoryPair[], match: Matcher): { tp: number; fp: number; fn: number; tn: number; precision: number; recall: number; f1: number }` — precision/recall/f1 are 0 when their denominator is 0.
  - Phase 2 plugs an embedding matcher into the same `evaluatePairs`.

- [ ] **Step 1: Ingest baseline.** Fresh DB: `AHUN_DB_PATH=./data/baseline.db npm run db:migrate`, enable all topics with `sqlite3 data/baseline.db "update topics set enabled=1"`, then `time AHUN_DB_PATH=./data/baseline.db npm run ingest`. Record in `## Ingest`: wall time, sources ok/failed, items, stories, stories with `source_count>=2` (`select count(*) from stories where source_count>=2`).
- [ ] **Step 2: Write the failing tests** in `tests/eval.test.ts`:
  - `evaluatePairs` with a stub matcher on 4 pairs (1 tp, 1 fp, 1 fn, 1 tn) → `{tp:1,fp:1,fn:1,tn:1,precision:0.5,recall:0.5,f1:0.5}`.
  - all-negative pairs with a never-match matcher → `precision:0, recall:0, f1:0` (no NaN).
  - `titleMatcher` returns `true` for two clearly identical English headlines from `tests/cluster.test.ts` fixtures, `false` for "Police arrest man after shooting" vs "Police arrest woman after stabbing".
  - `evaluates Amharic pairs`: `titleMatcher` on two identical Amharic titles returns whatever v1 does today, asserted explicitly (if `titleTokens` drops Ge'ez, assert `false` with a comment that phase 2 must fix it).
- [ ] **Step 3:** `npx vitest run tests/eval.test.ts` → FAIL, module not found. Implement `src/stories/eval.ts`. Re-run → PASS.
- [ ] **Step 4: Build the labelled set** `tests/fixtures/story-pairs.json`: at least 200 pairs, at least 80 `same:true`; at least 40 involving Amharic (Amharic–Amharic and Amharic–English, titles taken from BBC Amharic, VOA Amharic, DW Amharic, EBC, Fana and their English counterparts); at least 40 "hard negatives" (similar words, different events). Sources: stories in `data/baseline.db` with `source_count>=2` (positives), adjacent same-topic stories (negatives). Each pair labelled by hand; uncertain pairs dropped, not guessed.
- [ ] **Step 5:** `scripts/eval-pairs.ts`: load the fixture, run `evaluatePairs(pairs, titleMatcher)` overall, for English-only and for Amharic-involved pairs; print a markdown table. `npm run eval:pairs` → table printed.
- [ ] **Step 6:** Paste the table into `## Grouping` with a one-paragraph reading (where v1 fails). Tick both remaining ROADMAP phase 0 boxes, `npm run progress` → phase 0 at 6 / 6. `npm test` → all pass. Commit `feat(eval): baseline numbers and labelled story-pair set`.
