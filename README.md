# ventablk.co: agency OS

One place for everything ventablk.co uses to win, make and deliver work. It covers who we are, what we sell,
how we look, the four client documents, how we build websites, how we make films, and the 3D kit for those films.

**Anyone (a person or an AI tool) starting work here reads three files first:**
1. [`agency/PROFILE.md`](agency/PROFILE.md): who we are, who we work for, how we sound.
2. [`agency/SERVICES.md`](agency/SERVICES.md): what we sell, packages, prices and the five-week process.
3. [`AGENTS.md`](AGENTS.md): the working rules for AI assistants (Claude, Codex, ChatGPT).

## Map

| Folder | What's in it | Start with |
|---|---|---|
| [`agency/`](agency/) | Profile, services and prices (`services.json` for tools), decisions, progress | `PROFILE.md` |
| [`brand/`](brand/) | Logo files, colours, Inter font, tokens (CSS and JSON), favicons, live component sheet | [`BRAND.md`](brand/BRAND.md) |
| [`documents/`](documents/) | The four client documents: proposal, agreement, invoice and welcome (HTML to PDF) | [`README.md`](documents/README.md) |
| [`motion/`](motion/) | Film standard, 3D component kit, logo sting, agency ads | [`STANDARD.md`](motion/STANDARD.md) |
| [`website/`](website/) | How we design, build, check and launch websites; reusable web components | [`README.md`](website/README.md) |
| [`playbooks/`](playbooks/) | Internal process from first call to offboarding, plus billing | [`README.md`](playbooks/README.md) |
| [`templates/`](templates/) | Starters for each client project: six project docs, client record, project README | [`README.md`](templates/README.md) |
| [`.agents/skills/`](.agents/skills/) | Task skills for AI assistants (brand, documents, films, websites, SEO, healthcare…) | [`README.md`](.agents/skills/README.md) |
| [`dashboard/`](dashboard/) | Laptop-only agency dashboard (Next.js and Postgres in Docker) | [`README.md`](dashboard/README.md) |
| [`scripts/`](scripts/) | Local repository scanner for the dashboard | [`README.md`](scripts/README.md) |
| [`vendor/`](vendor/) | Pinned third-party skills (`awwwards`, `jury`, MIT) | |
| [`archive/`](archive/) | Superseded documents, kept for reference. Don't use them for new work. | [`README.md`](archive/README.md) |

## Live pages (GitHub Pages)

- Brand components: https://ventablkco-agency.github.io/ventablk-agency-os/brand/components/
- 3D kit gallery: https://ventablkco-agency.github.io/ventablk-agency-os/motion/kit/gallery/
- Web components: https://ventablkco-agency.github.io/ventablk-agency-os/website/components/

## Figma

- Brand: [ventablk.co](https://www.figma.com/design/K3jb20BHEWnhASaMyPPYUl/ventablk.co): logo source, colours, type.
- Documents: [Client Document Templates, page "Client documents"](https://www.figma.com/design/MZRXoiQ4cf1Q8nKB7L23NX/VENTABLK-%E2%80%94-Client-Document-Templates?node-id=43-2): the four documents as components.

## Using this repo from anywhere

- **Claude Code, Codex, Cursor:** clone the repo. The tool reads `AGENTS.md` (Claude reads it through `CLAUDE.md`)
  and the skills in `.agents/skills/`.
- **Claude or ChatGPT in the browser or app:** a GitHub link alone is not read in full. Attach or paste `AGENTS.md`,
  `agency/PROFILE.md`, `agency/SERVICES.md` and the `SKILL.md` for the task, or connect the repository.
- **A Claude or ChatGPT Project:** add those same four files as project knowledge, so every chat starts with them.

## House rules

- **This repository is public.** Only blank templates and the agency's own material go here. Never commit client
  documents, real client data, credentials, `.env` files, invoices, or patient or student information. Client document
  folders and `documents/agency.local.js` are git-ignored for this reason.
- Client paperwork is four documents. Don't add more without a decision in `agency/DECISIONS.md`.
- Never invent facts, reviews, statistics or credentials, and never promise rankings or leads.
- Legal and tax templates need a professional's review before first real use.
