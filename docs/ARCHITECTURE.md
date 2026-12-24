# Ahun architecture

This document explains how Ahun is built, why it is built that way, and how the work was phased. It is written so that you can change the code without guessing.

## 1. What Ahun is, in one paragraph

Ahun is a multi-user, self-hosted news reader. Each reader has an account and chooses topics and sources; shared news is fetched once, merged into stories, ranked, and shown as a short finite list each day. A creator mode helps you turn a story into a spoken outline. The web app and a background worker share one Postgres 17 database with pgvector.

## 2. System overview

```
                       ┌──────────── Worker (pg-boss job every minute) ───────────┐
                       │  refresh feeds when due · digest once a day · prune data  │
                       └───────────────────────────────┬──────────────────────────┘
                                                       │
 sources ──► fetchers ──► normalizer ──► items ──► clusterer ──► stories
 (RSS, Atom,   safe fetch     clean title,   (one row per       (one row per
  YouTube,     conditional    summary,       article or         event, many
  HN, Reddit)  GET, size cap  canonical URL  video)             items each)
                                                       │
                                                       ▼
                                            query layer (getToday, getStory,
                                            search, saved, posted)
                                                       │
                                                       ▼
                                  Next.js Server Components ──► your browser (PWA)
                                           │
                                           ├──► /api/v1 JSON API ──► Telegram Mini App, mobile apps
                                           ▲
                                           │ server actions (save, read, add source, ...)
                                           │
                                  Postgres 17 + pgvector ◄── personal state: read, saved, notes, outline, posted
```

The web pages read the query layer directly through Server Components, and server actions handle every write. A thin read-only `/api/v1` JSON API over the same query layer serves the Telegram Mini App and future mobile apps with the reader's session cookie. A pg-boss worker runs the jobs: it ticks every minute and does whatever is due (refresh feeds, send the digest, prune old data). By default the worker runs inside the web process (`AHUN_EMBED_WORKER`, on by default). You can also run it as its own process with `npm run worker`; Docker Compose does that. Both queues use the exclusive policy, so the web server and a separate worker never do the same job twice. Postgres holds the data and the job queue; there is no Redis.

## 3. Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16 (App Router), React 19 | Server Components read the database directly and server actions handle every mutation. The `/api/v1` route handlers are thin wrappers over the same query layer for the Telegram Mini App and mobile clients. |
| Language | TypeScript, strict | The query layer and the schema are shared by pages, scripts and tests. |
| Database | Postgres 17 with pgvector | One database for the app and the job queue. Vector columns are ready for grouping and AI features in later phases. |
| Queue | pg-boss | Jobs live in Postgres, so there is no extra service to run or back up. At most one ingest runs at a time, across every process. |
| ORM and migrations | Drizzle ORM and drizzle-kit | Type-safe queries and plain SQL migrations. The app connects with `pg` (node-postgres); tests use PGlite, an in-process Postgres with pgvector, so they need no Docker. |
| Localisation | next-intl 4 | English and Amharic with no locale-prefixed routes. The locale comes from a cookie, then the signed-in reader's saved language, then English. |
| Styling | Tailwind CSS 4 with CSS variables | Design tokens live in one file, `src/app/globals.css`, and switch for dark mode. |
| Fonts | Schibsted Grotesk (variable) and Noto Sans Ethiopic | A news typeface with a strong weight range, and correct rendering of አሁን. Both are self-hosted. |
| Parsing | `fast-xml-parser` | RSS, Atom, RDF and JSON Feed. |
| HTTP | `undici` | Needed for the guarded DNS lookup in the safe fetcher. |
| Email | `nodemailer` | Any SMTP server. |
| Validation | `zod` | Validates the AI reply before it reaches the interface. |
| Embeddings | `@huggingface/transformers` running quantized ONNX locally | Multilingual embeddings run in-process on CPU with no API key or text sent to a third party. Weights download once into gitignored `data/models`; tests inject a fake embedder. |
| Auth | Better Auth (email and password, optional Google) | Owns users, sessions and accounts, and works with no external service. The Drizzle adapter stores everything in the same Postgres database. |
| Tests | Vitest | 217 tests run on PGlite. 3 pg-boss worker tests run on a real Postgres when `AHUN_TEST_PG_URL` is set. Feeds are served from local fixture servers. |

## 4. Phases

Version 1 was built in six phases. Each one ended with passing tests before the next began.

| Phase | Scope | Result |
| --- | --- | --- |
| 0. Foundation | Project setup, schema, migrations, configuration, authentication | 9 tables, signed-cookie login, route guard |
| 1. Ingestion | Topic packs, safe fetcher, parsers, source discovery, ingest run, retention | About 90 built-in sources, add-by-link, conditional GET, auto-pause of failing feeds |
| 2. Stories | Clustering, ranking, query layer, personal state | Duplicate coverage merged, finite ranked feed, search |
| 3. Interface | Design system, every page, navigation, PWA | Today, Story, Topics, Sources, Saved, Search, Posted, Digest, Settings, Login |
| 4. Creator mode | Notes, outline generator, optional AI, posted tracker | Outlines with or without AI, streak |
| 5. Digest and delivery | Scheduler, morning email, OPML, Docker, docs | One-container deployment |

Version 2 then started phase 1: the schema and app moved to Postgres 17 + pgvector, jobs moved to pg-boss, and existing v1 SQLite data imports with `npm run import-v1`. Phase 1B added accounts with Better Auth, moved personal data under a user id, and added onboarding for country, language and topics. See `docs/ROADMAP.md` for the current phases.

## 5. Data model

All times are UTC milliseconds. They are stored as Postgres `bigint` columns and formatted in `AHUN_TZ` only when shown.

| Table | Holds |
| --- | --- |
| `users`, `sessions`, `accounts`, `verifications` | Better Auth tables. `users` also holds `country` (set at onboarding) and `language` (`en` or `am`, default `en`). |
| `topics` | The ten built-in topics (catalog only). |
| `user_topics` | Per-reader topic choices: `enabled` and `boost` (0.5, 1 or 1.6). Onboarding is complete when a reader has at least one enabled row. |
| `sources` | One row per feed: kind (`rss`, `youtube`, `hackernews`, `reddit`), country, type, weight, fetch health (`etag`, `lastOkAt`, `lastError`, `failureCount`, `pausedAt`) and `added_by` for custom sources. |
| `user_sources` | Per-reader overrides for a source: `enabled` and `weight`. No row means the source default. |
| `user_settings` | Per-reader key and value pairs: feed size, last visit, digest settings. |
| `items` | One row per article or video, linked to its source and its story. `language` is the ISO 639-1 code detected from title and summary (or `und` when unsure). |
| `stories` | One row per event: headline, summary, image, first and last publication time, number of outlets, coverage weight, top Hacker News points. |
| `story_state` | One row per reader and story: saved, read, hidden, posted, notes, and the last generated outline as JSON. |
| `keyword_rules` | One reader's words to hide or boost. |
| `settings` | System-wide key and value pairs: last ingest time, queue time, last prune date. |
| `ingest_runs` | A short history of refreshes, shown in Settings. |
| `locks` | Cross-process ingest lock, so two ingest runs never overlap. |
| `events` | Product analytics: one row per reader action worth measuring (`name`, small JSON `properties`, `created_at`). Written by `src/events/record.ts`; never sent to a third party. |

Shared news (`sources`, `items`, `stories`, `ingest_runs`) is global. Ingest is global too: it fetches an enabled, unpaused source when its topic is followed by at least one reader. Every personal data function takes `userId` as an explicit argument, so isolation is visible at the call site.

Built-in topics and sources come from `src/packs/catalog.ts`. `syncPacks` makes the database match the catalog on every start. It never overwrites a choice you made (topic on or off, source on or off, weights).

## 6. The pipeline

### 6.1 Fetching

`fetchSource` handles each kind of source:

- **RSS, Atom, RDF, JSON Feed:** parsed by `parseFeed`. HTML or garbage raises `NotAFeedError`, which is reported as a failed source, never a crash.
- **YouTube:** channel and playlist feeds. Items are marked as video.
- **Hacker News:** the Algolia API, filtered by a minimum number of points per source.
- **Reddit:** the subreddit `.rss`. When a post links to an article, Ahun uses the article address.

Every request goes through the **safe fetcher** (`src/ingest/safe-fetch.ts`), because users can paste any address:

- http and https only. No credentials inside URLs.
- Private, loopback, link-local and cloud-metadata ranges are blocked, for IPv4, IPv6 and IPv4-mapped IPv6.
- The check happens twice: on the address before connecting, and again inside a guarded DNS lookup at connect time, so a hostile DNS server cannot answer "public" first and "127.0.0.1" second.
- Redirects are followed by hand, up to five, and each hop is checked again.
- 12 second timeout. 3 MB cap, enforced while streaming. Text is decoded with the charset the server declares.
- `AHUN_ALLOW_PRIVATE_FETCH=1` turns the guard off. It exists for tests and local fixtures and should never be set in production.

Feeds are requested with `If-None-Match` and `If-Modified-Since`, so an unchanged feed costs almost nothing. A source that fails eight checks in a row is paused and shown under "Needs attention" on the Sources page.

### 6.2 Normalizing

`toItemRow` cleans titles (HTML tags, entities, the " - Outlet name" suffix), builds a short summary, strips tracking parameters from the address to get a canonical URL, and skips items older than 14 days or with titles shorter than four characters. Future dates are clamped to now.

Then `detectLanguage` (`src/lib/language.ts`) labels each new item from its title and summary with the bundled fastText LID model (`fasttext.wasm.js`, 176 languages, WebAssembly, no network). It stores an ISO 639-1 code, or `und` when the text has fewer than ten letters or the model's confidence is under 0.5. `npm run backfill:language` fills existing rows that still say `und` and never overwrites a detected language. The fastText model is CC-BY-SA 3.0 (Facebook Research); the JS/WASM wrapper is MIT.

### 6.3 Local embeddings

`src/embeddings/local.ts` loads a quantized ONNX sentence-embedding model through `@huggingface/transformers` and runs it in-process on CPU. `getLocalEmbedder` caches one pipeline per model, dtype, cache directory and text prefix; inputs are mean-pooled and L2-normalized into `Float32Array` rows. The `Embedder` interface (`id`, `dimensions`, `embed`) is the seam used by ingest and evaluation, and tests use the deterministic keyword fake in `tests/fake-embedder.ts`, so `npm test` never downloads or runs a model.

The default is `Xenova/multilingual-e5-small` at q8 (384 dimensions, ~135 MB on disk, ~14 ms per short headline after load) with no text prefix. Weights are cached under `AHUN_MODEL_CACHE` (`data/models`, gitignored); `npm run models:download` fetches them once, and embedding fails clearly if the cache is missing and downloads are disabled. `AHUN_EMBED_MODEL` overrides the model id. The model is the MIT-licensed ONNX conversion of `intfloat/multilingual-e5-small`; Transformers.js is Apache-2.0 and `onnxruntime-node` is MIT.

**Choosing the model.** `npm run eval:embeddings` embeds both labelled pair fixtures and sweeps cosine thresholds from 0.75 to 0.95. Candidates were `Xenova/multilingual-e5-small` (with and without the E5 `query: ` prefix), `Xenova/multilingual-e5-base`, and `Xenova/paraphrase-multilingual-MiniLM-L12-v2`; same-language and cross-language thresholds are tuned on the dev fixture only and the held-out fixture is reported unchanged. e5-small without a prefix was chosen: dev combined P 86.2% / R 51.0% / F1 64.1% and held-out P 93.1% / R 38.6% / F1 54.5% against lexical-only held-out F1 51.1%, with cross-language recall rising from 0% to 20%. Thresholds are 0.95 for same-language pairs and 0.86 when both languages are known and differ. e5-base was slower and less precise on held-out, and MiniLM did not clear the dev precision floor. The full tables are in the phase 2.0 plan. Both fixtures hold headlines only, so the benchmark is title-only; title+summary waits for a labelled summary set.

The runtime exists on its own in this step: the benchmark is its only caller, and clustering still uses the lexical rules in section 6.4. Ingest will store item vectors and cluster from them next. Embeddings are vectors only and never go to logs, events or API responses.

### 6.4 Clustering

Same-event articles are merged by comparing titles only. No embedding vectors are used yet (the local runtime is in section 6.3).

Each title becomes a set of weighted tokens. Capitalised words in the middle of the title, acronyms and numbers count as **entities** and weigh double. Two items are the same story when any of these holds:

- they have the same canonical URL, or
- they share at least 2 entities and 2 tokens, with weighted cosine similarity of at least 0.6, or
- they share at least 1 entity and 3 tokens, with similarity of at least 0.5, or
- they share at least 4 tokens, with similarity of at least 0.7.

Only items in the same topic and within 72 hours of each other are compared. When a new item matches two existing stories, they are merged into one. The tests include generic headlines that must not merge ("Police arrest man after shooting" and "Police arrest woman after stabbing").

*Trade-off:* title matching misses stories reworded beyond recognition, and rarely merges two different events with similar titles. That is the right side to err on for a reader that must never hide an event. If this proves too weak in practice, the `isSameStory` function is the single place to improve; an embedding model could be added behind it.

### 6.5 Ranking

```
base      = (1 + 1.2 · ln(coverage) + 0.8 · log10(1 + HN points)) · freshness
freshness = 0.5 ^ ((0.6 · hours since first report + 0.4 · hours since last update) / 14)
score     = base · topic boost · keyword boost (×1.5 per matching word, capped at ×2.25)
```

`coverage` is the sum of the weights of the distinct outlets covering the story, so ten reports from one outlet count once. When the feed mixes topics, each story's rank blends its score against the best story overall (60%) and the best story in its own topic (40%), so one busy topic cannot take the whole list.

### 6.6 Retention

Stories older than 30 days are deleted daily, except saved stories, posted stories and stories with notes.

## 7. The interface

### 7.1 Design direction

Ahun should feel like the start of a day: calm, clear and a little warm at the edges. It deliberately avoids the cream-paper-and-serif look that most reading apps use.

| Token | Light | Dark |
| --- | --- | --- |
| Paper | `#f2f4fa` dawn white | `#0c1022` navy |
| Ink | `#12163a` deep indigo | `#eceffc` |
| Sun (accent) | `#ffc21a` | `#ffca3a` |
| Muted text | `#545a7e` | `#a3aacf` |
| Line | `#dde1ef` | `#232a52` |
| Link and focus | `#3a40c4` | `#a3acff` |

The **sun yellow is rationed**. It marks only three things: the outlet that reported a story first, a story that is new since your last visit, and the toggles and ticks that mean "on". Because it is rare, it is read at a glance.

Type is one family, Schibsted Grotesk. Headlines are 700 to 800 weight with tight tracking; body text is 400 with comfortable line height. The wordmark pairs አሁን in Noto Sans Ethiopic with "Ahun".

### 7.2 The signature: the spread line

Each story carries a thin timeline. There is one dot per outlet, placed where that outlet published, between the first report and now. The first outlet is a yellow dot with a ring. The solid line shows the period in which outlets published, the dotted line shows the quiet time since, and a tick marks now. A short line means the story just broke. A long dotted tail means it has gone quiet. It is drawn as plain SVG on the server (`src/components/spread-line.tsx`), with the layout logic (`layoutSpread`) tested separately: dots never overlap and never leave the line.

The same idea appears twice more: the **day line** at the top of Today (one dot per story, filled as you read, ending at a sun that lights up when you finish) and the 28-day dots on the Posted page.

### 7.3 Structure

```
Onboarding     first run: country, language and topics (shown on Today until a topic is on)
Today          the finite feed, topic chips, "You're caught up"
Brief          (/brief) the same stories as one card per screen; swipe, arrows or buttons,
               Save/Mark read/Hide with Undo, ends on "You're caught up"
Story          headline, who covered it as a vertical timeline, Your post (creator mode)
Topics         follow, and see more or less of each
Sources        add by link, health, OPML import and export
Saved          kept past the 30-day cleanup
Search         the last 30 days
Posted         streak and history
Digest         preview and test email
Settings       theme, feed size, keywords, digest, AI status, refresh history, account and sign out
```

Phones get a bottom bar (Today, Topics, Saved, Posted, Settings) and a search icon in the header. From 768 px up there is a sidebar instead. Content is one column, at most 42 rem wide.

### 7.4 Interaction rules

- Marking a story read or hiding it collapses the row and offers Undo. It does not reload the list underneath you.
- Opening a story marks it read. You can undo that on the story page.
- Switches and segmented controls change instantly and save in the background.
- When a refresh that you started, or that was already running when you opened the page, finishes, the page reloads its data once. Nothing else moves the list.
- Motion is limited to the sun rising at the end of the feed and direct feedback to your actions. Reduced-motion is respected.

### 7.5 Accessibility

Every tappable control has a target of at least 40 px. Focus is always visible. Switches and segmented controls use proper roles. The spread line has a text equivalent. Colour is never the only signal. The layout reflows down to 320 px without horizontal scrolling.

### 7.6 Writing

Plain verbs, sentence case, no filler. A button names what it does ("Add source", "Make a post"). Errors say what happened and what to do next, and do not apologise. Empty screens invite the next step.

### 7.7 Languages

English and Amharic are complete interface languages; story, feed and creator text stays in the language of its outlet. Messages live in `messages/en.json` and `messages/am.json` with matching keys. The locale comes from the `ahun_locale` cookie, then the signed-in reader's saved `users.language`, then English. Readers switch in Settings; the onboarding language select updates both the account and the cookie. Dates, numbers, country names, source types, topic names and error notices follow the interface language, while the digest email uses the reader's saved language.

### 7.8 Installable and offline

`public/sw.js` is a small hand-written service worker. Static assets are cache-first. Page navigations are network-first and each successful page is cached (up to 60), so a story you opened stays readable offline. Pages you never opened show a friendly offline screen. The sign-in page asks the worker to clear its caches, so a shared device keeps nothing after a different person signs in.

## 8. Creator mode

The outline lives in `src/creator/outline.ts`.

- **Template path (no AI):** three hooks, key points built from the story summary (with a prompt where the text has nothing to quote), your notes as "Your take", a closing line, a caption with hashtags derived from the headline and topic, the sources to credit, and a spoken length estimate (about 2.6 words per second).
- **AI path:** when a provider is configured, `callModel` (`src/creator/ai.ts`) sends the story and your notes. Supported: Anthropic, OpenAI, and any OpenAI-compatible server. The prompt marks all story text as untrusted data between delimiters. The reply must be JSON and is validated with zod. If the call fails, or the reply cannot be read, the template outline is returned with a notice that says what happened.
- Your angle autosaves. The last outline is stored with the story, so it is there when you come back.

## 9. Security notes

- **Access:** Better Auth accounts with email and password (minimum 8 characters) and optional Google sign-in. Sessions live in the database and are referenced by an HTTP-only cookie. `src/proxy.ts` checks the session cookie and redirects visitors without one to `/login`; API routes without a cookie get a JSON `401` with `Cache-Control: no-store`. Every page and server action then calls `requireUser()`, which validates the session in the database through Better Auth; `/api/v1` handlers call `apiUser()`, which checks the same database session but returns null instead of redirecting. Actions and API handlers never read a user id from input; they take it from the session. API responses are never cached.
- **Redirects after sign-in** accept only local paths.
- **Outbound requests** go through the safe fetcher (section 6.1).
- **Untrusted content:** feed text is stripped of HTML and rendered as plain text. Source links open with `rel="noopener noreferrer"`. The digest preview is a sandboxed iframe.
- **Headers:** `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`.
- **Not done:** a Content-Security-Policy, which would need a per-request nonce, and CSRF tokens beyond Next.js's built-in same-origin check for server actions. Neither matters for a single-user app behind a password, but add them if you ever open it to others.
- **Secrets:** the AI key and the SMTP address stay on the server and never reach the browser. SMTP errors are shortened so a password inside the URL cannot leak into the interface.

## 10. Engineering decisions

| Decision | Why | Revisit when |
| --- | --- | --- |
| Postgres 17 + pgvector, not SQLite | Many readers, vector search for grouping and Ask Ahun, and one database for the job queue. | Never, likely. |
| Drizzle, not Prisma | Plain SQL migrations, no native engine, and the schema is just TypeScript. | Never, likely. |
| pg-boss, not Redis | Jobs live in the same Postgres database: one less service to run and back up. | Job volume outgrows Postgres, or a queue feature pg-boss lacks is needed. |
| Worker inside the web process by default | One process to run for small installs. Docker Compose runs it as its own service instead. | You scale the web tier horizontally. Then run `npm run worker` once. |
| Title-based clustering | Explainable, fast, free, offline. | Real-world misses show up. |
| Local ONNX embeddings via Transformers.js, not an embedding API | Multilingual vectors run in-process on CPU with no API key, no per-item fee and no story text leaving the server. Weights download once into gitignored `data/models` and then work offline. The `Embedder` interface lets tests inject a fake. | CPU time bottlenecks at much larger ingest volume, or a better small model appears. |
| `Xenova/multilingual-e5-small` q8, title-only, no prefix, 0.95 same / 0.86 cross thresholds | Best held-out result of the candidates: combined P 93.1% / R 38.6% / F1 54.5% vs lexical 51.1%, and 20% cross-language recall vs 0% (dev P 86.2% / R 51.0%). 384 dims, 135 MB, ~14 ms/headline. e5-base was 3× slower with 7 held-out false merges; MiniLM added no cross-language recall. Model MIT (`intfloat/multilingual-e5-small` conversion), Transformers.js Apache-2.0, `onnxruntime-node` MIT. | A larger labelled set, title+summary inputs, or a new model family; re-run `npm run eval:embeddings` and tune on dev only. |
| Item language via fastText LID in WASM | One bundled 917 KB model covers 176 languages including Amharic, under 1 ms per headline, no native dependency, no network, and far more accurate on short text than `franc`. | A language it labels badly becomes a filter; backfill reruns detection. |
| Server Components and server actions, thin `/api/v1` JSON API | Pages and mutations need no separate API; the JSON endpoints reuse the same query layer for the Telegram Mini App and mobile apps. | A client needs write endpoints or token auth; add those deliberately. |
| Better Auth accounts | Real multi-user isolation with email and optional Google sign-in, all in the same Postgres database. | A need for SSO or enterprise identity. |
| Hand-written service worker | Small and fully understood. | You need background sync or push. |
| `ignore-scripts=true` in `.npmrc` | npm would compile better-sqlite3 on every install even though it ships binaries, which needs a C++ toolchain and a download from nodejs.org. It is now used only to import v1 data. | A dependency that truly needs an install script is added. |
| `output: standalone` only in Docker | `npm start` works unchanged for everyone else. | Never. |
| AI is optional and bring-your-own-key | Keeps Ahun free to run and private. | Never. |

## 11. Testing

`npm test` runs 217 tests on an in-process Postgres (PGlite, with pgvector), so it needs no Docker. They cover text cleaning, feed parsing, the safe fetcher (including a DNS-rebinding case), source discovery, clustering and `isSameStory`, the dev and held-out labelled headline pair fixtures, ingestion against local fixture servers, language detection and backfill, embedding math and the fake embedder, the query layer, accounts and sessions, per-user data isolation, onboarding, OPML, the scheduler's due-task logic (injected clock and fakes), the digest, the outline generator with a mocked model, the spread line layout, product events, the English and Amharic catalogs, the `/api/v1` handlers, and the v1 importer. `npm test` never loads a real embedding model; `npm run eval:embeddings` checks the local model and benchmark separately.

The pg-boss worker tests need a real Postgres server. `npm test` skips them. Run them with:

```bash
AHUN_TEST_PG_URL=postgres://ahun:ahun@localhost:5433/ahun npx vitest run tests/worker.pg.test.ts
```

They check that an ingest job runs once per key, that a tick runs once across two workers, and that stop lets a running job finish.

Live feeds cannot be tested in a sandbox. `npm run verify-sources` does that on your machine.

## 12. How to extend it

**Add a topic or source.** Edit `src/packs/catalog.ts`. A source needs a `key`, `name`, `url`, `country` and `type`. Use `kind: "youtube"`, `"hackernews"` or `"reddit"` for those sources. Restart, and the database syncs. Run `npm run verify-sources` to check it.

**Add a new kind of source** (for example Mastodon or a JSON API):

1. Add the kind to the `kind` enum in `src/db/schema.ts` and generate a migration with `npm run db:generate`.
2. Handle it in `fetchSource` (`src/ingest/fetchers.ts`) and return `RawItem[]`.
3. Teach `planDiscovery` (`src/ingest/discover.ts`) to recognise pasted links for it.

**Change how stories are ranked.** Edit `src/stories/rank.ts`. It is a pure function with a test.

**Change the look.** Edit the tokens at the top of `src/app/globals.css`. Components read colours only through those variables.

## 13. Ideas for a later phase

- Embedding-based clustering behind `isSameStory`.
- Facebook and X: neither offers a feed an individual can read without an account or paid API, so they are left out on purpose. Bluesky and Mastodon are the realistic social sources.
- Push notifications for stories that cross a coverage threshold.
- A browser extension to send any page to Ahun.
- Video cards that open the platform's player in place.
