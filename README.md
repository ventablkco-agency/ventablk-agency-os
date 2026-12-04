# VentaBlk Co. — Agency Operating System

This repository documents the repeatable processes and reusable standards for `ventablk.co — AGENCY`, from lead qualification through hospital website delivery, recurring maintenance, billing, and offboarding.

## Start here

1. **[Progress tracker](PROGRESS.md)** — current status, approvals, blockers, and exact next step.
2. **[WP5–WP8 readiness audit](docs/WP5-WP8_READINESS_AUDIT.md)** — evidence-based status of automation, starter, CI/CD, and documentation work.
3. **[Agency OS audit](AGENCY_OS_AUDIT.md)** — gaps and prioritized remediation plan.
4. **[Checklist index](CHECKLIST.md)** — find the right document for each project stage.
5. **[Client lifecycle](CLIENT_LIFECYCLE.md)** — end-to-end workflow.
6. **[Decision log](DECISIONS.md)** — durable agency decisions and rationale.

## Reusable component library

- [Component library gallery](https://ventablkco-agency.github.io/ventablk-agency-os/components/) — categorized visual index for reusable UI and interaction assets (requires GitHub Pages deployment).
- [Combined interactive preview](https://ventablkco-agency.github.io/ventablk-agency-os/components/preview.html) — menu animations V2/V3/V4 and the ScrollBasedVelocity behavior preview in one page.
- [How to use React components](components/REACT_COMPONENTS.md) — install, copy, import, configure, and validate reusable React components.
- [Component registry](COMPONENT_LIBRARY.md) — canonical inventory, readiness status, source links, and intake rules.

## Website design, implementation and critique standards

- [Awwwards skills integration contract](docs/AWWWARDS_SKILLS_INTEGRATION.md) — mandatory use of the vendored `/awwwards` build skill and `/jury` critique skill for every new website and substantial redesign.
- [Agency website quality gate](AGENCY_WEBSITE_QUALITY_GATE.md) — pre-build, visual QA, evidence, preview and release gates.
- [Vendored upstream skills](vendor/juliobsz-skills/README.md) — upstream provenance, pinned snapshot and MIT license.

## AI agent system and discoverable skills

- [Agent system guide](docs/AGENT_SYSTEM.md) — agency/project/task context layers and compatibility.
- [Discoverable skills catalogue](.agents/skills/README.md) — task-focused skills and triggers in the current `.agents/skills/` convention.
- [SEO, AEO and GEO playbook](docs/SEO_AEO_GEO_PLAYBOOK.md) — evidence-led search strategy, local entity work and measurement.
- [Technology decision matrix](docs/TECH_STACK_DECISION_MATRIX.md) — Astro-first defaults and when to choose another stack.
- [Client project bootstrap](docs/CLIENT_PROJECT_BOOTSTRAP.md) — consistent setup without copying every agency file.
- [UI craft standard](docs/AI_UI_ANTI_PATTERN_AND_CRAFT.md) — brand-specific art direction and anti-generic review.
- [Quality and release gates](docs/QUALITY_AND_RELEASE_GATES.md) — evidence required before review and launch.

**Important compatibility note:** Codex and ChatGPT Work can use repository instructions/skills in supported workflows. Ordinary ChatGPT chat does not automatically ingest every file from a GitHub URL; provide the relevant `AGENTS.md`, `SKILL.md` and project files or use a connected repository workflow.

## Core website standards

- [Design specification](design.md)
- [Website technical standard](WEBSITE_TECHNICAL_STANDARD.md)
- [Website project blueprint](WEBSITE_PROJECT_BLUEPRINT.md)
- [Default website architecture](DEFAULT_WEBSITE_ARCHITECTURE.md) — approval still pending.
- [Website reference library](WEBSITE_REFERENCE_LIBRARY.md) — Matter.js and UI/animation references.
- [Interaction asset library](docs/INTERACTION_ASSETS.md) — original supplied UseAnimations menu Lottie files.
- [Website workflow skill](skills/ventablk-website-workflow/SKILL.md) — required acceptance gates for every site.
- [Interaction asset reuse skill](skills/ventablk-interaction-assets/SKILL.md) — approved menu animations and accessibility guidance.

## Figma document design system

- [Canonical Figma document template library](FIGMA_DOCUMENT_TEMPLATE_LIBRARY.md) — master Figma links, approved logo source, alternating theme rules, client-logo placeholders, and the required workflow for future client documents.

## Client lifecycle documents

- [Client information template](CLIENT_INFORMATION_TEMPLATE.md)
- [Onboarding and kickoff pack — internal process](CLIENT_ONBOARDING_KICKOFF.md)
- [Client welcome pack](CLIENT_WELCOME_PACK.md)
- [Standalone welcome email](CLIENT_WELCOME_EMAIL.md)
- [Client discovery questionnaire](CLIENT_DISCOVERY_QUESTIONNAIRE.md)
- [Client asset and content collection checklist](CLIENT_ASSET_AND_CONTENT_CHECKLIST.md)
- [Kickoff agenda and action summary](CLIENT_KICKOFF_AGENDA_AND_ACTIONS.md)
- [Design and content approval workflow](DESIGN_CONTENT_APPROVAL_WORKFLOW.md)
- [Proposal and statement of work](PROPOSAL_AND_SCOPE_OF_WORK.md)
- [Website service agreement template](SERVICE_AGREEMENT_TEMPLATE.md) — plain-English agreement aligned with revision, payment, ownership and maintenance defaults.
- [Launch, handover, and closeout](WEBSITE_HANDOVER_LAUNCH_CLOSEOUT.md)
- [Maintenance operations](WEBSITE_MAINTENANCE_OPERATIONS.md)
- [Offboarding and cancellation](CLIENT_OFFBOARDING_CANCELLATION.md)
- [Client project README starter](CLIENT_PROJECT_README_STARTER.md)

## Billing and invoicing

- [Billing and monthly maintenance billing workflow](BILLING_AND_MAINTENANCE_BILLING.md)
- [Invoice template specification](INVOICE_TEMPLATE_SPEC.md)
- [HTML invoice template](invoice-template.html) — placeholders only; not ready to issue as a real invoice.

## Working rules

- Work in small, agreed steps and update documentation after meaningful decisions.
- Do not claim an implementation, integration, permission, test, or deployment is complete until verified.
- Keep secrets, credentials, patient information, applicant CVs, form submissions, and private client invoices out of this repository.
- This repository is currently public. Keep only reusable blank templates here. Switch it to private before adding client-specific or commercially sensitive information.
- Treat the website blueprint and architecture documents as guidance until a project-specific implementation is built and tested.
- Legal, tax, privacy, and contract templates require appropriate professional review before being treated as binding terms.

## Scope

The current focus is to turn the documented standards into a reusable website starter with responsive components, technical SEO foundations, automated quality checks, and project-specific implementation records.
