# Progress

Last updated: 2026-12-17

## Now

The repo restructure is on branch `restructure/agency-os`. It merges `feature/agency-dashboard-foundation` (PR #1) and
adds the brand kit, the four documents, services, the motion standard and the 3D kit. Not merged to `main` yet.

## Done

- Brand kit from Figma (`brand/`), with live components and favicons.
- The four client documents (`documents/`) as HTML-to-PDF templates and as Figma components.
- Services, packages and prices written down (`agency/SERVICES.md`, `services.json`).
- Agency profile (`agency/PROFILE.md`).
- Motion: standard, 3D component kit and gallery, end sting, storyboard for Ad 01.
- Skills for brand, documents and motion. The website workflow skill now merges both earlier versions.
- Dashboard, repo scanner and bulk import (from PR #1). See `dashboard/README.md`.

## Waiting on the owner

- [ ] Confirm facts in `agency/PROFILE.md`: legal name, city, which client work may be shown publicly.
- [ ] Set the prices marked "to confirm" in `agency/SERVICES.md` (brand identity, search, films, add-ons, Care Plan content updates).
- [ ] Decide whether prices stay in a public repo, or make the repo private (GitHub Pages then needs a paid plan).
- [ ] Approve the Ad 01 storyboard (`motion/ads/01-agency-launch/STORYBOARD.md`), then pick the music track.
- [ ] Have a lawyer read `documents/agreement.html` once before real use.
- [ ] Merge `restructure/agency-os` into `main` (this also supersedes PR #1).

## Next

- [ ] Make Ad 01 (9:16, about 15 s) from the approved storyboard, then 6 s and 30 s cut-downs.
- [ ] Dashboard: import change log, project task templates, health summaries (carried over from PR #1).
- [ ] Run the repo scanner on `~/web-dev` and test the dashboard import locally.
