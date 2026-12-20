# Ahun

**አሁን** means "now" in Amharic. Ahun is a news reader you host yourself. You pick topics, it gathers stories from news sites, YouTube channels, Hacker News and Reddit, merges the duplicates, and gives you **one short list a day** that ends with "You're caught up".

It is not a social network. There are no accounts, no followers, no tracking and no feed algorithm except the one you can read in `src/stories/rank.ts`.

It also has a **creator mode** for people who post about the news: write your angle on a story, get a spoken outline with hooks, key points and a caption, and keep a posting streak.

## What you get

- **A finite daily feed.** About 15 stories, ranked by how many outlets cover them, how fresh they are and what you care about. When you reach the end, you are done.
- **One card per story.** Ten outlets covering the same event become one story. Open it to see who reported first and how it spread.
- **The spread line.** Each story shows one dot per outlet, placed where that outlet published. The yellow dot is whoever was first. The line ends at "now".
- **Any news, any topic.** Ten built-in topics (World, Politics, Business, Technology, AI, Cybersecurity, Software Dev, Science, Sports, Ethiopia and the Horn) with about 90 sources. Turn topics on and off, and choose to see more or less of each.
- **Add anything by pasting a link.** A website, a blog, a YouTube channel, a subreddit or a feed address. Ahun finds the feed. Import and export your sources as OPML.
- **Honest source labels.** Each outlet shows its country and type (news agency, public broadcaster, state-funded, independent, blog, community, video channel). Ahun never labels outlets with political leanings.
- **Yours to tune.** Hide or boost keywords, change the size of your daily list, save stories for later, hide what you do not want.
- **Morning digest.** Your top stories by email at the time you choose.
- **Search** across the last 30 days.
- **Installable and offline.** Add it to your phone's home screen. Pages you have opened stay readable without a connection.
- **Light and dark**, on a layout built for phones first.

### Creator mode

Open a story and scroll to **Your post**:

1. Write **your angle** in a sentence or two.
2. Press **Make a post**. You get three hook options, key points in speaking order, your take, a closing line, a caption with hashtags, the sources to credit, and an estimated length in seconds.
3. Copy the script or the caption. After you publish, press **I posted this**. The **Posted** page tracks your streak.

Outlines work with no AI at all: Ahun builds them from the story text and your notes. If you add your own API key (Anthropic, OpenAI or any OpenAI-compatible server such as Ollama), it writes the script instead. Your key stays on your server.

## Try it in two minutes

You need Node.js 22.9 or newer and Docker (for Postgres 17 with pgvector).

```bash
docker compose up -d postgres
npm install
npm run db:migrate
npm run dev
```

Open <http://localhost:3000>, pick some topics, and wait about a minute for the first fetch. The development database is on port 5433, so it does not clash with another local Postgres.

To look around without a network, load made-up sample stories:

```bash
npm run seed-demo
npm run dev
```

`seed-demo` writes to the database in `AHUN_DATABASE_URL`. Use a separate database name there if you want to keep the samples apart from real stories.

## Run it on your own server

### With Docker

```bash
cp .env.example .env        # set AHUN_PASSWORD, AHUN_TZ and AHUN_PUBLIC_URL at least
docker compose up -d --build
```

Open <http://localhost:3000>. Everything lives in Postgres, in the `pg-data` volume. Three services start: `postgres`, `ahun` (the web app) and `worker` (refresh, digest and prune jobs on pg-boss). The web app does not run jobs itself in this setup.

### Without Docker

You need a Postgres 17 database with the `pgvector` extension. Set `AHUN_DATABASE_URL` to its address.

```bash
npm ci
npm run db:migrate
npm run build
npm start                   # web server and background worker in one process
```

To run the worker separately from the web server, set `AHUN_EMBED_WORKER=0` for the web process and start `npm run worker` next to it. Both processes can run at the same time: pg-boss keeps a job exclusive, so a refresh never runs twice.

Put a reverse proxy with HTTPS (Caddy, nginx, Cloudflare Tunnel) in front of Ahun before you expose it to the internet, and set `AHUN_PASSWORD`. The password is the only thing between the internet and your reading list.

## Upgrading from v1

v1 kept everything in one SQLite file. To move that data into Postgres:

```bash
npm run db:migrate
npm run import-v1 -- ./data/ahun.db
```

The script copies your topics, sources, stories, saved stories, notes, keywords, settings and refresh history. It keeps your choices and refuses to run when the target database already has stories. Import into an empty database.

## Configuration

Everything is optional. Copy `.env.example` to `.env` and edit it.

| Variable | Default | What it does |
| --- | --- | --- |
| `AHUN_DATABASE_URL` | `postgres://ahun:ahun@localhost:5433/ahun` | Postgres connection string. `memory://` runs an in-process database (PGlite) for tests. |
| `AHUN_PASSWORD` | empty | Requires a password to use Ahun. Leave empty only on a trusted local machine. |
| `AHUN_SECRET` | derived from the password | Signs the login cookie. Generate with `openssl rand -hex 32`. |
| `AHUN_TZ` | `UTC` | Your time zone, for "today" and the digest. Example: `Africa/Addis_Ababa`. |
| `AHUN_INGEST_INTERVAL_MIN` | `30` | Minutes between refreshes. Minimum 5. |
| `AHUN_EMBED_WORKER` | on | Run the background job worker inside the web process. Set to `0` when `npm run worker` runs as its own process. |
| `DIGEST_TIME`, `DIGEST_TO` | `07:30`, empty | When and where to email the digest. You can also set these on the Settings page. |
| `SMTP_URL`, `SMTP_FROM` | empty | Mail server for the digest, for example `smtps://user:app-password@smtp.gmail.com:465`. |
| `AHUN_PUBLIC_URL` | `http://localhost:3000` | Used for links inside the digest email. |
| `AHUN_AI_PROVIDER` | empty | `anthropic`, `openai` or `openai-compatible`. Switches on AI outlines. |
| `AHUN_AI_API_KEY`, `AHUN_AI_MODEL`, `AHUN_AI_BASE_URL` | empty | Your key, the model name, and the server address for `openai-compatible`. `ANTHROPIC_API_KEY` and `OPENAI_API_KEY` also work. |

## Useful commands

| Command | What it does |
| --- | --- |
| `npm run verify-sources` | Fetches every built-in source once and lists which work. Run this first on a new machine. |
| `npm run ingest` | Refreshes your feeds once from the terminal. |
| `npm run worker` | Runs the background job worker on its own (tick every minute: refresh, digest, prune). |
| `npm run digest:preview` | Writes `digest-preview.html` so you can see the email. |
| `npm run seed-demo` | Loads made-up sample stories. |
| `npm run db:migrate` | Creates or upgrades the database. This also happens on start. |
| `npm run db:generate` | Generates a new migration from `src/db/schema.ts` after a schema change. |
| `npm run import-v1 -- <file>` | Copies a v1 SQLite database into an empty Postgres database. |
| `npm test` | Runs the test suite. Tests use an in-process Postgres (PGlite), so they need no Docker. |
| `AHUN_TEST_PG_URL=... npx vitest run tests/worker.pg.test.ts` | Runs the pg-boss worker tests against a real Postgres server. `npm test` skips them. |
| `npm run typecheck` | Checks the TypeScript. |

## Backups

Your whole reading history, saved stories, notes and settings live in Postgres. Back it up while Ahun is running with:

```bash
docker compose exec postgres pg_dump -U ahun ahun > ahun-backup.sql
```

To restore, load the file into an empty database:

```bash
docker compose exec -T postgres psql -U ahun ahun < ahun-backup.sql
```

Export your sources any time from **Sources** as an OPML file.

## Good to know

- **The built-in feed addresses have not been checked against the live internet.** The environment this project was built in could not reach news sites. Run `npm run verify-sources` on your own machine. Any source that fails is listed, and you can fix its address in `src/packs/catalog.ts` or switch it off on the Sources page. Sources that keep failing pause themselves after eight checks and wait for you to resume them.
- **Installs skip dependency scripts** (see `.npmrc`). The SQLite package (used only to import v1 data) ships ready-made binaries for Linux, macOS and Windows on x64 and arm64, so nothing is compiled and you need no C++ tools. On any other platform, run `npm rebuild better-sqlite3 --ignore-scripts=false`.
- **Postgres 17 with pgvector.** The app keeps everything in one database. Tests use an in-process Postgres (PGlite), so they need no Docker. See `docs/ARCHITECTURE.md`.
- **Stories are cleaned up after 30 days**, except saved stories, posted stories and stories with notes.
- **`npm audit` reports a few moderate issues** in `@esbuild-kit/*`, a development-only dependency of `drizzle-kit`. They are not part of the running app. They go away when `drizzle-kit` updates.
- **Ahun links to the original articles.** It shows headlines and short summaries from each feed, never full articles.
- **It is a single-user app.** One password, one reader.

## Project layout

```
src/app/        Pages, server actions, API routes
src/components/ Interface pieces (spread line, story row, forms, navigation)
src/db/         Schema, database client and the v1 importer
src/ingest/     Fetching, parsing, source discovery, the safe fetcher
src/stories/    Clustering, ranking, queries, personal story state
src/sources/    Adding sources, OPML
src/creator/    Post outlines and the optional AI call
src/digest/     Morning email
src/worker/     Background jobs on pg-boss
src/packs/      Built-in topics and sources
scripts/        Command-line tools
tests/          Vitest suite
docs/           Architecture and decisions
```

To add or change a built-in topic or source, edit `src/packs/catalog.ts`. The database syncs to it on the next start without touching your choices.

## License

MIT. See `LICENSE`.
