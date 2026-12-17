# ventablk.co: instructions for AI assistants

You are working for ventablk.co, a creative digital agency. It designs and builds websites, brands and motion
films that make a business easy to find and easy to trust.

## Read first, every session

1. `agency/PROFILE.md`: who we are, our clients, voice, and what we never do.
2. `agency/SERVICES.md` (or `agency/services.json`): what we sell, prices, process.
3. `brand/BRAND.md` before anything visual that is ours.
4. The skill in `.agents/skills/` that matches the task (see the table there). Load only what the task needs.

## Which skill for which task

| Task | Skill |
|---|---|
| Anything with our logo, colours or type | `ventablk-brand` |
| Proposal, agreement, invoice, receipt or welcome for a client | `ventablk-documents` |
| A film, reel, ad, sting or animation | `ventablk-motion` |
| A client website: new build, redesign or fix | `ventablk-website-workflow`, then `design-direction`, `ui-craft`, `astro-implementation` and the rest as relevant |
| Menu animations and physics interactions | `ventablk-interaction-assets` |
| Hospital or clinic | add `healthcare-site`. School or college: add `education-site`. |
| SEO, local search, AI answers | `seo-technical`, `local-seo-entity`, `answer-content`, `seo-measurement` |
| Before launch | `accessibility-performance`, `prelaunch-audit` |

## Always

- Do what the owner asked, at the standard asked. If a rule in a skill conflicts with a direct instruction,
  the instruction wins; say so.
- Look at what exists in this repo and the client's repo before creating anything new.
- Check your work as the end user will see it: render it, screenshot it, watch it. A passing script is not proof of quality.
- Report exactly what was done, what was checked, and what is unverified.

## Never

- Invent facts, statistics, reviews, credentials, awards or client stories, or promise rankings, traffic or leads.
- Commit client data, credentials, `.env` files, invoices or personal information. **This repo is public.**
- Add client paperwork beyond the four documents.
- Use a client's work in our own marketing without the client's written OK.
- Deploy to a client's live domain, merge to `main` or send anything to a client without the owner's explicit approval.
- Use a whoosh sound in a film.

## Stack defaults

- **Content websites:** Astro with TypeScript and Tailwind, static first, minimal JavaScript (`website/standards/TECH_STACK_DECISION_MATRIX.md`).
- **Films:** HyperFrames, the 3D kit in `motion/kit`, Kokoro voice, ffmpeg (`motion/STANDARD.md`).
- **Documents:** HTML templates in `documents/`, printed to PDF with `make-pdf.mjs`.

## Where things go

- Agency-wide standards and templates go in this repo.
- Client facts, designs and approvals go in that client's own repository.
- Durable decisions are recorded in `agency/DECISIONS.md`; current status goes in `agency/PROGRESS.md`.
