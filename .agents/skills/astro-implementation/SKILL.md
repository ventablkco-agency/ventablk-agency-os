---
name: ventablk-astro-implementation
description: Use when scaffolding, implementing, refactoring or optimizing a content-led website in Astro, TypeScript and Tailwind CSS.
---

# Astro implementation workflow

1. Read project AGENTS.md, DESIGN.md, sitemap, content schema and technical standards.
2. Check current Astro and Tailwind versions/docs before installing or configuring dependencies; do not assume old integration instructions remain valid.
3. Use static-first rendering for informational pages. Choose SSR only for a defined runtime need.
4. Use strict TypeScript, Astro components and content collections/content layer appropriate to current Astro version.
5. Keep content separate from presentation and use typed data for doctors/services/locations when relevant.
6. Use semantic HTML and native browser features before React islands or additional libraries.
7. Centralize design tokens, metadata helpers, breadcrumbs, schema helpers and responsive image patterns.
8. Use responsive image formats and dimensions; do not lazy-load the actual LCP hero image by default. Avoid layout shift.
9. Keep client-side JS minimal and load it only where needed.
10. Document dependencies, environment variables, CMS/forms and deployment assumptions.
11. Run build, type checks, lint and tests configured for the project.
12. Inspect production output and actual deployed preview at mobile/tablet/desktop widths.

## Never
Commit secrets, add a database without a requirement, fake a frontend-only form as functional, or claim untested deployment success.
