# Contributing

Contributions in English or Portuguese are welcome. Discuss significant changes in an issue first. Until v1.0.0, prioritize fixes, tests, accessibility and documentation over new tools.

## Workflow

1. Fork and clone the repository; create a branch from main.
2. Use Node.js 24 and pnpm 9.7.0; run `pnpm install --frozen-lockfile`.
3. Keep processing local, preserve both languages and avoid unnecessary dependencies.
4. Add regression tests and update relevant documentation.
5. Run `pnpm lint`, `pnpm test`, `pnpm test:coverage` and `pnpm build`.
6. Review the diff and open a pull request with results and limitations.

Use descriptive commits (for example `fix: handle invalid input`). Do not commit dist, coverage, node_modules, credentials or private data. For new tools after v1.0.0, update the registry, icon mapping, route dispatcher, tests and documentation together. Report security issues privately as described in SECURITY.md.
