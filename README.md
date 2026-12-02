![DevTools](docs/assets/banner.svg)

# DevTools

Open-source developer utilities that run in your browser without a backend.

[![CI](https://github.com/Igor3Rodrigues/devtools/actions/workflows/ci.yml/badge.svg)](https://github.com/Igor3Rodrigues/devtools/actions/workflows/ci.yml) [![Deploy](https://github.com/Igor3Rodrigues/devtools/actions/workflows/pages.yml/badge.svg)](https://github.com/Igor3Rodrigues/devtools/actions/workflows/pages.yml) [![MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Open application](https://igor3rodrigues.github.io/devtools/) · [Português](README.pt-BR.md)

> In development: v1.0.0 has not been released yet.

## Tools

| Tool | Description |
|---|---|
| JSON Formatter | Format, minify and validate JSON |
| Base64 | Encode and decode UTF-8 text |
| URL Encoder | Encode and decode URL components |
| UUID Generator | Batch UUID v4 and TXT export |
| Password Generator | Configurable passwords using Web Crypto |
| Color Converter | HEX, RGB, HSL, palettes and contrast |
| Timestamp Converter | Unix, ISO, UTC and local time |
| Markdown Editor | GFM preview, import and export |
| QR Code | Colors, dimensions and PNG/SVG export |

## Experience

Responsive interface, light/dark/system themes, local favorites, Portuguese and English, Ctrl+K search (Cmd+K on macOS). PWA with precaching; installation and offline operation still require manual validation.

## Local development

Requirements: Node.js 24 and pnpm 9.7.0 (declared project version).

```sh
git clone https://github.com/Igor3Rodrigues/devtools.git
cd devtools
pnpm install --frozen-lockfile
pnpm dev
```

```sh
pnpm lint
pnpm test
pnpm test:coverage
pnpm build
pnpm preview
```

## Technology

React · TypeScript · Vite · Tailwind CSS · shadcn/ui · Vitest · Workbox · GitHub Pages.

## Documentation and contributing

- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Testing](docs/testing.md)
- [Deployment](docs/deployment.md)
- [Privacy](docs/privacy.md)
- [Security](SECURITY.md)
- [PWA validation](docs/pwa-validation.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

License: [MIT](LICENSE).
