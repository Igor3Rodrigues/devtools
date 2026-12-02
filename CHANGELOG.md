# Changelog

## [Unreleased]

### Added
- React/TypeScript foundation, responsive dashboard, bilingual interface, themes, search and favorites.
- Nine tools: JSON formatter/validator, Base64 and URL component encoders/decoders, UUID v4 and password generators, color converter with contrast and palettes, timestamp converter, Markdown editor and QR generator.
- Clipboard actions, UUID TXT export, Markdown import/export, QR PNG/SVG export.
- PWA manifest, icons, service worker, static asset precache and automatic updates.
- GitHub Actions CI and Pages deployment, Dependabot and production dependency audit gate.
- Unit, component, integration, accessibility and security tests (136 tests at stage 15).
- Contributor documentation, issue forms, pull request template and brand assets.

### Changed
- Three-column responsive dashboard, modular registry and hash navigation.
- Lazy-loaded tools with Suspense and error boundaries; Node environment for pure unit tests.
- Keyboard navigation, skip link, focus management, live search count and reduced-motion support.
- Validated stored preferences, deduplicated favorites, limited Markdown imports to 1 MiB.
- Updated Vite and selected patch dependencies; limited Vitest to two concurrent workers.

### Security and privacy
- Local tool processing; preferences only are persisted by the application.
- Web Crypto for password and UUID generation; raw HTML, external images and clickable links suppressed in Markdown preview.
- Stage 15 audit: no known production dependency advisories; three moderate development advisories remain in the Workbox glob/minimatch chain. See docs/security.md.

### Pending release validation
- Manual offline, installation, browser and accessibility checks.
- Review remaining dependency advisories and coverage targets.
- Release candidate and stable release; no version tag is implied by this entry.
