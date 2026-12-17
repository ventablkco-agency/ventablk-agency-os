# ventablk.co brand kit

One source for the agency's look in websites, documents, slides and films.
Source of truth: the Figma brand file [`K3jb20BHEWnhASaMyPPYUl`](https://www.figma.com/design/K3jb20BHEWnhASaMyPPYUl). If Figma changes, update this folder.
Client documents in Figma: [`MZRXoiQ4cf1Q8nKB7L23NX`, page "Client documents"](https://www.figma.com/design/MZRXoiQ4cf1Q8nKB7L23NX/?node-id=43-2).

```
brand/
  BRAND.md            this guide
  tokens.css          colours, type, space, motion as CSS variables (imports the font)
  tokens.json         the same values for scripts and video
  fonts/              InterVariable.woff2 (weights 100-900, SIL Open Font License)
  logo/               wordmark, stacked, monogram: -black, -ivory, and currentColor (no suffix)
  icons/              favicon.svg/.ico, 16/32/48 px, apple-touch-icon, 192, 512, maskable
  components/         index.html: every component, live; components.css; preview.png
```

Client documents: [`../documents/`](../documents/README.md). Films: the end sting is in [`../motion/sting/`](../motion/sting/)
(16:9 and 9:16, 2.4 s) and the 3D components in [`../motion/kit/`](../motion/kit/README.md).

## The mark

- **Wordmark** `ventablk.co`: lowercase Inter Black, tracking -0.034em, a solid bar under `.co`.
  It is the default sign-off on everything we own.
- **Stacked** `ventablk / .co`: for square and narrow spaces only.
- **Monogram** `V_`: the v plus the bar. For icons, avatars and tiny spaces, always on a tile:
  black on lavender (default), ivory on black, or black on ivory.
- **The bar is the brand's one idea.** It is an underline and a typing cursor. Use it as the link
  underline, the loading cursor and the sting. Never use it as decoration somewhere it means nothing.

Rules:
- Clear space: one bar-height (x) on every side. x is the height of the bar under `.co`.
- Minimum size: wordmark 80 px or 20 mm wide; monogram 16 px, on its tile.
- Don't stretch, recolour, outline, add shadows, rotate or set the name in another font.
  Don't put the wordmark on a busy photo; put it on a solid black or ivory area instead.
- Use only the exported files in `logo/`. Never retype the wordmark.

## Colour

| Token | Hex | Role |
|---|---|---|
| `--vb-black` Pitch Black | #060606 | Ink, dark grounds, films and social |
| `--vb-ivory` Ivory | #FAF9F5 | Paper, light grounds, text on black |
| `--vb-lavender` Lavender | #E8E0FF | Icon tile, a quiet highlight ground |
| `--vb-purple` Accent Purple | #9E7AFF | One accent per surface: focus rings, a single highlight |
| `--vb-grey` Grey | #D4D1CF | Rules and borders |
| `--vb-mid` Mid | #575759 | Secondary text on ivory |

Contrast, measured: Mid on Ivory 6.8:1 and Black on Lavender 16:1 both pass. Purple on Ivory is
only 2.98:1, so purple never carries text on a light ground; on Black it is 6.45:1.
Documents and paper are ivory/white with black ink, because they print without wasting toner.
Films and social posts are black with ivory.

## Type

Inter only, four weights:

| Use | Weight |
|---|---|
| Wordmark and display headlines | Black 900 |
| Headings, totals | Bold 700 |
| Labels, buttons | Medium 500 |
| Body | Regular 400 |

Use sentence case everywhere. Avoid spaced-out capitals (the Figma boards use them; client-facing
work does not). Scale 1.25, 16 px base, body line height 1.55.

## Voice

- **Tagline (default):** "Creative digital agency". This is the one in the brand file. Use it until
  you choose another, then change it here only.
- Plain words that say what a client gets: more patients find you, more patients trust you.
- Use no slogans or hype, and never promise rankings or results we can't control.

## Client work

Client sites, posters and films use the client's own brand and fonts. Ventablk appears only as a
small credit line, "Made by ventablk.co", in the client's text colour, and as the 2.4 s sting at the
very end of agency showreels (not on client ads).

## Social and video

- Post 4:5 at 1080 x 1350, with an 80 px safe margin.
- Story or reel 9:16 at 1080 x 1920, with text inside the middle 1080 x 1420 (keep 250 px clear
  at the top and bottom).
- Captions sit in a black box with ivory Inter Bold text, two lines at most, above the bottom safe
  area. For Kannada captions, use the client's Kannada font.
- Lower third: name in Bold, role in Regular, ivory on black bars, bottom-left.
- End sting: the bar blinks once, travels right, reveals the name and lands under `.co`
  with a soft click. Never use a whoosh.

## Web

Use `tokens.css` and `components/components.css` (prefix `vb-`). The buttons are pill-shaped:
black is primary, outline is secondary. Links take the bar as their underline. The focus ring
is purple. Favicons are in `icons/`:

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```
