# Ahun roadmap

Design: [docs/superpowers/specs/2026-12-14-ahun-v2-design.md](superpowers/specs/2026-12-14-ahun-v2-design.md)

Rule for every feature: **teardown → tests → build → verify → tick**. A box is ticked only when its tests pass.

Progress bars are updated with `npm run progress` (added in phase 0).

<!-- progress:start -->
| Phase | Progress | Done |
| --- | --- | --- |
| **Overall** | `████████████████████` 100% | 87 / 87 |
| 0 · Ground truth | `████████████████████` 100% | 6 / 6 |
| 1 · Platform | `████████████████████` 100% | 10 / 10 |
| 2 · Global news engine | `████████████████████` 100% | 13 / 13 |
| 3 · Reader | `████████████████████` 100% | 13 / 13 |
| 4 · AI layer | `████████████████████` 100% | 9 / 9 |
| 5 · Habit | `████████████████████` 100% | 9 / 9 |
| 6 · Creator Studio | `████████████████████` 100% | 10 / 10 |
| 7 · Growth | `████████████████████` 100% | 8 / 8 |
| 8 · Business and launch | `████████████████████` 100% | 9 / 9 |
<!-- progress:end -->

---

## Phase 0 · Ground truth

Make sure what we have actually works before we build on it.

- [x] Install dependencies, `npm test` and `npm run typecheck` pass on this machine
- [x] App runs locally (`npm run dev`) and with the demo data
- [x] `npm run verify-sources`: fix or remove every failing built-in feed
- [x] `npm run progress` script that updates the bars in this file
- [x] Baseline numbers recorded: ingest time, stories per day, grouping mistakes on a sample
- [x] Labelled test set of story pairs (same / different event), including Amharic, for phase 2

## Phase 1 · Platform

From one reader on SQLite to many users on Postgres.

- [x] Postgres 17 + pgvector in Docker Compose for development
- [x] Drizzle schema moved to Postgres, migration from v1 SQLite data
- [x] Background worker on pg-boss (fetch, cluster, digest, prune as jobs)
- [x] Accounts with Better Auth: email, Google
- [x] Per-user data: topics, sources, story state, keywords, settings
- [x] Onboarding for new users (pick country, language, topics)
- [x] Interface in English and Amharic (next-intl), language switch
- [x] `/api/v1` JSON API with auth, for the Telegram Mini App and future mobile app
- [x] Product event table (`events`) and helper to record events
- [x] All v1 tests ported and passing on Postgres

## Phase 2 · Global news engine

Everything happening in the world, within minutes.

- [x] Teardown: grouped coverage (Ground News, Google News full coverage)
- [x] Item language and country detection
- [x] Source packs per country (Ethiopia first, then 20 largest countries), with source admin tool
- [x] GDELT as an event signal and source finder
- [x] Telegram public channels as a source (terms checked)
- [x] Bluesky and Mastodon as sources
- [x] Trend signals: Google Trends per country, Wikipedia most-read, YouTube trending, Reddit rising
- [x] Tiered refresh: breaking 2 min, normal 15 min, slow 60 min, adjusted by how often each source posts
- [x] Multilingual embeddings: model chosen by benchmark on the phase 0 test set
- [x] Cross-language story grouping (words first pass + embeddings)
- [x] Rising detection: story velocity (new outlets per 10 minutes)
- [x] Ranking v2 with velocity, country and language, rules still public
- [x] Load test: 5,000 sources, ingest finishes inside its interval

## Phase 3 · Reader

- [x] Teardown: Netflix home rows, Top 10, continue watching, series recap
- [x] Teardown: TikTok full-screen cards and instant start
- [x] Morning Brief (finite, ends with "You're caught up"), default screen
- [x] Live feed (newest first, filterable)
- [x] Trending tab (trend signals matched to stories)
- [x] World map: news by country and region
- [x] Filters: topic, country, language, source type, keyword, time; saved filter sets
- [x] Swipe-through story cards for the brief
- [x] Rows: Top 10 in your country, Rising, Because you follow X, Continue
- [x] Story series: follow a developing story, "Previously on" recap
- [x] Local calendars and time (Ethiopian, Hijri, Persian, Gregorian)
- [x] Data saver mode (text only) and offline reading
- [x] "Why am I seeing this?" on every story, editable

## Phase 4 · AI layer

AI runs once per story and is shared with every user.

- [x] Teardown: Perplexity answers with sources
- [x] AI job: summary and "why it matters" per story, cited
- [x] AI job: "story so far" timeline and "who is involved"
- [x] Translation of headlines and summaries into the reader's language (Amharic first)
- [x] Ask Ahun: questions answered only from collected stories, every claim linked
- [x] "Is this true?": paste a claim or link, see which outlets reported it
- [x] Guard: no output without sources; prompt-injection tests on feed text
- [x] Cost meter and daily AI budget cap
- [x] Quality review set: 50 stories checked by hand per language

## Phase 5 · Habit

- [x] Teardown: Duolingo streaks, freeze, reminders (notification bandit paper)
- [x] Teardown: Spotify Wrapped
- [x] Daily streak for finishing the brief, with streak freeze
- [x] Daily 5-question news quiz from today's stories
- [x] Smart alerts: Web Push when a story breaks in your filters (few, high value)
- [x] Reminder timing learned per user, never guilt messages
- [x] Audio brief: 5 minutes, spoken in your language (voice chosen by test)
- [x] "Your year in news" shareable card
- [x] Notification settings page with one-tap off

## Phase 6 · Creator Studio

- [x] Teardown: TikTok Creative Center and creator trend tools
- [x] Ideas board: save any story or trend as an idea, with a note
- [x] Trend radar: velocity and "early or crowded" estimate
- [x] Scripts per platform (TikTok, Reels, Shorts, YouTube) and language, with 3 hooks
- [x] Fact sheet with sources for every script
- [x] Teleprompter mode
- [x] Posting calendar and streak (extends v1 Posted page)
- [x] "Already covered" warning
- [x] Public source credit page per story (link to put in a video description)
- [x] Creator stats: ideas, scripts, posts per week

## Phase 7 · Growth

- [x] Teardown: top Telegram Mini Apps onboarding
- [x] Telegram bot: morning brief and alerts, no sign-up needed
- [x] Telegram Mini App: Ahun inside Telegram, Telegram login
- [x] Share cards: image with headline and spread line, for Telegram and WhatsApp
- [x] Invite a friend, both get Pro days
- [x] Public story pages that search engines can index
- [x] Landing page in English and Amharic
- [x] Creator programme: onboarding kit for the first 100 Ethiopian creators

## Phase 8 · Business and launch

- [x] Free and Pro plans, usage limits for AI features
- [x] Stripe (global) payments
- [x] Chapa payments (Ethiopia, Telebirr)
- [x] Retention dashboard: D1, D7, D30, brief completion, creator activity
- [x] Production server: Docker Compose, HTTPS, backups, restore tested
- [x] Monitoring and error alerts
- [x] Security review (CSP, CSRF, rate limits, per-user data isolation)
- [x] Privacy policy and terms
- [x] Ethiopia beta launch
