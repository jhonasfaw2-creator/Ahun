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
