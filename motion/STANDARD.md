# Film standard

How ventablk.co makes films, for itself and for clients. The bar is the launch film of a well-funded AI
company: Gemini, Claude and ChatGPT launches. Read this before writing a storyboard, and check every cut against it.

## What those films actually do

From the studios' own case studies (sources at the end):

- **One visual world, designed first.** Art&Graft built Gemini 2.0's world before any film existed: a dark
  ground, "subtle gradients, field blurs", and a structure of "lines and dots". They delivered a 166-page style
  guide before the 9 hero films. The world is decided first; the films are made inside it.
- **Motion has a job.** Porto Rocha's Gemini motion "initiates exploration, reveals content, and invokes the
  magic". It runs from "singular, heroic demonstrations" to multi-step explorations, as one remixable system.
- **Calm camera, real materials.** The 3D team behind Gemini launch work (Add And Blur, in Cinema 4D) aimed for
  "calm, optimistic camera work and material storytelling" and "quiet confidence". The camera glides and never shakes.
- **Oversized product.** The interface is shown "larger than life", bigger than real.
- **The plain template no longer impresses:** a dark background, floating 3D UI, cursor zooms, swelling music
  and a logo at the end. It is the baseline, not the idea. The idea is what makes people watch.

## Our world (every ventablk.co film)

| | Rule |
|---|---|
| Ground | `aurora` from the 3D kit: mostly black, one slow pool of purple light. Never a flat swatch, never a bright gradient. |
| Materials | Glass (lavender-tinted), chrome, ivory satin, black satin, and light. Nothing else. |
| Light | Poly Haven studio HDRIs, an ivory key and a purple rim. Bloom only on things that are lights. |
| Our one idea | **The bar**: an underline and a typing cursor. It blinks, travels, underlines, writes and becomes the logo. It is the thread through every film. |
| Type | Inter only. Black 900 for the few big words, Medium 500 for captions. Sentence case. Words land at speech rhythm. |
| Colour | The six brand colours (`../brand/BRAND.md`). Purple means one thing per film: "this is the answer". |
| Finish | Film grain 3.5%, soft vignette, a little edge fringe, and motion blur from a high-fps render. |

## The rules

1. **Hook in the first second with spectacle, not a statistic.** Frame 1 already moves. The first 1.5 s show the
   viewer's own problem as an image (for example, a corridor of identical grey websites rushing past). A big
   number on black is a stat slide; never open on one.
2. **Tell a story about us.** Agency films are about ventablk.co: what we make, how it feels to work with us,
   our idea. Client work appears only with the client's written OK, and never as the whole film.
3. **Every beat buys one belief.** Write "Buys: the viewer believes ___" for each beat, or cut the beat.
4. **Narrate.** A voiceover (Kokoro on disk, natural pace about 2.6 words a second), with on-screen words for sound-off viewing.
5. **Show, then say.** A claim is followed by a real 3D object or real screen doing it.
6. **The camera never stops.** Eased glides, push-ins and arcs (never full spins). Mild tilt. Don't move the
   camera and the screen content hard at the same time. Snap every move and cut to the music.
7. **Cut on motion.** A cut lands mid-move; the next shot starts already moving.
8. **One hero per frame.** Big needs small around it.
9. **Sound is half the film:**
   - a real track with a real drop (licensed, credited), with silence just before the hit;
   - a sound on every physical action (click, glass tick, bass hit);
   - the music ducks under the voice;
   - -14 LUFS, true peak -1 dB;
   - **never a whoosh**.
10. **End small and fast.** The bar travels and reveals ventablk.co (`sting/`), then "Link in bio". The end
    holds for 1.4 s at most, then loops cleanly to frame 1.
11. **Nothing invented and shown as real.** No fake stats, clients, reviews or awards. Illustrative designs are
    labelled as concepts in the post caption.

## Formats

- **Reel:** 9:16, 1080×1920, 15 to 20 s. Text stays inside the middle 1080×1420.
- **Cut-downs** of every film: 6 s (hook and end), 15 s, and a 16:9 version.
- **Render:** 60 fps in HyperFrames, blended to 30 fps for motion blur, H.264 at CRF 16.

## How we check a film

Automated gates catch broken files, not dull ones, so checking has two parts.
1. **Scripted checks:** `look.py` and `lint.mjs` (motionmaxxing) and `hyperframes check`. These are the minimum.
2. **The premium test, by eye.** Put 8 stills next to stills from a real launch film. Ask:
   - Does every frame belong in the same world?
   - Is there one hero per frame?
   - Is every frame worth a screenshot?
   - Would someone stop scrolling in the first second?

   If not, it isn't finished. Write the answers in the film's `NOTE.md`.

## Sources

- Art&Graft, Gemini 2.0 visual language: https://artandgraft.com/work/gemini
- Porto Rocha, Gemini identity and motion: https://www.portorocha.com/gemini
- Selim Ari for Add And Blur Studio, Gemini 3D motion: https://www.selimari.com/case/gemini
- Shot structure and lighting for product films: https://www.smoothcapture.app/blog/3d-product-animation-for-apps
- Why the plain template no longer stands out, and the cut-down lengths: https://getleadwave.io/saas-growth-ideas/launch-videos
- Claude brand films (agency Mother, production company Love Song Films): https://www.axios.com/2025/09/18/anthropic-brand-campaign-claude
