# Phase 1C · Events, Amharic interface and JSON API Implementation Plan

**Goal:** Close phase 1 (Platform) with the three remaining roadmap items: the product `events` table and helper, the English/Amharic interface with a language switch (next-intl), and the authenticated `/api/v1` JSON API.

**Architecture:** One change per commit. `events` is a normal Postgres table written by a single helper (`src/events/record.ts`) from the domain services and server actions that already own the user action. Localisation uses next-intl without locale-prefixed routes: the locale comes from a cookie (`ahun_locale`), falls back to the signed-in user's `language` column, and is switched by a server action that updates both. `/api/v1` is thin Next.js route handlers over the existing query layer, authenticated with the Better Auth session cookie; API-only logic (status mapping, JSON shape) lives in `src/api/` so it can be tested against PGlite.

**Spec:** `docs/superpowers/specs/2026-12-14-ahun-v2-design.md` (sections 8–9) and `docs/ROADMAP.md` phase 1.

**Scope of this plan (1C):**

| Roadmap item | Task |
| --- | --- |
| Product event table (`events`) and helper to record events | 1 |
| Interface in English and Amharic (next-intl), language switch | 2 |
| `/api/v1` JSON API with auth, for the Telegram Mini App and future mobile app | 3 |

## Global Constraints

- Application tables keep `bigint({ mode: "number" })` UTC milliseconds; Better Auth tables keep `timestamp` with `mode: "date"`.
- Analytics must never break the user action: event inserts run next to the action in the same request and only record user id, event name, small JSON properties and time. Never record story text or secrets.
- Personal data functions take `userId` as an explicit argument. Events and API handlers never accept a user id from input.
- `/api/v1` handlers validate the session in the database (`getAuth().api.getSession`), return `401 {"error":{"code":"unauthorized"}}` without one, and never redirect.
- Localisation: supported locales are `en` and `am`; unknown values fall back to `en`. Server Components use `getTranslations`, Client Components use `useTranslations`. No user-visible English is added to components directly.
- Tests run on PGlite. `npm run typecheck` and `npm test` must pass before each tick.
- Commits: one concern each, authored as the user, no AI attribution footer. Push to `origin main` after each task.
- A ROADMAP box is ticked only when its tests pass; run `npm run progress` and update the README progress block after ticking.

---

### Task 1: Product event table and helper

**Files:**
- Modify: `src/db/schema.ts`, `tests/db.ts`
- Create: `src/events/record.ts`, `drizzle/0004_*.sql` (generated)
- Modify: `src/lib/users.ts`, `src/stories/state.ts` (or `src/app/api/visit/route.ts`), `src/app/actions.ts`
- Create: `tests/events.test.ts`

**Interfaces:**
- `events` table: `id` identity, `user_id` text references `users.id` on delete cascade, `name` text, `properties` jsonb default `{}`, `created_at` bigint ms. Indexes on `(user_id, created_at)` and `(name, created_at)`.
- `src/events/record.ts`: `recordEvent(db, userId, name, properties = {}, now = Date.now()): Promise<void>`; rejects an empty name; `EVENT` is the typed list of event names recorded in phase 1:
  `onboarding_completed`, `app_opened`, `story_read`, `story_saved`, `story_hidden`, `story_posted`, `outline_created`, `source_added`, `opml_imported`.
- Wiring: `completeOnboarding` records `onboarding_completed` with `{ country, language, topics }`; `recordVisit` records `app_opened` only when a new session starts (first visit or after the session gap); actions record `story_read` (`on: true`), `story_saved`, `story_hidden`, `story_posted`, `outline_created`, `source_added`, `opml_imported`.
- `tests/db.ts` truncates `events` in `resetDb`.

**Steps:**
- [x] Write `tests/events.test.ts`: records an event with properties and time; defaults properties to `{}`; rejects an empty name; events are isolated per user and deleted with the user; completing onboarding and recording a new visit write their events.
- [x] Add the schema and generate `drizzle/0004_*.sql`; apply with `npm run db:migrate`.
- [x] Implement `src/events/record.ts`, wire the services and actions.
- [x] `npm run typecheck` and `npm test` pass. Tick ROADMAP, run `npm run progress`, update README bars, update ARCHITECTURE data model. Commit `feat(events): product event table and record helper`, push.

### Task 2: English and Amharic interface with next-intl

**Files:**
- Modify: `package.json`, `next.config.ts`, `src/app/layout.tsx`, pages under `src/app/**`, components under `src/components/**`, `src/app/actions.ts`, `src/db/schema.ts` unchanged
- Create: `messages/en.json`, `messages/am.json`, `src/i18n/config.ts`, `src/i18n/request.ts`, `src/components/language-picker.tsx`
- Create: `tests/i18n.test.ts`

**Interfaces:**
- `src/i18n/config.ts`: `LOCALES = ["en", "am"]`, `DEFAULT_LOCALE = "en"`, `isLocale(value)`, `LOCALE_COOKIE = "ahun_locale"`.
- `src/i18n/request.ts`: next-intl `getRequestConfig` resolves the locale from the cookie, then the signed-in user's `language` (database session), then English; loads `messages/<locale>.json`.
- `next.config.ts` wrapped with `createNextIntlPlugin()`.
- Root layout wraps children in `NextIntlClientProvider`.
- Server action `setLanguageAction(locale)`: validates the locale, updates `users.language`, sets the `ahun_locale` cookie (one year, same-site lax), revalidates the layout. Onboarding sets the cookie to the chosen language too.
- Language switch appears in Settings (English / አማርኛ), and the onboarding language select uses the same list.
- Country names and source type labels are translated through message keys; story/feed content stays in the language of the outlet.
- `tests/i18n.test.ts`: locale guard, message catalogs have identical key sets and no empty values, Amharic catalog is actually translated (not equal to English), language update helper persists only supported locales.

**Steps:**
- [x] Install `next-intl@4` and wire plugin/request config/provider.
- [x] Create `messages/en.json` and `messages/am.json` with all interface strings; replace hardcoded strings in pages/components/actions; translate country names and source labels.
- [x] Add the Settings language switch and persist language on change.
- [x] `npm run typecheck`, `npm test` and a production build pass. Tick ROADMAP, run `npm run progress`, update README/ARCHITECTURE. Commit `feat(i18n): English and Amharic interface with language switch`, push.

### Task 3: Authenticated `/api/v1` JSON API

**Files:**
- Create: `src/api/http.ts`, `src/api/v1.ts`
- Create route handlers under `src/app/api/v1/`: `me/route.ts`, `today/route.ts`, `stories/[id]/route.ts`, `saved/route.ts`, `posted/route.ts`, `search/route.ts`, `topics/route.ts`, `sources/route.ts`
- Create: `tests/api-v1.test.ts`

**Interfaces:**
- `src/api/http.ts`: `apiUser(): Promise<SessionUser | null>` (database session check, no redirect), `json(data, init?)`, `apiError(status, code, message)`; error body is `{ "error": { "code", "message" } }`.
- `src/api/v1.ts`: serializers and handlers over the query layer (`getToday`, `getStory`, `getSaved`, `getPosted`, `searchStories`) plus topic/source listings, all taking `userId` explicitly:
  - `GET /api/v1/me` → `{ id, email, name, country, language }`
  - `GET /api/v1/today?view=today|read&topic=&more=` → `TodayView` cards + counts
  - `GET /api/v1/stories/:id` → story detail; `404` when missing
  - `GET /api/v1/saved`, `/posted`, `/search?q=`, `/topics`, `/sources`
- All handlers: `export const dynamic = "force-dynamic"`, require a session (401 without), validate query params, return `Cache-Control: no-store`.
- `tests/api-v1.test.ts`: each function returns only the requesting user's data; story detail 404; search validation; topics/sources shape; auth helper returns null without a session.

**Steps:**
- [ ] Write API service functions and tests against PGlite.
- [ ] Add thin route handlers.
- [ ] `npm run typecheck`, `npm test`, and a local `next build` pass. Tick ROADMAP, run `npm run progress`, update README (API section, progress) and ARCHITECTURE. Commit `feat(api): authenticated /api/v1 JSON API`, push.

---

## Phase 1 gate

- [ ] `npm run typecheck` → 0 errors; `npm test` → all pass; `npm run build` succeeds.
- [ ] `AHUN_TEST_PG_URL=postgres://ahun:ahun@localhost:5433/ahun npx vitest run tests/worker.pg.test.ts` passes when Docker Postgres is up.
- [ ] ROADMAP phase 1 shows 10 / 10, overall 16 / 87 (18%); README block matches.
