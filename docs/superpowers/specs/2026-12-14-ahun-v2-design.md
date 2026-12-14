# Ahun v2: design

Status: draft for approval · 2026-12-14

## 1. Intent

**Ahun (አሁን) means "now".** Ahun shows what is happening in the world right now, in every field (politics, business, sport, entertainment, science, technology, local news) and in every country.

It is built for two kinds of people:

- **Readers** who want a calm morning habit: wake up, read what matters, finish, feel informed.
- **Creators** (TikTok, Reels, Shorts, YouTube) who need ideas: see what is breaking or rising, save it as an idea, turn it into a script with sources.

Why it should exist: today, news comes either from social media (fast but noisy, false and built to keep you scrolling) or from news apps that are endless, opaque and centred on the US and Europe. Nobody combines **all the news, grouped by event, plus what is trending, plus a path from story to post**, in a product that respects the reader's time and covers Africa, Asia and Latin America as well as New York.

Launch market: Ethiopia first (Amharic and English, Ethiopian creators), then country by country. The product itself is global from day one: Ethiopia is one country filter among all others.

## 2. Goals

1. Show every significant event in the world, grouped into one story per event, within minutes of it breaking.
2. A finite morning brief that people return to daily (the habit).
3. A live view and filters for anyone who wants more (by topic, country, language, source type, keyword, time).
4. Read and listen to world news in your own language.
5. Turn any story into a post idea and a script in a few taps.
6. Reach thousands of active users, starting in Ethiopia.

## 3. Non-goals

- Ahun does not host user posts, comments, likes, followers or public profiles. Only news outlets and public trend signals feed it.
- Ahun does not show full articles. It shows headlines, short summaries and AI explainers, and links to the original.
- No native iOS or Android app before the web app (PWA) and Telegram Mini App prove demand.

## 4. Anti-goals (failure even if it works)

- **Becoming social media.** If people argue in Ahun, it has failed.
- **Ranking by outrage or engagement.** Ranking rules stay public and readable.
- **Dark patterns:** an endless feed as the default, fake urgency, guilt notifications, a hidden "unsubscribe".
- **Labelling outlets by political side.** Ahun labels country and type only.
- **AI that invents news.** Every AI sentence must be traceable to collected sources; no source, no claim.
- **Copying another product's look, name or assets.** We study how features work; we build our own.

## 5. Constraints

- One builder plus AI help, so each phase must ship something usable on its own.
- Low hosting budget at start: one server, no paid infrastructure we can avoid.
- AI cost must scale with **amount of news, not number of users**: generate per story once, share with everyone.
- Users on slow, expensive or interrupted internet (data saver, offline reading).
- X (Twitter), TikTok and Facebook do not give free data access. They are out unless that changes.
- Every external source must allow automated reading (terms of use checked per source in the phase that adds it).

## 6. How we build: teardown first, never vibe coding

Every feature that borrows from another product starts with a **teardown** in `docs/teardowns/`, before any code:

1. **Reference:** which product does this well (Duolingo, TikTok, Netflix, Spotify, Ground News, ...).
2. **Observed behaviour:** use the product, record the flow step by step.
3. **Published evidence:** engineering blogs, papers, talks (examples: Duolingo's notification bandit paper, KDD 2020; Netflix's artwork personalisation blog, 2017; ByteDance's Monolith recommender paper, 2022).
4. **The mechanism:** why it works, in one paragraph.
5. **Take / reject:** what Ahun borrows, what it refuses (checked against the anti-goals).
6. **Ahun spec and success metric:** what we build and how we will know it works.

Then: tests first, build, verify, tick the box in `docs/ROADMAP.md`.

## 7. Approaches considered

| | Approach | Trade-off | Decision |
|---|---|---|---|
| Who runs it | **A.** Each person self-hosts (v1 model) | Free to run, private; creators will never install a server | Rejected |
| | **B.** One hosted app everyone signs up for | Needs accounts, Postgres, a paid server; fetch once, serve everyone | **Chosen by the owner** |
| Story grouping | Keep headline-word matching | Free, explainable; cannot match an Amharic headline to an English one | Kept as a fast first pass |
| | Multilingual embeddings (vectors) | Groups across languages; costs compute | **Added** as the main matcher |
| Background jobs | Redis + BullMQ | Proven; one more service to run | Rejected for now |
| | Postgres-backed queue (pg-boss) | No extra service; plenty for our scale | **Chosen** |

## 8. Architecture (target)

```
            ┌──────────── Workers (separate process, pg-boss jobs) ────────────┐
 sources ─► │ fetch ─► normalise ─► embed ─► cluster ─► rank ─► AI enrich     │
 RSS, GDELT,│ (tiered: breaking 2 min · normal 15 min · slow 60 min)          │
 YouTube,   │ trends: Google Trends, Wikipedia, YouTube, Reddit, Bluesky      │
 Telegram...│ AI per story: summary, why it matters, translations, audio      │
            └───────────────────────────────┬────────────────────────────────┘
                                            ▼
                         Postgres + pgvector (shared news + per-user state)
                                            ▼
                   Next.js app (pages + server actions + /api/v1 JSON API)
                     ▲                 ▲                    ▲
                   Web/PWA       Telegram Mini App      Telegram bot, Web Push, email
```

The v1 pipeline (fetch, normalise, cluster, rank, safe fetcher) is kept and extended, not rewritten.

### Stack decisions (my calls, reasons included)

| Layer | Choice | Why |
|---|---|---|
| App | Next.js 16, React 19, TypeScript (kept) | Already built, works well |
| Database | **Postgres 17 + pgvector** (replaces SQLite) | Many users, vector search for grouping and Ask Ahun; Drizzle supports it |
| Jobs | **pg-boss** | Queue inside Postgres, no Redis |
| Auth | **Better Auth** | Email, Google, phone; Telegram login added as a plugin |
| i18n | **next-intl** | Interface in English and Amharic first, more later |
| AI text | Provider layer (kept from v1); Claude Haiku 5.5 for bulk work (summaries, translation), Sonnet 5.5 for scripts and Ask Ahun | Cheap where volume is high, strong where quality shows |
| Embeddings | Chosen by benchmark in phase 2 (candidates: bge-m3 self-hosted, a hosted multilingual model) | Must handle Amharic; we measure, not guess |
| Speech | Chosen by test in phase 5 (candidates with Amharic voices: Azure, Google) | Amharic voice quality decides |
| Push | Web Push (VAPID) + Telegram bot | Telegram is where Ethiopian users already are |
| Payments | Stripe (global) + Chapa (Ethiopia, includes Telebirr) | Local payment is a must in Ethiopia |
| Analytics | Our own event table, no third-party trackers | We need retention numbers; users must not be tracked across the web |
| Hosting | One VPS, Docker Compose: web, worker, postgres | Around $20–40 per month at start |

### Data model changes (summary)

- `users`, `sessions`, `accounts` (Better Auth).
- Per-user tables replace the single-user ones: `user_topics`, `user_sources`, `story_state` (+ `user_id`), `keyword_rules` (+ `user_id`), `saved_filters`, `ideas`, `streaks`, `quiz_answers`, `alerts`, `follows` (story series).
- Shared news tables gain: `items.language`, `items.country`, `items.embedding`, `stories.velocity`, `stories.countries[]`, `story_ai` (summary, why it matters, timeline, translations by language), `trends` (signal, source, country, score, time).
- `events` table for product analytics (user id, name, properties, time).

## 9. Features, by phase

Each phase ends with passing tests and a usable app. Progress is tracked in `docs/ROADMAP.md`.

| Phase | Name | What users get |
|---|---|---|
| 0 | Ground truth | v1 runs on this machine, tests pass, live feeds verified, progress tracker |
| 1 | Platform | Postgres, background worker, accounts, English and Amharic interface, JSON API |
| 2 | Global news engine | Thousands of sources across countries, GDELT, Telegram channels, trends, cross-language grouping, "rising" detection, refresh in minutes |
| 3 | Reader | Morning Brief, Live, Trending, World map, filters and saved filters, swipe cards, Top 10 per country, story series, local calendars (Ethiopian and others), data saver |
| 4 | AI layer | Summaries, why it matters, story so far, translation to your language, Ask Ahun, "Is this true?" checker |
| 5 | Habit | Streak with freeze, daily 5-question quiz, smart alerts, audio brief, "Your year in news" |
| 6 | Creator Studio | Ideas board, trend radar, scripts per platform and language, teleprompter, posting calendar, already-covered warning, source credit pages |
| 7 | Growth | Telegram bot and Mini App, share cards, referrals, public story pages for search engines, landing page |
| 8 | Business and launch | Free and Pro plans, Stripe and Chapa, usage limits, source admin, retention dashboard, monitoring, backups, Ethiopia creator beta |

### Reference teardowns planned

| Feature | Study |
|---|---|
| Streak, freeze, quiz, reminders | Duolingo |
| Swipe cards, taste learning, instant start | TikTok (Monolith paper) |
| Rows, Top 10 per country, continue, series recap | Netflix |
| Year in news | Spotify Wrapped |
| Grouped coverage of one event | Ground News, Google News full coverage |
| Ask with sources | Perplexity |
| Telegram Mini App onboarding | Popular Telegram Mini Apps |

## 9a. Interface direction (owner, 2026-12-14)

- **Minimal, two colours, easy to use.** Minimal is how Ahun wins.
- Two colours: one ink/paper pair (light and dark) and **one** accent, the v1 sun yellow. The v1 link blue is removed; links use ink and an underline. *(Builder's reading of "two colours".)*
- No AI-design clichés: no gradients, glassmorphism, emoji icons, floating blobs, generic card grids. Every UI task runs through the installed design skills (`no-ai-design-slop`, `ui-ux-pro-max`, `frontend-design`, `animation-systems`, `audit-ai-design-slop`) and a check for other relevant skills.
- Platform before polish: UI work happens inside each phase, only for the screens that phase needs.

## 9b. Habit engineering (owner, 2026-12-14)

The owner wants Ahun engineered around psychology so people come back daily. We design for this deliberately, with published models, and measure it:

- **Hook model** (trigger → action → variable reward → investment): the morning brief is the trigger, one tap opens it, new stories and rising events are the variable reward, saved ideas, follows and streaks are the investment.
- **Fogg behaviour model** (motivation × ability × prompt): make the daily action tiny (5 minutes), prompt at the moment the user usually opens the app.
- **Loss aversion and progress:** streaks with a freeze, the day line filling up, "You're caught up" as a completion reward.
- **Personalisation that learns** from what users open and finish.

Line we hold (section 4): no fake urgency, no guilt messages, no endless feed as the default, no hidden off switch. Reasons: trust is the product for a news app; dark patterns raise short-term numbers and kill day-30 retention; app stores and laws (EU Digital Services Act) penalise them. Every habit feature is A/B measured against day-30 retention, not session length.

## 10. Success metrics

- Day-1, day-7, day-30 retention (users who come back).
- Brief completion rate (users who reach "You're caught up").
- Time from first report anywhere to the story appearing in Ahun.
- Creators: ideas saved, scripts made, "I posted this" per week.
- Launch target: 1,000 weekly active users in Ethiopia, then thousands.

## 11. Left to the builder

- Exact embedding model and similarity thresholds (by benchmark on a labelled set of story pairs, including Amharic).
- Polling tiers per source (by measured update frequency).
- Which per-country source packs ship first after Ethiopia.
- Visual design of new screens (follows v1 tokens in `src/app/globals.css`).

## 12. Open questions for the owner

1. Monthly budget for hosting and AI at launch.
2. Free vs Pro: which features are paid.
3. Domain name (is one secured).

## 13. Decided by the owner

- The product name is **Ahun** (አሁን), final. (2026-12-14)
- One hosted app for everyone (approach B). (2026-12-14)
- Global product; Ethiopia is the launch market and one country filter among all. (2026-12-14)
