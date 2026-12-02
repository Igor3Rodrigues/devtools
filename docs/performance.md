# Performance — Stage 12

ToolView uses React.lazy and Suspense. Seven feature modules serve nine tools; encoder and generator pairs share modules. The dashboard no longer eagerly imports feature JavaScript. A keyed error boundary isolates rendering and chunk-loading failures; reload is offered as recovery. Existing PWA glob patterns precache generated chunks, so installation may still download all tools. Offline use requires successful service worker installation.

Unit tests run in Node 24 (Web Crypto, TextEncoder, atob and btoa available). Future DOM tests should use `// @vitest-environment jsdom` at the top of the file. Existing jest-dom setup is retained.

Baseline (stage 10): initial JS 440.34 kB / 137.85 kB gzip. Stage 11 test duration 19.90 s. Measure the new entry and all chunks with pnpm build, and test duration with pnpm test. No performance improvement is claimed until measured. Validate all routes and offline navigation in production preview.
