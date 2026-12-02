# Changelog

## Unreleased

- Foundation: Tailwind, aliases, theme prototype, tests and CI.

## [Unreleased] - Dashboard

### Added
- Responsive developer dashboard.
- Tool catalog and category filters.
- Global search with Ctrl+K shortcut.
- Persistent favorites.
- Portuguese and English interface.
- Light, dark and system themes.
- Dashboard documentation.


## [Unreleased] - DevTools Core and JSON Formatter

### Added
- Central tool catalog.
- Individual tool navigation.
- JSON formatting and minification.
- JSON syntax validation.
- Configurable indentation.
- Clipboard support.
- JSON formatter unit tests.
- JSON formatter documentation.

### Privacy
- JSON processing runs locally in the browser.
- JSON input is not persisted.


## [Unreleased] - DevTools Core and JSON Formatter

### Added
- Central tool catalog.
- Individual tool navigation.
- JSON formatting and minification.
- JSON syntax validation.
- Configurable indentation.
- Clipboard support.
- JSON formatter unit tests.
- JSON formatter documentation.

### Privacy
- JSON processing runs locally in the browser.
- JSON input is not persisted.


## [Unreleased] - Encoders and Decoders

### Added
- Base64 Encoder and Decoder.
- URL component Encoder and Decoder.
- UTF-8 and Unicode support.
- Input validation and error handling.
- Clipboard support.
- Reuse output as input.
- Portuguese and English interface.
- Ten new automated tests.
- Encoders documentation.

### Privacy
- All transformations run locally.
- Input and output are not persisted.


## [Unreleased] - UUID and Password Generators

### Added
- UUID v4 Generator.
- Batch generation of up to 100 UUIDs.
- Individual and batch clipboard support.
- UUID export to TXT.
- Cryptographically secure Password Generator.
- Configurable password length from 8 to 128.
- Custom character groups.
- Ambiguous character exclusion.
- Portuguese and English interface.
- Ten new automated tests.
- Generators documentation.

### Security
- Uses the browser Web Crypto API.
- Unbiased random character selection.
- Generated passwords are not persisted.
- No external API requests.


## [Unreleased] - Color Converter

### Added
- Interactive Color Picker.
- HEX, RGB and HSL conversion.
- Complementary, analogous and triadic palettes.
- WCAG contrast ratio calculator.
- AA and AAA normal text indicators.
- CSS clipboard support.
- Portuguese and English interface.
- Twelve new automated tests.
- Color Converter documentation.

### Privacy
- All color calculations run locally.
- No external API requests.


## [Unreleased] - Progressive Web App

### Added
- Progressive Web App support.
- Web App Manifest.
- Workbox service worker.
- Offline support for existing tools.
- Installable application icons.
- Automatic service worker updates.
- Apple touch icon.
- PWA architecture documentation.

### Changed
- Updated application favicon.
- Updated HTML metadata.
- Configured static asset precaching.

### Privacy
- Tool processing remains entirely local.
- Tool inputs are not added to the service worker cache.


## [Unreleased] - GitHub Pages Deployment

### Added
- GitHub Pages deployment workflow.
- Automated production deployment.
- Deployment validation pipeline.
- Deployment documentation.

### Changed
- Updated checkout action to v5.
- Updated setup-node action to v5.
- Updated pnpm action to v5.
- Explicit GitHub Actions permissions.


## [Unreleased] - Additional Developer Tools

### Added
- Unix Timestamp Converter.
- Seconds and milliseconds conversion.
- ISO 8601, UTC and local time conversion.
- Markdown Editor with live preview.
- GitHub Flavored Markdown support.
- Markdown formatting toolbar.
- Markdown file import and export.
- Word and character counter.
- QR Code Generator.
- Custom QR Code colors and dimensions.
- QR error correction levels.
- PNG and SVG export.
- Six new timestamp automated tests.
- Additional tools documentation.

### Changed
- Enabled all nine dashboard tools.
- Removed coming soon status from remaining tools.

### Privacy
- All transformations run locally.
- External Markdown images and raw HTML are disabled.
- Tool inputs are not persisted.


## [Unreleased] - Dashboard Redesign

### Added
- Responsive three-column dashboard.
- Individual tool accent colors.
- Lucide tool icons.
- Modern dashboard hero section.
- Improved keyboard focus indicators.
- Reduced motion accessibility support.
- Dashboard redesign documentation.

### Changed
- Redesigned tool cards.
- Improved light and dark themes.
- Improved search bar.
- Improved favorite buttons.
- Consistent card heights and spacing.
- Responsive tablet and mobile layouts.


## [Unreleased] - Modular Architecture

- Extract dashboard, navigation, layout, route dispatch and preferences.
- Centralize typed tool catalog and add eight registry/navigation tests.
- Document architecture and post-v1.0.0 roadmap.

## [Unreleased] - Performance

- Load tool modules on demand with React.lazy and Suspense.
- Isolate tool rendering failures with an error boundary.
- Run pure unit tests in Node.
- Document performance baseline and offline verification.

## [Unreleased] - UI and integration tests

- Add component and integration tests for all nine tools, preferences, routing and error handling.
- Add separate unit and UI test commands.

## [Unreleased] - Accessibility and UX

- Added skip navigation, route focus, mobile menu keyboard handling and live search count.
- Improved responsive controls and Markdown preview accessibility.
- Added six accessibility integration tests and a manual checklist.

## Unreleased — Security and PWA validation

- Validate stored preferences and limit Markdown file imports.
- Add security regression tests, dependency monitoring and production audit gate.
- Document privacy and manual PWA validation.
