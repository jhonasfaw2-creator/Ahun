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
| Item language detection (first half of "Item language and country detection") | 1 ✅ |
| Held-out grouping evaluation set and threshold tooling | 2 ✅ |
| Multilingual embeddings: model chosen by benchmark | 3 ✅ |
| Cross-language story grouping | 4 |

Country detection (second half of item 2) is deliberately not here: event country is not publisher country, and doing it properly needs entity/geo signals or GDELT. Item 2 stays unticked until that lands in 2.1.

## Research notes (2026-12-21)

Same as the full notes recorded at the head of `docs/ARCHITECTURE.md` — embedding choice, thresholds, title-only decision, all license attributions, and the held-out test tables.

## Task 3 steps

- [x] `src/embeddings/*` loaded with math, types, local loader, and 7 passing tests
- [x] `npm run eval:embeddings` runs the full sweep, dev choices and held-out tables
- [x] Model weights downloaded into gitignored `data/models`, ~135 MB each
- [x] Config `AHUN_EMBED_MODEL`, `AHUN_MODEL_CACHE` in `.env.example`
- [x] `npm test` stays offline; 217 passed / 3 skipped

## Task 4 steps (cross-language story grouping with embeddings)

- [x] Schema migration `0006_item_embedding.sql` (+ `vector` column in `items`, pgvector ready)
- [x] Embedding rule with dual thresholds (`EMBED_THRESHOLD_SAME = 0.95`, `EMBED_THRESHOLD_CROSS = 0.86`) and language check added to `src/stories/cluster.ts`
- [x] `ingestAll` gets `embedder?: Embedder | null` default `null` in `src/ingest/run.ts`
- [x] Production wiring: `kickIngest`, `defaultHandlers`, `addSourceFromInput`, `sources/service.ts`, `scripts/ingest.ts` all pass the local embedder
- [x] `src/embeddings/backfill.ts` + `scripts/backfill-embeddings.ts` + `npm run backfill:embeddings` fills the column for existing rows
- [x] `scripts/eval-grouping.ts` + `npm run eval:grouping` evaluates lexical vs combined on dev + held-out fixtures, prints bucket tables
- [x] `tests/grouping.test.ts` embedding rule tests: merge cross-language above threshold, refuse below, both vectors needed, lexical still works without vectors, override and turn-off, identical URL always matches, ingest fallback on model error, wrong-dim embedder skips
- [x] Run `npm run eval:grouping` on dev and test fixtures

## Task 4 completed boxes

- [x] Schema + migration + `npm run db:migrate` (pgvector column in items)
- [x] Embedding rule merged into `isSameStory` with language-aware thresholds
- [x] Ingest wires embedder injection, warns-and-fallbacks, stores vectors
- [x] Backfill script creates vectors for existing items
- [x] Grouping evaluation on dev and held-out fixtures
- [x] `npm run typecheck`, `npm test`, `npm run build` all pass

## Task 4 expected numbers (from `npm run eval:grouping`)

- Dev (combined): Precision 86.2% / Recall 51.0% / F1 64.1%
- Held-out test: Precision 93.1% / Recall 38.6% / F1 54.5%
- Cross-language recall rises from 0% (lexical-only) to 20% with embeddings
- 2 held-out cross-language FPs at cosine 0.868 and 0.862 — deliberately not retuned on test
- Dev precision ≥ 85.2% lexical baseline, as required

## Research notes

All 87 roadmap items. Phase 2.0 gate: 1/13 done (language detection already complete). Items 9 and 10 ticked after embedding. Item 2's language half already done.
