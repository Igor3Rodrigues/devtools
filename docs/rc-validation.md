# Release candidate validation

Target version: 1.0.0-rc.1
Validation date: 2026-12-02

## Automated tests

- Test files: 21
- Tests passed: 153
- Tests failed: 0
- ESLint: passed
- TypeScript and production build: passed

## Coverage quality gates

| Metric | Minimum | Validated |
| --- | ---: | ---: |
| Statements | 85% | 94.76% |
| Branches | 75% | 86.47% |
| Functions | 85% | 93.40% |
| Lines | 90% | 99.08% |

Coverage scope is unchanged.
Vitest uses two concurrent workers.

## Browser compatibility

- [x] Google Chrome
- [x] Microsoft Edge
- [x] Mozilla Firefox
- [x] Chrome Android

## Progressive Web App

- [x] Service worker active
- [x] Manifest loaded
- [x] Dashboard available offline
- [x] All nine tools available offline
- [x] UUID TXT export
- [x] Markdown export
- [x] QR Code PNG and SVG export
- [x] Clipboard functionality
- [x] Preferences persistence
- [x] Windows installation
- [x] Standalone window
- [x] Network reconnection
- [x] Android installation

## Accessibility

- [x] Tab and Shift+Tab navigation
- [x] Ctrl+K search shortcut
- [x] Visible focus indicators
- [x] Escape closes menu
- [x] Skip-to-content link
- [x] 200% zoom
- [x] Mobile layouts at 320px and 375px
- [x] Tablet layout at 768px
- [x] Desktop layout at 1280px
- [x] Light and dark theme contrast
- [x] Reduced motion
- [x] Screen reader validation

## Security

- Critical vulnerabilities: 0
- High vulnerabilities: 0
- Moderate development vulnerabilities: 3
- Known production vulnerabilities: 0

Residual risk was temporarily accepted by the project maintainer on 2026-12-02 for v1.0.0-rc.1.
See security.md for advisory details.

## Previous CI and deployment

- Commit: b0ca99f
- CI run: 46976862495 - success
- Deploy Pages run: 46976862551 - success

## Release checklist

- [x] Automated tests
- [x] Coverage quality gates
- [x] Browser compatibility
- [x] PWA validation
- [x] Accessibility validation
- [x] Security review
- [x] Residual security risk decision
- [x] Final release candidate validation
- [x] Release candidate commit
- [x] Release candidate CI and deployment
- [x] Git tag
- [x] GitHub pre-release

Manual results were reported by the project maintainer.
This checklist does not constitute formal accessibility certification.

Published 2026-12-02T22:20:02Z at commit 9fa7f3afae887e37235c6a5a9359a43aa7205806. CI 46982951343; Pages 46982951365.
