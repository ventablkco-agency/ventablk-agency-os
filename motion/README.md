# Motion

Everything for ventablk.co films: the standard we hold films to, the 3D component kit, the logo sting, and the
films themselves.

| Folder | What |
|---|---|
| `STANDARD.md` | How we make films: our world, the rules, formats, review, research sources. Read first. |
| `kit/` | 3D components (glass monogram, chrome wordmark, cursor bar, screens, phone, light field, light lines, particles, service objects). Live gallery in `kit/gallery/`. |
| `sting/` | The 2.4 s end sting (the bar reveals ventablk.co), in 9:16 and 16:9. `python3 build.py` rebuilds the HyperFrames projects; the rendered MP4s sit beside it. |
| `ads/` | One folder per agency ad: storyboard, script, notes. Rendered files stay out of Git. |
| `vendor/` | GSAP (for HyperFrames timelines). |

## Tools (on the production machine)

- **HyperFrames** (HTML to video): `npx hyperframes` (or the local plugin CLI).
- **motionmaxxing** review scripts: `look.py` and `lint.mjs`.
- **Kokoro** for the voiceover (on disk; no cloud voice account needed).
- **ffmpeg** for audio mixing, motion blur (`tmix`) and loudness (-14 LUFS).
- The video studio workspace (`~/video-studio`) holds licensed music and SFX that this public repo must not
  redistribute.

## Making a new film

1. Copy `ads/01-agency-launch/STORYBOARD.md` as the start of a new `ads/NN-name/` and write the brief, idea, script and shots.
2. Get the storyboard approved before rendering anything.
3. Build in HyperFrames, using `kit/` for 3D and Inter for type. Draft at 30 fps; review stills against `STANDARD.md`.
4. Make the final: 60 fps, blended to 30, mastered to -14 LUFS, then the gates. Write `NOTE.md`.
