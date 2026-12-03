# Changelog

## 1.4.0 (unreleased)
- Add six local network and infrastructure utilities.

## 1.3.0 (unreleased)
- Add ten developer utilities with local processing.

## [Unreleased]

- v1.2.0: six local security and encoding tools; 23 tools total.

## [1.1.0] - 2026-12-02

- Eight formatters and converters, independent XML validation, text export and lazy formatter dependencies.
- Minification remains planned; formatting does not imply minification.

## [1.0.0] - 2026-12-02

- Promote the release candidate to stable, subject to final validation.
- Record 59 manual checks and stable residual risk acceptance.
- No feature or dependency changes.

## [1.0.0-rc.1] - 2026-12-02

### Added

- React and TypeScript foundation.
- Responsive three-column dashboard.
- Portuguese and English interfaces.
- Light, dark and system themes.
- Tool search and favorites.
- JSON Formatter and Validator.
- Base64 Encoder and Decoder.
- URL Encoder and Decoder.
- UUID v4 Generator.
- Password Generator.
- Color Converter with contrast and palettes.
- Timestamp Converter.
- Markdown Editor.
- QR Code Generator.
- Clipboard and file export actions.
- Installable Progressive Web App.
- Offline support for all nine tools.
- GitHub Actions CI and Pages deployment.
- Contributor documentation and visual identity.

### Architecture and performance

- Modular tool registry.
- Hash-based navigation.
- Lazy-loaded tool components.
- Suspense and error boundaries.
- Static asset precaching.
- Automatic service worker updates.

### Accessibility

- Keyboard navigation and focus management.
- Search keyboard shortcut.
- Skip-to-content link.
- Reduced-motion support.
- Responsive layouts.
- Screen reader validation.

### Testing and quality

- 153 automated tests across 21 test files.
- Statements coverage: 94.76%.
- Branch coverage: 86.47%.
- Function coverage: 93.40%.
- Line coverage: 99.08%.
- Mandatory coverage thresholds in Vitest and CI.
- Manual compatibility validation across four browsers.
- All 13 PWA checks passed.
- All 12 accessibility checks passed.

### Security and privacy

- Local processing of tool inputs.
- Web Crypto for password and UUID generation.
- Validated local preferences.
- Markdown import limited to 1 MiB.
- Raw HTML and external image rendering disabled.
- Production dependency audit enforced in CI.
- No known production vulnerabilities at the latest audit.

### Known issues

- Three moderate development dependency advisories remain
  in the Workbox glob/minimatch dependency chain.
- See docs/security.md for details and mitigation.
