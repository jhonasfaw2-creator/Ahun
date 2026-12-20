# Phase 1B · Accounts and per-user data Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the single-user password gate with real accounts (Better Auth: email and Google), move every personal choice and every piece of personal state under a user id, and give new users an onboarding screen for country, language and topics.

**Architecture:** Better Auth owns `users`, `sessions`, `accounts` and `verifications`; the app reads the user from the session in every page, action and route. Shared news stays global (`topics` catalog, `sources`, `stories`, `items`, `ingest_runs`, `locks`). Personal data moves to `user_topics`, `user_sources`, `user_settings`, and `story_state` / `keyword_rules` gain `user_id`. Ingest is global: it fetches every active source of a topic that at least one user follows. Every personal data function takes `userId` as an explicit argument so isolation is visible at the call site.

**Tech Stack:** `better-auth` 1.7 with `@better-auth/drizzle-adapter` on Postgres (PGlite in tests), Next.js 16 `proxy.ts`, server actions, Drizzle, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-14-ahun-v2-design.md` (sections 8 "Stack decisions" and "Data model changes", 9 phase 1) and `docs/ROADMAP.md` phase 1.

**Scope of this plan (1B):**

| Roadmap item | Task |
| --- | --- |
| Accounts with Better Auth: email, Google | 1, 4 |
| Per-user data: topics, sources, story state, keywords, settings | 2, 3 |
| Onboarding for new users (pick country, language, topics) | 3, 4 |
| Per-user data isolation tests | 2, 3 |

Not in this plan (plan 1C): next-intl English and Amharic interface, `/api/v1`, `events` table.

## Global Constraints

- Accounts are always on. Email and password works with no external service; Google appears only when `AHUN_GOOGLE_CLIENT_ID` and `AHUN_GOOGLE_CLIENT_SECRET` are both set.
- `AHUN_AUTH_SECRET` signs sessions. Production must set it; development gets a fixed insecure fallback plus a warning in `.env.example`.
- Better Auth tables use `timestamp` columns with `mode: "date"` because Better Auth reads and writes `Date` objects. Every app table keeps `bigint({ mode: "number" })` UTC milliseconds.
- Auth tables are plural: `users`, `sessions`, `accounts`, `verifications` (`usePlural: true`).
- Personal data functions take `userId` as the first argument after `db`. Never filter a personal table without `userId`.
- Ingest is global: a source is fetched when it is enabled, not paused, and its topic is followed by at least one user.
- Onboarding is complete when the user has at least one enabled `user_topics` row. Country and language live on `users`.
- Tests run on PGlite; auth tests build `createAuth(db)` against the test database. No test touches the network.
- Commits: small, one concern each, detailed body, authored as the user, **no AI attribution footer** (owner decision 2026-12-14). Push to `origin` after each task.
- A ROADMAP box is ticked only when its tests pass; run `npm run progress` after ticking.

## Review Focus

1. **Two users, one story** → saving, reading, hiding, posting, notes and outlines for user A never show for user B. Test `personal state is isolated between users` (Task 2).
2. **Two users, different topics and keywords** → each feed only uses that user's topics, topic boosts, mute/boost words and feed size. Test `feeds use each user's own topics, keywords and settings` (Task 2).
3. **Removing a keyword by id** → user A cannot delete user B's rule by passing its id. Test `a user cannot remove another user's keyword rule` (Task 2).
4. **Signed-in pages and actions** → every page and action resolves the user from the Better Auth session; no action reads a user id from form input. Manual check (Task 4).
5. **Proxy only checks the cookie exists** → every page, action and route validates the session again with `requireUser()`.
6. **Google sign-in** → Google buttons and provider config appear only when both Google env vars are set. Test `google provider is configured only with both keys` (Task 1).
7. **v1 import** → imports shared news and one user's personal rows; refuses a second run. Tests in `tests/import-v1.test.ts` (Task 3).

---

### Task 1: Better Auth accounts (email and Google)

**Files:**
- Modify: `src/db/schema.ts`, `src/lib/env.ts`, `src/lib/auth.ts`, `src/proxy.ts`, `.env.example`, `vitest.config.ts`
- Create: `src/app/api/auth/[...all]/route.ts`, `src/lib/auth-client.ts`, `src/lib/session.ts`, `src/components/auth-forms.tsx`, `src/app/(bare)/signup/page.tsx`
- Modify: `src/app/(bare)/login/page.tsx`, `src/components/forms.tsx` (remove old `LoginForm`), `src/app/actions.ts` (`loginAction` removed, `logoutAction` uses Better Auth)
- Test: `tests/auth.test.ts`, `tests/env.test.ts`, `tests/misc.test.ts` (remove old auth block)

**Interfaces:**
- `createAuth(db: Db = getDb())` in `src/lib/auth.ts` returns a Better Auth instance with `emailAndPassword.enabled`, optional `socialProviders.google`, `user.additionalFields.country` / `language`, `plugins: [nextCookies()]`, `baseURL = cfg().publicUrl`, `secret = cfg().authSecret`.
- `getAuth()` returns the cached instance on the process database.
- `googleEnabled(): boolean` — both Google env vars are non-empty.
- `currentUser(): Promise<SessionUser | null>` and `requireUser(): Promise<SessionUser>` (`redirect("/login")` when no session). `SessionUser = { id: string; email: string; name: string; country: string | null; language: string }`.
- `cfg()` replaces `password` and `secret` with `authSecret`, `googleClientId`, `googleClientSecret`.
- Schema adds: `users`, `sessions`, `accounts`, `verifications` (Better Auth field names in camelCase properties, snake_case columns; `usePlural: true`).
- `src/app/api/auth/[...all]/route.ts` exports `GET` and `POST` through `getAuth().handler`.
- `proxy.ts` uses `getSessionCookie(request)` from `better-auth/cookies`; public paths: `/login`, `/signup`, `/offline`, `/icons/`, `/manifest.webmanifest`, `/sw.js`, `/api/auth/`; `/api/*` without a cookie returns `401 {"error":"unauthorized"}`.

- [ ] **Step 1: Write the failing tests** in `tests/auth.test.ts`:
  - `signs up and signs in with email and password`: `createAuth(db).api.signUpEmail({ body: { email: "a@example.com", password: "correct-horse-9", name: "A" } })` creates one `users` row and one `accounts` row with `providerId: "credential"`; `signInEmail` returns a session; `getSession` with the returned cookie header returns the user.
  - `rejects a duplicate email and a short password`: second sign-up of the same email fails; password shorter than 8 characters fails.
  - `signs out and the session no longer works`: `signOut` then `getSession` returns null.
  - `google provider is configured only with both keys`: with no Google env vars, `socialProviders` has no `google`; with both set, it has `google` with the given client id.
  - `new users start in English with no country`: `users.language === "en"`, `country === null`.
  - Update `tests/env.test.ts`: `authSecret` default and `AHUN_AUTH_SECRET` override; `googleClientId`/`googleClientSecret` read from env.
  - Remove the old `auth` block from `tests/misc.test.ts`.
- [ ] **Step 2:** `npx vitest run tests/auth.test.ts tests/env.test.ts` → FAIL.
- [ ] **Step 3:** Add the four auth tables to `src/db/schema.ts`; `npx drizzle-kit generate` → `drizzle/0002_*.sql`; `npm run db:migrate` against Docker Postgres.
- [ ] **Step 4:** Update `src/lib/env.ts`; rewrite `src/lib/auth.ts` with `createAuth`, `getAuth`, `googleEnabled`; add `src/lib/session.ts`, `src/lib/auth-client.ts`, the auth route, `src/components/auth-forms.tsx` (email + password forms and Google button), `src/app/(bare)/signup/page.tsx`; update `login/page.tsx`; update `proxy.ts`; update `logoutAction`; update `.env.example` (replace `AHUN_PASSWORD`/`AHUN_SECRET` with `AHUN_AUTH_SECRET`, `AHUN_GOOGLE_CLIENT_ID`, `AHUN_GOOGLE_CLIENT_SECRET`).
- [ ] **Step 5:** `npx vitest run tests/auth.test.ts tests/env.test.ts` → PASS.
- [ ] **Step 6:** Commit `feat(auth): accounts with Better Auth (email and Google)`, push.

### Task 2: Per-user tables, feed queries and personal state

**Files:**
- Modify: `src/db/schema.ts` (`topics` drops `enabled`/`boost`; create `user_topics`, `user_sources`, `user_settings`; `story_state` and `keyword_rules` gain `user_id`; `sources.added_by`), `src/lib/settings.ts`, `src/stories/state.ts`, `src/stories/queries.ts`, `src/ingest/prune.ts` (comment only)
- Create: `drizzle/0003_*.sql` (generated)
- Test: `tests/db.ts` (add `makeUser`), `tests/queries.test.ts`, `tests/db.test.ts`, `tests/isolation.test.ts` (new)

**Interfaces:**
- `user_topics`: PK `(user_id, topic_id)`, `enabled` (default false), `boost` (default 1). `user_sources`: PK `(user_id, source_id)`, `enabled` (default true), `weight` (default 1), used as overrides (no row = enabled, weight 1). `user_settings`: PK `(user_id, key)`.
- `src/lib/settings.ts`: `getUserSetting(db, userId, key)`, `setUserSetting(db, userId, key, value)`, `getUserNumberSetting(db, userId, key, fallback)`; `USER_SETTING = { feedSize, lastVisitAt, prevVisitAt, digestEnabled, digestTime, digestTo, lastDigestDate }`; `SETTING` keeps only global keys `{ lastIngestAt, ingestQueuedAt, lastPruneDate }`.
- `src/stories/state.ts`: `patchState(db, userId, storyId, patch, now?)`, `setSaved/setRead/setDismissed/setPosted/saveNotes(db, userId, id, …, now?)`, `markManyRead(db, userId, ids, now?)`, `addKeywordRule(db, userId, action, value, now?)`, `removeKeywordRule(db, userId, id)`, `recordVisit(db, userId, now?)`.
- `src/stories/queries.ts`: `getToday(db, userId, options?)`, `getStory(db, userId, id, now?)`, `getSaved(db, userId, now?)`, `getPosted(db, userId, now?)`, `searchStories(db, userId, q, now?, limit?)`. Saved/posted lists show only the user's rows; story detail shows only the user's state.
- `tests/db.ts`: `makeUser(db, patch?): Promise<string>` inserts a user row and returns its id; `resetDb` truncates auth and per-user tables too.
- `src/ingest/prune.ts`: keep a story when **any** `story_state` row has `saved_at`, `posted_at` or notes.

- [ ] **Step 1: Write the failing tests**:
  - Port `tests/queries.test.ts`: create a user in `beforeEach`; `enable(ids)` inserts `user_topics`; pass the user id to every state and query call.
  - Update `tests/db.test.ts` `booleans are booleans` to read a `user_topics.enabled` boolean.
  - New `tests/isolation.test.ts`:
    - `personal state is isolated between users`: save/read/hide/post/notes/outline for A never change B's `getToday`, `getSaved`, `getPosted`, or `getStory`.
    - `feeds use each user's own topics, keywords and settings`: A follows world with a mute word and feed size 1; B follows technology, no rules; each sees only their feed.
    - `a user cannot remove another user's keyword rule`: A adds a rule; `removeKeywordRule(db, B, ruleId)` leaves it in place.
    - `a disabled source only affects that user`: A disables `world:bbc` in `user_sources`; A's feed drops BBC-only stories, B's feed keeps them.
- [ ] **Step 2:** `npx vitest run tests/queries.test.ts tests/db.test.ts tests/isolation.test.ts` → FAIL.
- [ ] **Step 3:** Update schema and generate `drizzle/0003_*.sql`; apply with `npm run db:migrate`.
- [ ] **Step 4:** Implement the settings, state and query changes. Feed context: topics are `topics` inner join `user_topics` for the user; keyword rules by `user_id`; `story_state` joined on story id **and** user id; `sources` left join `user_sources` for the user.
- [ ] **Step 5:** `npx vitest run tests/queries.test.ts tests/db.test.ts tests/isolation.test.ts` → PASS.
- [ ] **Step 6:** Commit `feat(db): per-user topics, sources, settings and state`, push.

### Task 3: Per-user sources, onboarding service, ingest, digest and import

**Files:**
- Modify: `src/sources/service.ts`, `src/sources/opml.ts`, `src/ingest/run.ts`, `src/digest/build.ts`, `src/digest/send.ts`, `src/worker/scheduler.ts`, `src/worker/boss.ts`, `src/db/import-v1.ts`, `scripts/import-v1.ts`, `scripts/seed-demo.ts`, `scripts/digest-preview.ts`
- Create: `src/lib/users.ts`, `src/lib/countries.ts`
- Test: `tests/misc.test.ts`, `tests/ingest.test.ts`, `tests/import-v1.test.ts`, `tests/onboarding.test.ts` (new)

**Interfaces:**
- `src/lib/users.ts`: `completeOnboarding(db, userId, { country, language, topicIds })` returns `{ ok: true; topics: number } | { ok: false; error: string }`; rejects an unknown country, a language other than `en`/`am`, and zero valid topics; updates `users.country`, `users.language`, inserts `user_topics` rows (enabled true, boost 1) and leaves existing topic choices alone. `getUser(db, userId)` returns the user row.
- `src/lib/countries.ts`: `COUNTRIES: Array<{ code: string; name: string }>` (Ethiopia first, then the 20 largest countries, English names) and `LANGUAGES = [{ code: "en", name: "English" }, { code: "am", name: "አማርኛ" }]`.
- `src/sources/service.ts`: every function takes `userId`: `addSourceFromInput(db, userId, input, topicId)` (sets `sources.added_by`, adds a `user_sources` row, turns the topic on in `user_topics`), `setSourceEnabled(db, userId, id, enabled)`, `removeSource(db, userId, id)` (built-in: `user_sources.enabled = false`; own custom source: deleted; another user's custom source: disabled for this user), `setSourceWeight(db, userId, id, weight)`, `setTopicEnabled(db, userId, id, enabled)`, `setTopicBoost(db, userId, id, boost)`. `resumeSource(db, id)` stays global.
- `src/sources/opml.ts`: `importOpml(db, userId, text, topicId, now?)` sets `added_by` and `user_sources`, turns the topic on in `user_topics`.
- `src/ingest/run.ts`: `selectSources` fetches sources where `enabled`, `paused_at IS NULL`, and a `user_topics` row with `enabled` exists for the source's topic (or `sourceIds` is given). Everything else stays global.
- `digest/build.ts`: `buildDigest(db, userId, opts)`; `digest/send.ts`: `getDigestConfig(db, userId)`, `sendDigest(db, userId, now?, override?)` — recipient, enabled, time and `lastDigestDate` are per user; `DIGEST_TO` no longer applies to every user.
- `worker/scheduler.ts`: `runDueTasks` checks any enabled `user_topics`; `TickDeps.send` is `(userId: string) => Promise<SendResult>`; for each user with a digest recipient whose local time has passed, send once per day with up to 3 attempts, tracked in that user's `user_settings` (`lastDigestDate`, `digestAttempts:<date>`, `digestAttempts:<date>:at`). `worker/boss.ts` wires `send: (userId) => sendDigest(db, userId, now)`.
- `src/db/import-v1.ts`: `importV1(sqlitePath, db, userId)` copies shared tables and the user's personal rows: v1 `topics.enabled`/`boost` → `user_topics`; `story_state`, `keyword_rules` → with `user_id`; v1 `settings` → `user_settings` (known user keys) or the global `settings` table (system keys). `scripts/import-v1.ts` takes `--user <id>` or uses the only user in the database and fails clearly when there is none or more than one.
- `runDueTasks` digest logs include the user id; `scripts/digest-preview.ts` and `scripts/seed-demo.ts` pass a user id (seed-demo creates a demo user row when missing).

- [ ] **Step 1: Write the failing tests**:
  - New `tests/onboarding.test.ts`: `completeOnboarding` saves country, language and topics; `en`/`am` accepted, `fr` rejected; unknown country rejected; empty topic list rejected; unknown topic ids are ignored and all-unknown fails; onboarding twice keeps earlier topic choices; `getToday` for the user then shows the enabled topics.
  - Port `tests/ingest.test.ts`: create a user, enable the topic through `user_topics`; `only fetches sources of enabled topics` disables the user's topic; all other cases unchanged.
  - Port `tests/misc.test.ts`: OPML (`buildOpml` global; `importOpml` with user), sources service with user, digest build per user, scheduler with per-user digest settings, prune with a user's saved story.
  - Port `tests/import-v1.test.ts`: create a user, pass its id; v1 topic choices land in `user_topics`, story state notes and keyword rules carry `user_id`, v1 settings move to the user.
- [ ] **Step 2:** `npx vitest run tests/onboarding.test.ts tests/ingest.test.ts tests/misc.test.ts tests/import-v1.test.ts` → FAIL.
- [ ] **Step 3:** Implement the services, ingest selection, digest, scheduler, import and scripts.
- [ ] **Step 4:** Same command → PASS. Also `npm test` → all pass except page/action type errors (Task 4).
- [ ] **Step 5:** Commit `feat(data): per-user sources, onboarding, digest and v1 import`, push.

### Task 4: Signed-in pages, actions, onboarding UI, docs and phase 1B gate

**Files:**
- Modify: `src/app/(app)/layout.tsx`, every page in `src/app/(app)/**`, `src/app/actions.ts`, `src/app/api/opml/route.ts`, `src/app/api/visit/route.ts`, `src/components/onboarding.tsx`, `src/components/forms.tsx`, `src/components/nav.tsx` (only if needed), `README.md`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`

- [ ] **Step 1:** Every page and route handler calls `requireUser()` and passes `user.id` to data functions; `src/app/(app)/layout.tsx` also calls `requireUser()` once (pages call it too so they can use the user).
- [ ] **Step 2:** Actions: every action starts with `const user = await requireUser()`; `startAction` calls `completeOnboarding`; `logoutAction` calls `auth.api.signOut({ headers })` then redirects to `/login`; remove `loginAction` and the old password form. Update `addKeywordAction`, `removeKeywordAction`, `feedSizeAction`, digest actions, story actions, source actions, OPML import for the user id.
- [ ] **Step 3:** Onboarding component adds country select (Ethiopia first), language choice (English / አማርኛ) and topics; `startAction` returns a notice on invalid input instead of a silent redirect (or redirects with `?pick=none` for no topics as today).
- [ ] **Step 4:** Topics page reads `user_topics`; sources page overlays `user_sources` and shows only the user's own custom sources under "Added by you"; settings page reads the user's keyword rules, feed size and digest, shows the account email and Sign out; remove the "no accounts" copy.
- [ ] **Step 5:** `npm run typecheck` → 0 errors. `npm test` → all pass.
- [ ] **Step 6:** `AHUN_TEST_PG_URL=postgres://ahun:ahun@localhost:5433/ahun npx vitest run tests/worker.pg.test.ts` → pass. `docker compose up -d --build` → all services healthy; sign up through `POST /api/auth/sign-up/email`, call `/`, complete onboarding with topics, confirm `/`, `/topics`, `/sources`, `/saved`, `/search?q=a`, `/posted`, `/settings`, `/story/1` return 200; unauthenticated request redirects to `/login`.
- [ ] **Step 7:** Update README and ARCHITECTURE (accounts, auth env vars, per-user data model, onboarding, sign-in flow). Tick ROADMAP "Accounts with Better Auth: email, Google", "Per-user data: topics, sources, story state, keywords, settings", "Onboarding for new users (pick country, language, topics)"; `npm run progress` → Phase 1 at 7 / 10.
- [ ] **Step 8:** Commit `docs: per-user accounts and onboarding`, push. (Plan status: no PR opened unless the owner asks.)
