# Security review — stage 15

Initial user audit: zero known production dependency advisories; three moderate build-time advisories in Workbox's glob/minimatch chain (GHSA-g3hv-75wg-m249, GHSA-3g3m-2fjr-6pw4, GHSA-c859-jr93-m5j4). No forced major overrides: compatibility must be verified before upgrading. Re-run full audit before release. CI blocks high/critical production advisories; full development audit remains a release review item. Enable private vulnerability reporting in repository settings.

Coverage is scoped to application TypeScript, excluding bootstrap and unused generated UI primitives; compare new baseline separately. No thresholds yet.

Final stage 15 audit (2026-12-02): glob 11.1.0 and minimatch 10.2.6 remain affected through workbox-build 7.4.1. Patched ranges reported by audit: glob >=13.0.7 and minimatch >=11.0.8. Production audit found no known advisories. Temporary deferral is not a fix; review before stable release.

## Release candidate security review - 2026-12-02

- Production audit: no known vulnerabilities.
- Full audit: 3 moderate vulnerabilities.
- High and critical vulnerabilities: 0.
- Affected development dependency chain:
  vite-plugin-pwa@2.0.0 > workbox-build@7.4.1 >
  glob@11.1.0 > minimatch@10.2.6.

Advisories:

- GHSA-g3hv-75wg-m249
- GHSA-3g3m-2fjr-6pw4
- GHSA-c859-jr93-m5j4

Temporary risk acceptance was approved by the project maintainer on 2026-12-02 for v1.0.0-rc.1.
No incompatible major-version overrides are applied.
Monitor upstream fixes through Dependabot and repeat the audit
before the stable release.

## Release candidate residual risk acceptance

- Version: v1.0.0-rc.1
- Decision date: 2026-12-02
- Status: temporarily accepted by the project maintainer.
- Scope: three moderate development dependency advisories.
- Affected chain: vite-plugin-pwa > workbox-build > glob > minimatch.
- Production dependency audit: no known vulnerabilities.
- No forced major-version dependency overrides.
- Existing security checks remain enabled.
- Monitor upstream fixes through Dependabot.
- Repeat the full audit before v1.0.0 stable.
- Acceptance applies only to this release candidate.
- Stable release requires a new security review.

## Stable release security review - 2026-12-02

The maintainer explicitly accepted the three moderate development advisories for v1.0.0 on 2026-12-02. Production audit: zero known vulnerabilities (exit 0); full audit: three moderate (exit 1). The affected Workbox/glob/minimatch chain and advisory IDs above remain unchanged. No major overrides applied. Keep Dependabot and CI audits enabled; review upstream fixes and reassess on dependency changes or new advisories.
