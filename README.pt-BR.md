![DevTools](docs/assets/banner.svg)

# DevTools

Utilitários open source para desenvolvedores, executados no navegador, sem backend.

[![CI](https://github.com/Igor3Rodrigues/devtools/actions/workflows/ci.yml/badge.svg)](https://github.com/Igor3Rodrigues/devtools/actions/workflows/ci.yml) [![Deploy](https://github.com/Igor3Rodrigues/devtools/actions/workflows/pages.yml/badge.svg)](https://github.com/Igor3Rodrigues/devtools/actions/workflows/pages.yml) [![MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Abrir aplicação](https://igor3rodrigues.github.io/devtools/) · [English](README.md)

> Em desenvolvimento: v1.0.0 ainda não publicada.

## Ferramentas

| Tool | Descrição |
|---|---|
| JSON Formatter | Formatar, compactar e validar JSON |
| Base64 | Codificar e decodificar texto UTF-8 |
| URL Encoder | Codificar e decodificar componentes de URL |
| UUID Generator | UUID v4 em lote e exportação TXT |
| Password Generator | Senhas configuráveis com Web Crypto |
| Color Converter | HEX, RGB, HSL, paletas e contraste |
| Timestamp Converter | Unix, ISO, UTC e horário local |
| Markdown Editor | Prévia GFM, importação e exportação |
| QR Code | Cores, dimensões e exportação PNG/SVG |

## Experiência

Interface responsiva, temas claro/escuro/sistema, favoritos locais, português e inglês, busca Ctrl+K (Cmd+K no macOS). PWA com precache; instalação e funcionamento offline ainda exigem validação manual.

## Desenvolvimento local

Requisitos: Node.js 24 e pnpm 9.7.0 (versão declarada no projeto).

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

## Tecnologias

React · TypeScript · Vite · Tailwind CSS · shadcn/ui · Vitest · Workbox · GitHub Pages.

## Documentação e contribuição

- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Testing](docs/testing.md)
- [Deployment](docs/deployment.md)
- [Privacy](docs/privacy.md)
- [Security](SECURITY.md)
- [PWA validation](docs/pwa-validation.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

Licença: [MIT](LICENSE).
