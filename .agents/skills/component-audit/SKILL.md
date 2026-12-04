---
name: ventablk-component-audit
description: Use when evaluating, extracting, documenting or reusing existing components and design assets from the Ventablk library or a previous client project.
---

# Component reuse audit

1. Inspect source, usage, dependencies, licences and known constraints.
2. Identify framework compatibility, props/API, styling assumptions and required assets.
3. Check accessibility semantics, keyboard/focus, responsive behavior, reduced motion and component states.
4. Check performance and bundle size; avoid adding unnecessary runtimes.
5. Identify whether component is generic, client-branded or tied to a specific project. Do not transfer client logos, images, copy, data or proprietary brand assets.
6. Adapt design tokens and art direction for the current client.
7. Add documentation: purpose, preview, install/use, props, dependencies, variants, limitations, licence and QA.
8. Test in the target project before declaring reusable.

## Rule
A component is reusable only after a compatibility and quality audit. A gallery of snippets is not automatically a production-ready design system.
