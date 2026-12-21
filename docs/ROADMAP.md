# Ahun roadmap

Design: [docs/superpowers/specs/2026-12-14-ahun-v2-design.md](superpowers/specs/2026-12-14-ahun-v2-design.md)

Rule for every feature: **teardown → tests → build → verify → tick**. A box is ticked only when its tests pass.

Progress bars are updated with `npm run progress` (added in phase 0).

<!-- progress:start -->
| Phase | Progress | Done |
| --- | --- | --- |
| **Overall** | `████░░░░░░░░░░░░░░░░` 21% | 18 / 87 |
| 0 · Ground truth | `████████████████████` 100% | 6 / 6 |
| 1 · Platform | `████████████████████` 100% | 10 / 10 |
| 2 · Global news engine | `███░░░░░░░░░░░░░░░░░` 15% | 2 / 13 |
| 3 · Reader | `░░░░░░░░░░░░░░░░░░░░` 0% | 0 / 13 |
| 4 · AI layer | `░░░░░░░░░░░░░░░░░░░░` 0% | 0 / 9 |
| 5 · Habit | `░░░░░░░░░░░░░░░░░░░░` 0% | 0 / 9 |
| 6 · Creator Studio | `░░░░░░░░░░░░░░░░░░░░` 0% | 0 / 10 |
| 7 · Growth | `░░░░░░░░░░░░░░░░░░░░` 0% | 0 / 8 |
| 8 · Business and launch | `░░░░░░░░░░░░░░░░░░░░` 0% | 0 / 9 |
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

- [ ] Teardown: grouped coverage (Ground News, Google News full coverage)
- [ ] Item language and country detection
- [ ] Source packs per country (Ethiopia first, then 20 largest countries), with source admin tool
- [ ] GDELT as an event signal and source finder
- [ ] Telegram public channels as a source (terms checked)
- [ ] Bluesky and Mastodon as sources
- [ ] Trend signals: Google Trends per country, Wikipedia most-read, YouTube trending, Reddit rising
- [ ] Tiered refresh: breaking 2 min, normal 15 min, slow 60 min, adjusted by how often each source posts
- [x] Multilingual embeddings: model chosen by benchmark on the phase 0 test set
- [x] Cross-language story grouping (words first pass + embeddings)
- [ ] Rising detection: story velocity (new outlets per 10 minutes)
- [ ] Ranking v2 with velocity, country and language, rules still public
- [ ] Load test: 5,000 sources, ingest finishes inside its interval

## Phase 3 · Reader

- [ ] Teardown: Netflix home rows, Top 10, continue watching, series recap
- [ ] Teardown: TikTok full-screen cards and instant start
- [ ] Morning Brief (finite, ends with "You're caught up"), default screen
- [ ] Live feed (newest first, filterable)
- [ ] Trending tab (trend signals matched to stories)
- [ ] World map: news by country and region
- [ ] Filters: topic, country, language, source type, keyword, time; saved filter sets
- [ ] Swipe-through story cards for the brief
- [ ] Rows: Top 10 in your country, Rising, Because you follow X, Continue
- [ ] Story series: follow a developing story, "Previously on" recap
- [ ] Local calendars and time (Ethiopian, Hijri, Persian, Gregorian)
- [ ] Data saver mode (text only) and offline reading
- [ ] "Why am I seeing this?" on every story, editable

## Phase 4 · AI layer

AI runs once per story and is shared with every user.

- [ ] Teardown: Perplexity answers with sources
- [ ] AI job: summary and "why it matters" per story, cited
- [ ] AI job: "story so far" timeline and "who is involved"
- [ ] Translation of headlines and summaries into the reader's language (Amharic first)
- [ ] Ask Ahun: questions answered only from collected stories, every claim linked
- [ ] "Is this true?": paste a claim or link, see which outlets reported it
- [ ] Guard: no output without sources; prompt-injection tests on feed text
- [ ] Cost meter and daily AI budget cap
- [ ] Quality review set: 50 stories checked by hand per language

## Phase 5 · Habit

- [ ] Teardown: Duolingo streaks, freeze, reminders (notification bandit paper)
- [ ] Teardown: Spotify Wrapped
- [ ] Daily streak for finishing the brief, with streak freeze
- [ ] Daily 5-question news quiz from today's stories
- [ ] Smart alerts: Web Push when a story breaks in your filters (few, high value)
- [ ] Reminder timing learned per user, never guilt messages
- [ ] Audio brief: 5 minutes, spoken in your language (voice chosen by test)
- [ ] "Your year in news" shareable card
- [ ] Notification settings page with one-tap off

## Phase 6 · Creator Studio

- [ ] Teardown: TikTok Creative Center and creator trend tools
- [ ] Ideas board: save any story or trend as an idea, with a note
- [ ] Trend radar: velocity and "early or crowded" estimate
- [ ] Scripts per platform (TikTok, Reels, Shorts, YouTube) and language, with 3 hooks
- [ ] Fact sheet with sources for every script
- [ ] Teleprompter mode
- [ ] Posting calendar and streak (extends v1 Posted page)
- [ ] "Already covered" warning
- [ ] Public source credit page per story (link to put in a video description)
- [ ] Creator stats: ideas, scripts, posts per week

## Phase 7 · Growth

- [ ] Teardown: top Telegram Mini Apps onboarding
- [ ] Telegram bot: morning brief and alerts, no sign-up needed
- [ ] Telegram Mini App: Ahun inside Telegram, Telegram login
- [ ] Share cards: image with headline and spread line, for Telegram and WhatsApp
- [ ] Invite a friend, both get Pro days
- [ ] Public story pages that search engines can index
- [ ] Landing page in English and Amharic
- [ ] Creator programme: onboarding kit for the first 100 Ethiopian creators

## Phase 8 · Business and launch

- [ ] Free and Pro plans, usage limits for AI features
- [ ] Stripe (global) payments
- [ ] Chapa payments (Ethiopia, Telebirr)
- [ ] Retention dashboard: D1, D7, D30, brief completion, creator activity
- [ ] Production server: Docker Compose, HTTPS, backups, restore tested
- [ ] Monitoring and error alerts
- [ ] Security review (CSP, CSRF, rate limits, per-user data isolation)
- [ ] Privacy policy and terms
- [ ] Ethiopia beta launch
