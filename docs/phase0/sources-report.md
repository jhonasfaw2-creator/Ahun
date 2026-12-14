# Built-in feeds: phase 0 report

**Before: 77 / 90 working. After: 78 / 90 working.** Checked 2026-12-14 from the owner's network in Ethiopia with `npm run verify-sources` ([before](verify-before.txt), [after](verify-after.txt)).

Ahun's fetcher identifies itself honestly (`Mozilla/5.0 (compatible; Ahun/0.1; +https://github.com/ahun-news/ahun)`). We do not disguise it as a browser to get past a block: a site that refuses automated readers is respected (design section 5).

| Source(s) | Error | Class | Action |
| --- | --- | --- | --- |
| Borkena | `/feed/` redirects to the homepage, which links no feed | **dead** | Removed. Replaced by **Ethiopia Insight** (`https://www.ethiopia-insight.com/feed/`, ET, independent): works, 9 items |
| The Guardian ×6 (World, US politics, Business, Science, Sport) | HTTP 403 | **blocked here** | Kept. The Guardian still publishes these feeds; it refuses our client from this network. Recheck from the production server (phase 8); if still refused, use the Guardian Open Platform API (free key, terms allow it) in phase 2 |
| Addis Standard | HTTP 403 | **blocked here** | Kept. Feed exists (WordPress); blocks our client. Ask the outlet to allow Ahun's user agent, or recheck from the server |
| New Scientist | HTTP 406 with any `Accept` header | **blocked here** | Kept. Refuses our user agent, not our headers (checked with `Accept: */*`) |
| r/LocalLLaMA, r/MachineLearning, r/netsec, r/programming | HTTP 429 | **blocked here** (rate limit) | Kept. Reddit limits unauthenticated feed reading. Phase 2 decides: Reddit API with OAuth (terms checked) or drop Reddit |
| r/technology | HTTP 404 | **blocked here** (unclear) | Kept. Probably the same Reddit restriction; recheck with the API in phase 2 |

No source was classed **moved** or **needs header**, so `src/ingest/fetchers.ts` is unchanged.

## Found along the way

- `syncPacks` (`src/packs/sync.ts`) adds and updates catalog sources but never removes them. In an existing database, Borkena stays enabled and keeps failing. New installs are fine. Fix when sources move to Postgres in phase 1 (mark catalog sources that left the catalog as disabled).
