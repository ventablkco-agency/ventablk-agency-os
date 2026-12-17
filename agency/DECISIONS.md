# ventablk.co — Decision Log

Record durable agency-wide decisions here. Add a date, decision, rationale, and any conditions that would trigger a review. Client-specific decisions belong in that client's project record or repository.

## 2026-10-15 — Website design standard approved

- **Decision:** Use `design.md` as the canonical reusable design standard for hospital websites.
- **Rationale:** Maintain consistent visual quality, responsive behavior, accessibility, and client approval practices.
- **Review trigger:** Real project feedback or a standard that no longer meets current accessibility/browser expectations.

## 2026-10-15 — Production technical baseline approved

- **Decision:** Use `WEBSITE_TECHNICAL_STANDARD.md` as the agency-wide production readiness baseline.
- **Rationale:** Make SEO, accessibility, performance, security, forms, analytics, and launch verification explicit.
- **Review trigger:** Significant platform/search guidance changes or lessons from production incidents.

## 2026-10-15 — Client information source of truth

- **Decision:** Use `CLIENT_INFORMATION_TEMPLATE.md` as the starting record for each hospital project.
- **Rationale:** Reduce repeated briefings and keep client-confirmed facts, approvals, and operational notes together.
- **Safeguard:** Store only necessary, non-sensitive project information. Never store credentials, patient records, or sensitive applicant data in Git.
- **Review trigger:** Client workflow shows the need for additional fields or a different secure system of record.

## 2026-10-15 — Reusable project blueprint approved

- **Decision:** Use `WEBSITE_PROJECT_BLUEPRINT.md` as the starting implementation blueprint, adapting it to project requirements.
- **Rationale:** Standardize project setup, shared components, SEO, forms, QA, and handover without forcing unnecessary folders or features.
- **Review trigger:** A client project exposes a repeatable improvement.

## 2026-10-15 — Default architecture is a decision framework, not a fixed vendor

- **Decision:** Prefer Astro + TypeScript + Tailwind for suitable content-led marketing sites, but select hosting and form services per project after requirements and current provider limits are checked.
- **Rationale:** Avoid unnecessary infrastructure and databases, while preserving secure server-side handling for forms and sensitive workflows.
- **Safeguard:** Do not collect patient/health data through an ordinary marketing form. Do not commit secrets or submissions to Git.
- **Review trigger:** Project requirements, client constraints, provider pricing/limits, privacy obligations, or team capabilities change.
- **Status:** Recommended default; approval for the architecture framework is pending.


## 2026-10-21 — Mandatory creative build and blind critique for website work

- **Decision:** Use the MIT-licensed, pinned `juliobsz/skills` `awwwards` skill for every new website or substantial redesign and the `jury` skill for evidence-based visual/technical critique before release. The skills and referenced scripts are vendored under `vendor/juliobsz-skills/`.
- **Rationale:** Enforce distinct concepts, written art direction, a genericness check, production-browser evidence, independent critique, and at least two QA/fix passes. The existing OS has strong technical standards, but its website workflow did not operationalize that creative direction and blind visual-critique loop.
- **Guardrails:** Preserve approved brand/client constraints; keep the existing stack unless separately justified; do not add effects/dependencies without purpose; retain technical SEO, accessibility, privacy, performance, scope and owner-approval gates.
- **Review trigger:** Upstream skill update, license/workflow changes, CI/tooling incompatibility, or production lessons. Refresh only after reviewing upstream diffs.

## 2026-12-17 — Repository restructured around what the agency sells

- **Decision:** Organise the repo by job, not by file type:
  - `agency/`: who we are, services and prices, decisions and progress;
  - `brand/`, `documents/`, `website/`, `motion/` and `playbooks/`;
  - `templates/` for copying into client repos;
  - `.agents/skills/` as the single skills catalogue.
  Superseded files go to `archive/2026-superseded/` with a map of what replaced them.
- **Rationale:** An agent or person opening the repo from anywhere (a laptop, GitHub, a cloud agent) should find the
  same answer in one place. The old root had 40+ files with overlapping roles.
- **Also:** `CLAUDE.md` loads `AGENTS.md`, so Claude Code, Codex and other agents read the same rules.

## 2026-12-17 — Clients receive four documents only

- **Decision:** proposal, agreement, invoice (which becomes the receipt) and welcome. They are HTML templates in
  `documents/` with Figma twins on the "Client documents" page of `MZRXoiQ4cf1Q8nKB7L23NX`. The owner rejected an
  18-document pack as too much paperwork. Playbooks stay internal.

## 2026-12-17 — `agency/SERVICES.md` is the source of truth for what we sell

- **Decision:** packages, prices, payment terms, revisions and the Care Plan live in `agency/SERVICES.md`, mirrored in
  `agency/services.json`. Documents and proposals quote only prices set there. Unset prices say "to confirm".
- **Open:** whether prices should stay visible in a public repo.

## 2026-12-17 — Films follow the motion standard and use the in-house 3D kit

- **Decision:** every film follows `motion/STANDARD.md`:
  - the bar is an AI-company launch film;
  - the hook is a moving image, not a statistic;
  - a narrated voiceover, real sound design and a storyboard approved before rendering;
  - an agency ad is about the agency, never client work without written OK.
- 3D is built from `motion/kit/`, a Three.js r186 kit written for us (MIT Three.js vendored, CC0 Poly Haven HDRIs).
- **Rationale:** the first agency reel was rejected as template-grade. These are the lessons from that rejection.

## 2026-12-17 — Public repo, private details stay local

- **Decision:** real agency contact and bank details live in git-ignored `documents/agency.local.js`. Client folders
  under `documents/clients/` are git-ignored except `example/`. Sound effects with "no standalone redistribution"
  licences (Pixabay) stay outside the repo and are read from `~/video-studio/library/sfx` or `$VB_SFX`.
