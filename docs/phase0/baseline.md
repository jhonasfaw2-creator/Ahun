# Phase 0 baseline

Measured on 2026-12-14 on the owner's machine (Linux, CachyOS).

## Health

| Check | Result |
| --- | --- |
| Node | v26.14.0 |
| npm | 12.2.3 |
| `npm ci` | exit 0 (`ignore-scripts=true` kept) |
| better-sqlite3 | prebuilt binary loads on Node 26, no rebuild needed |
| `npm run typecheck` | 0 errors |
| `npm test` | 10 files, 133 / 133 tests pass |

Fixes needed: none. `npm audit` reports advisories in dev and transitive dependencies; left for phase 8 security review.

## Runs

- `npm run seed-demo` into `./data/demo.db`: 45 items in 12 stories, exit 0.
- `npm run dev`: ready in about 0.6 s (Next.js 16.5.1, Turbopack). Port 3000 was taken by another program on this machine, so Next used 3001.
- HTTP 200 for `/`, `/topics`, `/sources`, `/saved`, `/search?q=a`, `/posted`, `/settings`, `/story/1` (no password set).
- Screenshots: [mobile 390 px](img/home-mobile.png), [desktop 1440 px](img/home-desktop.png). No browser console errors.
- `next dev` writes `AGENTS.md` (Next.js agent notes) into the repo root on every run; it is committed so the tree stays clean.

## Ingest

Fresh database, all 10 topics on, one `npm run ingest` (2026-12-14, evening, Addis Ababa):

| Measure | Value |
| --- | --- |
| Wall time | 13.1 s |
| Sources | 78 ok / 12 failed (see [sources report](sources-report.md)) |
| New items | 1,559 |
| Stories | 1,425 (11 merges into existing stories during the run) |
| Stories with 2+ outlets | 63 (4.4%) |
| Stories with 3+ outlets | 12 |
| Most outlets on one story | 5 |

Items per day is close to the items count here: almost every feed returns only its last 24–48 hours. A per-day rate needs the worker running for several days (phase 1).

## Grouping

`npm run eval:pairs` on `tests/fixtures/story-pairs.json`: 208 hand-labelled pairs of real headlines (98 same event, 48 involving Amharic, 88 hard negatives). Amharic headlines come from the BBC Amharic and Fana Amharic feeds; VOA Amharic and DW Amharic returned empty feeds on this day.

| Set | Pairs | TP | FP | FN | TN | Precision | Recall | F1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All | 208 | 46 | 8 | 52 | 102 | 85.2% | 46.9% | 60.5% |
| English only | 160 | 46 | 8 | 39 | 67 | 85.2% | 54.1% | 66.2% |
| Amharic involved | 48 | 0 | 0 | 13 | 35 | 0.0% | 0.0% | 0.0% |
| Amharic ↔ English | 28 | 0 | 0 | 11 | 17 | 0.0% | 0.0% | 0.0% |

**Reading.** v1 is careful but misses a lot: when it groups two headlines it is right 85% of the time, but it finds only about half of the same-event pairs in English, because outlets word the same event differently ("Somali Airlines resumes flying after a 35-year absence" vs "Somalia's national airline takes off again after 35 years on the ground"). Its 8 false merges come from shared names in different events: two Node.js releases, two "Today in…" date columns, two OpenAI/Anthropic pieces, two Russia/Ukraine stories. In Amharic it groups nothing at all. Across languages that is expected (no shared words), but it also misses two BBC Amharic headlines about the same fighting near Badme. Amharic attaches prefixes and suffixes to words (በ-, የ-, -ን), so the same word rarely appears in the same form twice. Phase 2 needs multilingual embeddings for cross-language pairs, and Amharic-aware tokens or embeddings for Amharic–Amharic pairs. The phase 2 matcher plugs into the same `evaluatePairs` and must beat these numbers.
