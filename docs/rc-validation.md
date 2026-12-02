# Release candidate validation — phase 17.1

Adds 17 tests covering clipboard success/failure, Markdown selection and import, download lifecycle and catalog compatibility exports. Browser APIs are mocked; real downloads, clipboard permissions, offline and installation still require browser validation.

Keep two workers and existing coverage scope. Run lint, tests, coverage and build before enabling thresholds. Investigate zero coverage of re-export-only modules separately; do not exclude them merely to raise coverage.

Targets: statements 85%, branches 75%, functions 85%, lines 90%. Record measured results before setting CI gates. No version change or tag in this phase.
