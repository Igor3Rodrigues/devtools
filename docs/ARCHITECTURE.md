# Architecture / Arquitetura

DevTools is a static React application deployed to GitHub Pages. No application backend is required.

```mermaid
flowchart TD
  App --> Layout[AppLayout]
  App --> Preferences[usePreferences]
  Preferences --> Storage[Local storage]
  Layout --> Navigation[Header and Sidebar]
  Layout --> Dashboard
  Dashboard --> Registry[Typed tool registry]
  Layout --> ToolView
  ToolView --> Boundary[Error boundary and Suspense]
  Boundary --> Features[Lazy-loaded feature modules]
  Features --> Browser[Browser APIs]
```

- `src/App.tsx`: state, hash navigation, keyboard shortcuts and focus.
- `src/app/layouts`: application shell; `src/app/routes`: lazy tool dispatch and error isolation.
- `src/components/dashboard` and `navigation`: presentation; `src/components/ui`: generated UI primitives.
- `src/core/registry/catalog.ts`: typed catalog and filters; `src/lib/tools.ts`: compatibility export.
- `src/core/navigation/hash.ts`: hash routing compatible with static hosting.
- `src/core/storage/preferences.ts` and `src/hooks/usePreferences.ts`: validated local preferences and storage failure handling.
- `src/features`: tool interfaces and pure transformations; browser APIs provide clipboard, Web Crypto and file exports.
- `vite.config.ts`: relative base, React/Tailwind plugins and Workbox PWA precache.
- `tests`: Node unit tests and jsdom component/integration/security tests.

Tool modules load on demand; the service worker precaches build assets. Tool input is not persisted by the application. See privacy.md and pwa-validation.md for boundaries and manual checks. Register only implemented tools and update routes, icon mapping and tests together.
