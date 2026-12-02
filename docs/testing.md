# Testing

Node.js 24, pnpm 9.7.0. Install with `pnpm install --frozen-lockfile`.

| Command | Purpose |
|---|---|
| `pnpm lint` | ESLint |
| `pnpm test` | Full suite |
| `pnpm test:unit` | Exclude TSX test files |
| `pnpm test:ui` | Component and integration suites |
| `pnpm test:coverage` | V8 coverage |
| `pnpm build` | TypeScript and production build |

Pure unit tests use Node; UI and selected security tests opt into jsdom. Two concurrent workers are configured to reduce observed lazy-import timeouts while preserving isolation.

Stage 15 local baseline: 18 files, 136 passing tests; statements 82.91%, branches 69.84%, functions 80.76%, lines 90.41%. Coverage includes application TS/TSX and excludes bootstrap, generated UI and declarations. Targets are 85/75/85/90 respectively; only the lines target is met. No enforced coverage thresholds yet.

QR generation is mocked in component tests. Real scanning, downloads, offline use, installation, browser compatibility and accessibility require manual/browser validation. See accessibility.md and pwa-validation.md. Do not commit coverage reports.

## Release candidate quality gates

| Metric | Minimum | Validated |
| --- | ---: | ---: |
| Statements | 85% | 94.76% |
| Branches | 75% | 86.47% |
| Functions | 85% | 93.40% |
| Lines | 90% | 99.08% |

Validated suite: 153 tests across 21 test files.

Coverage thresholds are enforced by Vitest.
GitHub Actions runs pnpm test:coverage.

Manual validation reported by maintainer: 4 browser, 13 initial PWA, 12 accessibility, 19 regression and 11 cache checks passed (59 total). Cross-version update remains pending.
