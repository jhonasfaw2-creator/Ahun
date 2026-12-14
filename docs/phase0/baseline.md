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
