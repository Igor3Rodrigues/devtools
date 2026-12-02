# Progressive Web App

Vite PWA generates the manifest and Workbox service worker at build time. The production shell, bundled scripts, styles, fonts and icons are precached. Tool inputs are not added to the cache. The relative base supports repository subpaths. Automatic updates may reload open tabs and discard unsaved input.

## Verification

Run `pnpm build` and `pnpm preview`. Open the displayed localhost URL in Chrome or Edge. In DevTools > Application, verify the manifest and active service worker. Reload online once, then enable Offline in the Network panel and reload. Exercise all six tools. Disable Offline and verify installation from the browser menu if supported. First use requires a network connection; HTTPS or localhost is required. Development mode is not configured for offline support.

If testing a new build, unregister the old service worker and clear site data if needed (this also removes local preferences). The CI workflow and deployment are unchanged in this stage.
