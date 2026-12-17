---
name: ventablk-motion
description: Use for any ventablk.co film (an agency ad, reel, launch film, sting, social animation, or a client launch film). Sets the premium standard (AI-company launch films), the 3D kit, the storyboard-first process and the review that decides when a film is finished.
---

# Films

Read `motion/STANDARD.md` in full before planning. The bar to clear is a launch film by Gemini, Claude or ChatGPT.

## Process

1. **Brief and idea first.** Copy `motion/ads/01-agency-launch/STORYBOARD.md` as the format. Write:
   - the one belief the film should leave;
   - the idea (it must use something only this brand has; for us, the bar);
   - the voiceover script;
   - a shot table where every beat says what it makes the viewer believe.
2. **Get the storyboard approved** before rendering anything.
3. **Build in HyperFrames:**
   - 3D from `motion/kit` (glass monogram, chrome wordmark, cursor bar, screens, phone, light field, light lines, particles, service objects);
   - type in Inter on an HTML layer above the canvas;
   - end on the sting in `motion/sting`.
4. **Sound:**
   - a licensed track with a real drop, with silence before the hit;
   - an SFX on every physical action;
   - Kokoro voiceover, with the music ducked under it;
   - -14 LUFS, and never a whoosh.
5. **Review:**
   - run the scripted gates (`look.py`, `lint.mjs`, `hyperframes check`);
   - do the premium test: 8 stills beside stills from a real AI launch film, judged by eye, with the answers in `NOTE.md`.
6. **Deliver:** a 30 fps draft for the owner first, then the final at 60 fps blended to 30, plus the cut-downs.

## Hard rules

- An agency ad is about ventablk.co. Client work appears only with the client's written OK.
- The hook is a moving image of the viewer's problem in the first second, never a statistic on black.
- No invented stats, clients or reviews. Illustrative designs are labelled as concepts in the caption.
- Assets from the internet must carry a licence that allows commercial video use, recorded in the film's
  `CREDITS.md`. Don't commit Pixabay or other "no standalone redistribution" files to this public repo.
