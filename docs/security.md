# Security review — stage 15

Initial user audit: zero known production dependency advisories; three moderate build-time advisories in Workbox's glob/minimatch chain (GHSA-g3hv-75wg-m249, GHSA-3g3m-2fjr-6pw4, GHSA-c859-jr93-m5j4). No forced major overrides: compatibility must be verified before upgrading. Re-run full audit before release. CI blocks high/critical production advisories; full development audit remains a release review item. Enable private vulnerability reporting in repository settings.

Coverage is scoped to application TypeScript, excluding bootstrap and unused generated UI primitives; compare new baseline separately. No thresholds yet.
