---
name: ventablk-brand
description: Use for anything that shows the ventablk.co identity (logo, colours, type, favicons, social posts, slides, documents, the website, films). Gives the exact files, tokens and rules so every output looks the same everywhere.
---

# ventablk.co brand

Source of truth: `brand/BRAND.md` (read it in full the first time) and the Figma file `K3jb20BHEWnhASaMyPPYUl`.

## The essentials

- **Logo files only** from `brand/logo/`: `wordmark`, `stacked` and `monogram`, each as `-black`, `-ivory`, or no suffix
  (currentColor). Never retype the name, stretch, recolour, outline or shadow it.
- **The bar** under `.co` and in the V_ monogram is the brand's one idea: an underline and a typing cursor.
  Use it where it means something: link underlines, a loading cursor, the sting.
- **Colours** (`brand/tokens.css`):
  - black `#060606`;
  - ivory `#FAF9F5`;
  - lavender `#E8E0FF`;
  - purple `#9E7AFF`, for one accent per surface and never as text on light grounds (2.98:1);
  - grey `#D4D1CF`;
  - mid `#575759`.
- **Type:** Inter only (`brand/fonts/InterVariable.woff2`): Black 900 for display, Bold 700, Medium 500, Regular 400. Sentence case.
- **Grounds:** paper and documents are ivory or white with black ink. Films and social posts are black with ivory.
- **Voice:** plain words about what the client gets. No slogans, no hype, no promises of results.

## Building something

- **Web:** link `brand/tokens.css` and `brand/components/components.css` (classes `vb-…`). Favicons are in `brand/icons/`.
- **Social:** 4:5 at 1080×1350, or 9:16 at 1080×1920 with text inside the middle 1080×1420.
- **Film:** use the `ventablk-motion` skill.
- **Client work:** the client's brand leads. We appear only as the credit line "Made by ventablk.co".

## Check before you hand it over

- The logo is a real file at its minimum size or larger (wordmark 80 px, monogram 16 px on its tile), with clear space of one bar-height.
- Only the six colours and Inter are used. Contrast passes AA.
- You looked at the rendered result, not just the code.
