# Phase 2.0 · Grouping Core Implementation Plan

**Goal:** Start Phase 2 (Global news engine) with the grouping core: detect the language of every item, choose and run a local multilingual embedding model by benchmark, and group items into one story per event across languages, measured against the phase 0 labelled pairs. No external API and no API keys: after a one-time model download it runs offline.

**Architecture:** Three additions to the ingest/story pipeline.

1. **Language:** every new item gets an ISO 639-1 `items.language` from a local fastText LID model via `fasttext.wasm.js` (WASM, bundled `lid.176.ftz`, 176 languages). `"und"` when the text is too short or the model is not confident. Existing rows are backfilled by an idempotent script.
2. **Embeddings:** `@huggingface/transformers` (transformers.js) runs a quantized multilingual ONNX model in-process on CPU through `onnxruntime-node`. Models are cached under `data/models` (gitignored, already covered by `data`). The model is chosen by benchmark on the labelled story pairs, not guessed. An `Embedder` interface keeps the model swappable and lets tests inject a deterministic fake, so `npm test` never downloads or runs a model.
3. **Grouping:** the existing token matcher stays for exact/near-identical headlines and as fallback. Embeddings add a semantic rule to `isSameStory`: two items in the same topic within 72 h whose normalized vectors have cosine ≥ threshold are the same story even with zero shared tokens (Amharic ↔ English). `items.embedding vector(384)` is filled in batches during ingest before clustering. The embedder is injected into `ingestAll`; production callers pass the local embedder, tests pass a fake or `null` (lexical-only). If embedding fails, ingest still completes with lexical grouping and logs the error.

**Spec:** `docs/superpowers/specs/2026-12-14-ahun-v2-design.md` (multilingual embeddings as the main matcher; `items.language`, `items.country`, `items.embedding` in the data model), `docs/ROADMAP.md` phase 2 items 2 (language half), 9 and 10, and `docs/phase0/baseline.md` (baseline to beat: all 60.5% F1, English 66.2%, Amharic 0%).

**Scope of this plan (2.0):**

| Roadmap item | Task |
| --- | --- |
| Item language detection (first half of "Item language and country detection") | 1 |
| Held-out grouping evaluation set and threshold tooling | 2 |
| Multilingual embeddings: model chosen by benchmark | 3 |
| Cross-language story grouping | 4 |

Country detection (second half of item 2) is deliberately not here: event country is not publisher country, and doing it properly needs entity/geo signals or GDELT. Item 2 stays unticked until that lands in 2.1.

## Research notes (2026-12-21)

- **How great platforms do it:** Ground News clusters articles from different outlets about the same event into one story card; every downstream signal (bias bar, coverage) is computed per cluster, so clustering precision drives everything. It merges by NLP similarity of event, not wording.
- **Production open-source pattern (2026 write-ups):** multilingual embeddings stored in Postgres with pgvector; new items first match existing stories by KNN cosine within an 18–36 h window, remaining items form clusters by similarity graph (Union-Find / connected components); story vector is a sliding-window average; thresholds around 0.87–0.90 when a false merge is costlier than a missed duplicate. SimHash/MinHash-style lexical shingling failed cross-language and on rewrites. Ground News-style follow-up stories ("verdict", "family reacts") are a known source of cluster drift — the time window and a precision-first threshold limit it.
- **Model candidates:** `intfloat/multilingual-e5-small` (384-dim, 118 MB q8, explicitly multilingual including Amharic), `multilingual-e5-base` (768-dim, ~278 MB q8), `paraphrase-multilingual-MiniLM-L12-v2` (384-dim). E5 family is trained for cross-lingual retrieval/similarity. Verify model licenses before shipping; record attribution. BGE-M3 / LaBSE are 2–5× larger for CPU inference and not justified unless the benchmark demands it.
- **Spike on this machine (2026-12-21, Node 26.14):**
  - `fasttext.wasm.js@1.0.0`: ~60 ms load, <1 ms/headline, Amharic 0.999, English 0.78–0.92, empty/short text unreliable (→ `und`). Pure WASM, no native dependency; the bundled `lid.176.ftz` is CC-BY-SA 3.0 (attribute in docs). Compare: `franc` is MIT but ~73% accurate on short text and needs special handling; CLD3 node bindings compile natively and CLD3 is archived.
  - `@huggingface/transformers@4.3.2` + `onnxruntime-node@1.30.0`: installed with `ignore-scripts=true`, runs on Node 26, `Xenova/multilingual-e5-small` q8 = 384-dim, ~118 MB, ~12 ms per short headline after load. Cosine on a same event EN↔EN 0.962, EN↔AM 0.881; unrelated headlines 0.752–0.788. First model download took ~2 min on this network.
- **Decision:** language = fastText WASM; embeddings = local ONNX via transformers.js; model and threshold = Task 3 benchmark on the labelled pairs, with the new held-out test set reported separately.

## Global Constraints

- Style: match existing code (double quotes, 2 spaces, semicolons, `@/` alias, Drizzle schema in `src/db/schema.ts`, thin scripts in `scripts/`). Application timestamps stay bigint UTC ms.
- `npm test` must stay offline, deterministic and fast: no model download or real inference in unit tests. Model-dependent checks live in `npm run eval:embeddings` / `npm run eval:grouping`.
- Model files never committed (`data/models` is gitignored); cache dir and model id are configurable through `src/lib/env.ts`. No external embedding API.
- Grouping bias stays precision-first: a missed duplicate hides nothing; a false merge is visible. Tune thresholds on the dev fixture only, then report the held-out test fixture.
- One concern per commit, authored as the user, no AI attribution footer. `npm run typecheck` and `npm test` pass before every commit. Push to `origin main` after each task.
- Tick a ROADMAP box only when its tests pass; run `npm run progress`, update the README progress block and `docs/ARCHITECTURE.md` after each tick.
- Embeddings never leak into logs or events; model downloads print only the model id and cache path.

---

### Task 1: Item language detection

**Files:**
- Modify: `package.json` (add `fasttext.wasm.js`), `src/db/schema.ts`, `src/ingest/normalize.ts` (type only if needed), `src/ingest/run.ts`, `scripts/seed-demo.ts`, `docs/ARCHITECTURE.md`
- Create: `src/lib/language.ts`, `src/ingest/language.ts`, `scripts/backfill-language.ts`, `drizzle/0005_*.sql` (generated), `tests/language.test.ts`

**Interfaces:**
- `src/lib/language.ts`: `UNKNOWN_LANGUAGE = "und"`, `detectLanguage(text: string): Promise<string>` — returns a lowercase ISO 639-1 code from fastText (`alpha2`), or `"und"` when the text has no usable letters, is below the minimum length, or the model's possibility is below 0.5. One lazily created model per process; the bundled WASM/model needs no network.
- `items.language text not null default 'und'`.
- `src/ingest/run.ts`: for every freshly parsed row, set `language = await detectLanguage(title + " " + summary)` (truncated to 400 chars) before storing. `NewItemRow` carries `language`; unknown text stores `"und"`.
- `src/ingest/language.ts`: `backfillItemLanguages(db, opts?: { batchSize?: number }): Promise<{ updated: number }>` — updates only rows where `language = 'und'`, leaves detected languages alone, re-runnable. CLI `npm run backfill:language` wraps it.
- `scripts/seed-demo.ts`: demo items go through the same detection so the demo database has real languages.

**Steps:**
- [x] Write `tests/language.test.ts`: English, Amharic, French and Arabic titles map to `en`, `am`, `fr`, `ar`; mixed Amharic/English picks the dominant language; empty, digits-only and one-word ambiguous inputs give `und`; ingest of an English and an Amharic fixture source stores both languages; backfill fills only `und` rows and does not touch existing detected values.
- [x] Install `fasttext.wasm.js`, add the column, generate `drizzle/0005_*.sql`, run `npm run db:migrate` against the dev database.
- [x] Implement the detector, wire ingest and seed-demo, add the backfill script and package script.
- [x] `npm run typecheck` and `npm test` pass. Update ARCHITECTURE §6.2, data model table and the engineering-decisions row. Commit `feat(language): detect item language during ingest`, push.

---

### Task 2: Held-out grouping evaluation set

**Files:**
- Create: `tests/fixtures/story-pairs-test.json`
- Modify: `src/stories/eval.ts`, `scripts/eval-pairs.ts`, `tests/eval.test.ts`

**Interfaces:**
- `StoryPair` gains optional `id?: string`, `note` already exists; the existing `story-pairs.json` remains the dev/tuning set (unchanged, so phase 0 numbers stay comparable). The new fixture is the frozen held-out test set.
- Add ~150–200 new hand-labelled real headline pairs from live feeds, balanced across: English same-event rewrites, English hard negatives (shared names, places, numbers, generic phrasing), Amharic ↔ Amharic same/different (including prefix/suffix word-form variants), Amharic ↔ English same event, cross-language hard negatives. Every pair has a short `note` saying what makes it same or different.
- `src/stories/eval.ts`: `languageBuckets(pairs)` shared by scripts (All, English only, Amharic involved, Amharic ↔ English); `evaluatePairs` unchanged. `scripts/eval-pairs.ts` keeps printing the lexical baseline and prints a second table for the test fixture when present.

**Result (2026-12-21):** `tests/fixtures/story-pairs-test.json` holds 188 new pairs: 54 English same-event, 71 English hard negatives, 6 Amharic↔Amharic same, 22 Amharic↔Amharic different, 10 Amharic↔English same, 25 cross-language hard negatives; no headline appears in the dev fixture. Lexical baseline on the held-out set: All 52.1% F1, English 62.5%, Amharic involved 0%.

**Steps:**
- [x] Harvest headlines from live English and Amharic feeds (BBC, Guardian, Al Jazeera, Reuters, BBC Amharic, DW Amharic, VOA Amharic, Fana) and hand-label pairs; store a few same-event pairs per real event and deliberate hard negatives. Do not derive pairs from the test set for tuning.
- [x] Extend eval helpers and tests: fixture validity (all fields, unique pairs, both labels present in every bucket, no overlap with dev fixture), bucket splitting.
- [x] `npm run eval:pairs` prints dev and test baseline tables. Commit `test(eval): held-out labelled headline pair set`, push.

---

### Task 3: Local embedding runtime and model benchmark

**Files:**
- Modify: `package.json` (add `@huggingface/transformers`, scripts `models:download`, `eval:embeddings`), `.env.example`, `src/lib/env.ts`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md` (tick item 9), `README.md` (progress + model download note)
- Create: `src/embeddings/types.ts`, `src/embeddings/math.ts`, `src/embeddings/local.ts`, `scripts/models-download.ts`, `scripts/benchmark-embeddings.ts`, `tests/embeddings.test.ts`
- Create: `drizzle/meta` not touched yet (no schema change in this task)

**Interfaces:**
- `src/embeddings/types.ts`: `Embedder { readonly id: string; readonly dimensions: number; embed(texts: string[]): Promise<Float32Array[]> }` — returns unit-length vectors in input order. Rejects with a clear message when the model cannot load; does not silently return zeros.
- `src/embeddings/math.ts`: `cosineSimilarity(a: ArrayLike<number>, b: ArrayLike<number>): number`, `normalize(v: number[]): Float32Array`, `toVectorLiteral(v: ArrayLike<number>): string` — pure, tested.
- `src/embeddings/local.ts`: `getLocalEmbedder(opts?: { model?: string; cacheDir?: string; dtype?: string }): Promise<Embedder>` — lazy singleton per model id; `feature-extraction` pipeline, mean pooling, L2 normalize, CPU, default dtype `q8`; model prefix (`"query: "` for E5 symmetric similarity) configurable per model. Cache dir default `cfg().modelCacheDir` resolved to an absolute path (`data/models` by default); model default `cfg().embedModel`.
- `src/lib/env.ts`: `embedModel` (`AHUN_EMBED_MODEL`, default from benchmark) and `modelCacheDir` (`AHUN_MODEL_CACHE`, default `data/models`).
- Scripts: `npm run models:download` loads the default embedder and runs one warm-up embed (prints model id and cache path). `npm run eval:embeddings` benchmarks candidates on dev and test fixtures: sweeps cosine thresholds 0.75–0.95 step 0.01, reports per-bucket precision/recall/F1, precision-first chosen threshold, model load time, ms/headline and model size. Candidates: `Xenova/multilingual-e5-small` q8, `Xenova/multilingual-e5-base` q8, `Xenova/paraphrase-multilingual-MiniLM-L12-v2` q8; evaluate title-only vs title+summary on dev and pick.
- Tests: math correctness (identical = 1, orthogonal = 0, opposite = −1, normalization, vector literal format); env defaults and overrides; fake embedder contract used by later tests; no real model in `npm test`.

**Steps:**
- [ ] Install `@huggingface/transformers`, implement types/math/local provider and env config with tests.
- [ ] Write setup and benchmark scripts; run benchmark, record the full table + decision (model, input text, threshold) in this plan and ARCHITECTURE. Confirm license/attribution for the chosen model in docs.
- [ ] Tick ROADMAP item "Multilingual embeddings: model chosen by benchmark", run `npm run progress`, update README progress block. Commit `feat(embeddings): local multilingual embeddings with benchmark`, push.

---

### Task 4: Store item embeddings and group across languages

**Files:**
- Modify: `src/db/schema.ts` (+ generated `drizzle/0006_*.sql`), `src/stories/cluster.ts`, `src/ingest/run.ts`, `src/worker/boss.ts`, `src/sources/service.ts`, `scripts/ingest.ts`, `scripts/seed-demo.ts`, `scripts/eval-pairs.ts` (or new `scripts/eval-grouping.ts`), `src/stories/eval.ts`, `.env.example`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md` (tick item 10), `README.md`
- Create: `src/embeddings/backfill.ts`, `scripts/backfill-embeddings.ts`, `scripts/eval-grouping.ts`, `tests/grouping.test.ts`
- Modify tests: `tests/cluster.test.ts` (keep lexical tests, add embedding rules), `tests/ingest.test.ts` (fake embedder path), `tests/db.ts` unchanged

**Interfaces:**
- Schema: `items.embedding vector("embedding", { dimensions: EMBED_DIM })` nullable (`EMBED_DIM = 384` unless the benchmark picks another model).
- `src/stories/cluster.ts`:
  - `isSameStory(a: { canonicalUrl: string; sig: Sig; embedding?: ArrayLike<number> | null }, b, opts?: { embeddingThreshold?: number }): boolean` — canonical URL or any existing lexical rule, or (both embeddings present) `cosineSimilarity >= EMBED_THRESHOLD`. `EMBED_THRESHOLD` is the precision-first value from Task 3. Existing callers/tests keep working with `embedding` absent.
  - `clusterItems(db, itemIds, now, opts?: { embeddingThreshold?: number })`: recent members in the topic carry embeddings; for each embedded new item, semantic candidates are all recent members of the same topic whose `|publishedAt − item.publishedAt| ≤ 72 h`. Token/URL candidate index is still used for lexical matches. Matches merge into stories exactly as today (state merged, duplicates merged, `refreshStory` recomputed). `touched` includes all affected stories.
- `ingestAll`: new `IngestOptions.embedder?: Embedder | null` (default `null` = lexical-only, so tests and library callers never load a model implicitly). When provided: after `storeItems`/before `clusterItems`, batch-embed new items' text chosen in Task 3 (default title), store vectors, then cluster. If embedding throws, log a warning and continue lexical-only; the ingest result is still returned.
- Production wiring passes the local embedder: `defaultHandlers` (tick + ingest), `scripts/ingest.ts`, `sources/service.ts` add-source refresh, and the memory-mode path in `kickIngest`. `seed-demo` and all tests keep `embedder: null` or a fake.
- `src/embeddings/backfill.ts`: `backfillItemEmbeddings(db, embedder, opts?: { batchSize?: number }): Promise<{ updated: number }>` embeds only `embedding IS NULL` rows in id order, batches, updates; re-runnable. CLI `npm run backfill:embeddings`. Does not retroactively merge existing stories; documented.
- `scripts/eval-grouping.ts` (`npm run eval:grouping`): evaluates lexical-only vs lexical+embeddings on dev and frozen test fixtures, title matcher and combined matcher, per language bucket, printing the same markdown table shape as the phase 0 baseline.
- `tests/grouping.test.ts` (and updated cluster/ingest tests): embedding rule merges cross-language headlines above threshold, refuses below threshold, requires both vectors, lexical rules still apply without embeddings and always on canonical URL equality; fake embedder ingest stores vectors, groups EN + AM same-event into one story with two sources, keeps unrelated items apart; throwing embedder falls back to lexical without failing ingest; backfill embeds only missing rows.

**Steps:**
- [ ] Schema + migration + `npm run db:migrate`; pure matcher changes with tests first.
- [ ] Wire embedding into ingest and production call sites; add backfill and CLI scripts; add embeddings evaluation script.
- [ ] Run `npm run eval:grouping` on dev and test fixtures; record final numbers here and in ARCHITECTURE; verify cross-language bucket beats 0% recall and overall precision stays ≥ phase 0's 85%.
- [ ] `npm run typecheck`, `npm test`, `npm run build` pass. Tick ROADMAP "Cross-language story grouping", run `npm run progress`, update README/ARCHITECTURE. Commit `feat(grouping): cross-language story grouping with embeddings`, push.

---

## Phase 2.0 gate

- [ ] `npm run typecheck` → 0 errors; `npm test` → all pass offline (no model download); `npm run build` succeeds.
- [ ] `npm run models:download` followed by `npm run eval:grouping` reproduces the documented dev and test tables; model decision and threshold recorded.
- [ ] ROADMAP: item 9 and 10 ticked, item 2 still open (country half pending 2.1); README progress block matches `npm run progress`.
- [ ] Item 2's language half documented in ARCHITECTURE data model + §6.2; clustering section §6.3 rewritten; engineering decisions table has language detector + local embeddings + model choice rows.
- [ ] Working tree clean, `main` pushed to `origin`.
