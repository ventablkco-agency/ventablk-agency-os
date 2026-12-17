# ventablk.co 3D kit

Real-time 3D components for our films, built on Three.js (r186, MIT, vendored), with no build step.
Every frame is a pure function of time, so a HyperFrames render is the same on every machine and every run.

**See them live:** open `gallery/index.html` through any web server, or on GitHub Pages at
`https://ventablkco-agency.github.io/ventablk-agency-os/motion/kit/gallery/`. Stills are in `gallery/previews/`.

![kit preview](gallery/preview.jpg)

## Components

| Component | File | What it is | Main params |
|---|---|---|---|
| `monogram` | `components/brand.js` | The V_ mark, extruded. Glass, chrome, ivory or black. The bar is separate and can glow. | `rotation, scale, glow, barOffset, barScaleX` |
| `wordmark` | `components/brand.js` | `ventablk.co` extruded, with a reveal that rides the bar (the 3D sting). | `reveal, barX, glow` |
| `cursorBar` | `components/brand.js` | The bar as a light object: blinks, stretches, leaves a light streak. | `length, blink, glow, trail` |
| `panel` | `components/screens.js` | A floating screen behind glass. Shows any image (website, app, card) and can scroll it. | `scroll, opacity, brightness` |
| `phone` | `components/screens.js` | A generic modern phone (no brand) with any screen image. | `scroll` |
| `screenWall` | `components/screens.js` | Many panels on a curved wall that can collapse into a stack. | `spread, scroll` |
| `aurora` | `components/atmosphere.js` | The ground: black with a slow purple light pool. | `time, intensity, center, lavender` |
| `lightLines` | `components/atmosphere.js` | Lines of light drawing themselves through space. | `progress, head, intensity` |
| `particles` | `components/atmosphere.js` | A swarm that gathers into the monogram, the wordmark or any SVG. | `assemble, time, drift` |
| `glyph` | `components/glyphs.js` | One object per service: `website`, `search`, `brand`, `motion`, `care`. | `time, glow` |

The materials are `glass`, `chrome`, `ivory`, `black`, `lavender` and `light` (`material()` in `vb3d.js`).
Lighting comes from three CC0 studio HDRIs in `assets/env/` (see `CREDITS.md`).

## Use in a HyperFrames scene

```html
<canvas id="gl" width="1080" height="1920" style="position:absolute;inset:0;width:100%;height:100%"></canvas>
<script type="module">
  import { createStage, bindHyperFrames, key } from './kit/vb3d.js';
  import { monogram } from './kit/components/brand.js';
  import { aurora } from './kit/components/atmosphere.js';

  const stage = await createStage(document.getElementById('gl'), { env: 'studio', bloom: true });
  const ground = stage.add(await aurora(stage));
  const mark = stage.add(await monogram(stage, { material: 'glass' }));

  bindHyperFrames(stage, (t) => {
    ground.set({ time: t });
    mark.set({ scale: key(t, [[0, 2.2], [1.2, 0.85, 'land']]), rotation: [0, key(t, [[0, -1.2], [3, 0.2, 'expoOut']]), 0] });
    return { camera: [0, 0, key(t, [[0, 10], [6, 9, 'sineInOut']])] };
  });
</script>
```

Copy or symlink `motion/kit` into the film folder as `kit/`. The logo files are read from `../../brand/logo/`
relative to the kit, so keep the kit inside this repo or copy `brand/logo` next to it.

## Rules for shots

- `shot(t)` sets everything it needs on every call: params are absolute, never "add to last frame".
- Time helpers: `key(t, [[t0, v0], [t1, v1, 'land']])`, `u(t, t0, t1, ease)`, `pulse(t, c, w)`, `rng(seed)`.
- Eases: `land` (arrivals: fast in, long settle), `leave` (exits), `expoInOut` (bar travel), `sineInOut` (camera drift).
- The shot returns the camera and the post settings: `{ camera, target, fov, roll, focus, bloom, exposure }`.
- Speed: SwiftShader (no GPU) draws a 1080×1920 frame with glass and bloom in about 2 to 3 s. A 15 s film at
  60 fps takes about 40 minutes. Draft at 30 fps.

## Add a component

Write a factory `async function thing(stage, opts) { …; return part(object3d, defaults, apply) }` in `components/`.
`apply(params, object)` must set every visible property from `params`. Then add a demo to `gallery/index.html`,
shoot it, and add its still to `gallery/previews/`.
