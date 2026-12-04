# VentaBlk Co. — Progress Tracker

Last updated: 2026-12-04

## Current goal
Complete a reliable, evidence-backed agency operating system for Ventablk website delivery. This is a repository readiness programme; individual client websites remain separate projects.

## Verified repository state
- Repository: ventablkco-agency/ventablk-agency-os
- Default branch: main
- Repository visibility: public. Keep only reusable blank templates, public-safe skills and general standards here.
- The repository contains the approved client lifecycle, website design/technical standards, project blueprint, component registry, vendored Awwwards/Jury skills and supporting quality gates.
- A new discoverable skills catalogue exists at .agents/skills/ with 12 focused skills. Existing skills/ remains for backward compatibility.
- Agency-level AGENTS.md and supporting agent/SEO/stack/bootstrap/release playbooks have been added.
- The Ananthreddy Hospital client repository is separate and has a project fact ledger; banner transcription is explicitly not production-verified.

## Completed / committed
- [x] Client lifecycle, onboarding, proposal, approval, maintenance, billing and handover documentation.
- [x] Agency design specification and website technical standard.
- [x] Website project blueprint and default architecture decision document (approval status remains as recorded in the decision file).
- [x] Component inventory and React usage documentation. Component audit WP4 is explicitly excluded from the current work.
- [x] Vendored MIT-licensed Awwwards/Jury skills and integration contract.
- [x] Agency quality gate and documented responsive, accessibility, SEO, performance and release expectations.
- [x] Agent system documentation and discoverable skill catalogue (12 focused skills).
- [x] SEO/AEO/GEO playbook, technology decision matrix, client bootstrap and UI craft standards.
- [x] WP5–WP8 readiness audit recorded in docs/WP5-WP8_READINESS_AUDIT.md.
- [x] Ananthreddy Hospital project foundation updated with banner-derived facts and explicit verification statuses.

## WP5–WP8 current readiness

| Work package | Status | Verified position |
|---|---|---|
| WP5 — automated quality/SEO validation | Partial | Vendored Awwwards/Jury scripts exist; local runtime execution, agency-owned SEO checks and CI integration are not verified |
| WP6 — reusable website starter/templates | Deferred / not ready | No Astro starter scaffold; prior owner decision explicitly skipped the starter. Do not create unless reopened |
| WP7 — CI/CD and deployment | Not ready | Deployment policy documented; no GitHub Actions workflow or verified deployment automation found |
| WP8 — documentation/compatibility/regression | Partial | Extensive docs and skill catalogue exist; compatibility matrix, doc/skill validators and clean-agent smoke test remain |

WP4 component audit is intentionally skipped and is not part of this status report.

## Next actions
1. WP8: add a platform compatibility matrix and documentation/skill validation checks; verify README links and the new canonical skills index.
2. WP5: execute vendored scripts in a clean Node/Playwright/Chromium environment; capture actual command output and tool versions.
3. WP7: decide the agency CI baseline and hosting-provider-neutral preview/production model, then add workflows with production approval protected.
4. Keep WP6 deferred unless the owner explicitly authorizes the reusable starter.
5. Continue the Ananthreddy project discovery: confirm official English/Kannada name, legal entity, phone/address/map pin, current services, clinician credentials and relationship to Affiniti Scan Centre.

## Working agreements
1. Inspect current files and repository state before changing them.
2. Do not equate documentation with implementation or implementation with tested operation.
3. Never claim scripts, tests, deployment, accessibility or SEO validation passed without evidence.
4. Keep secrets, patient data, CVs, private client records and commercially sensitive material out of this public repository.
5. Keep client-specific facts and approvals in the relevant client repo, with access controls appropriate to their sensitivity.
6. Preserve owner approval gates for client concepts and production releases.
7. Update this tracker after meaningful changes and state the exact next action.

## Current caution
The agency OS is not yet a complete operational technical platform. WP5 is partial, WP6 is intentionally deferred, WP7 is not ready, and WP8 is partial. The repository contains policy and scripts but has not demonstrated clean-environment execution or CI workflow reliability.

## Exact next step
Complete WP8 documentation/compatibility checks, then run WP5 tooling validation in a clean environment. Do not create a starter or CI deployment workflow until the relevant toolchain and hosting decisions are explicit.
