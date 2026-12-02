# Testing

- `pnpm test`: all tests (52 existing + 70 new expected).
- `pnpm test:unit`: existing Node tests.
- `pnpm test:ui`: jsdom component and integration tests.
- `pnpm test:coverage`: V8 coverage.

UI files opt into jsdom individually. QR rendering is mocked at the library boundary; real scanning, downloads, offline behavior and browser accessibility require manual or browser-level validation. No production changes or new dependencies.
