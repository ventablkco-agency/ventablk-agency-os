# VentaBlk Agency OS — agent guidance

Read `README.md` and `AGENCY_OS_AUDIT.md` for the operating map. Read `docs/AGENT_SYSTEM.md` for the context model and `docs/QUALITY_AND_RELEASE_GATES.md` before substantial delivery work.

## Always
- Inspect existing client repositories, standards, components and skills before creating or changing things.
- Keep agency-wide standards here; keep client facts, design choices and approvals inside that client's repository.
- Use `.agents/skills/` as the discoverable skills catalogue. Existing legacy `skills/` files stay until migration is deliberately verified.
- Follow the relevant triggered skill and read its references.
- Never invent facts, credentials, reviews, customer metrics or business claims.
- Never promise rankings, indexing, AI citations or guaranteed leads.
- Avoid generic AI UI: document brand-specific art direction before implementation.
- Treat healthcare and education as high-trust niches with explicit privacy/content approvals.
- Test actual responsive previews, not only code/build output.
- Do not launch a client production site without explicit owner/client release approval.

## Stack defaults
For content-led marketing sites, prefer Astro + TypeScript + Tailwind, static-first and minimal JavaScript. Re-evaluate for portals, complex apps, CMS/editorial needs or sensitive data systems.

## Skill entry points
See `.agents/skills/` for design direction, UI craft, Astro implementation, SEO/local discovery, healthcare, education, performance/accessibility, review and launch workflows.
