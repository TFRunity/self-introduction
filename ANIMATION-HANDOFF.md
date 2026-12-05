# Spiral Engineering animation handoff

Read [AGENTS.md](AGENTS.md) for the implementation contract. This file records the current implementation and the decisions made during review, so a new chat can continue from the workspace. Use the current source for exact coordinates and timing.

## Current checkpoint

- The static portfolio and Hero effects are implemented in Next.js, React and Tailwind CSS. The latest change removed the drill lift after the owner spotted a visible gap at its base. The updated browser preview is still awaiting the owner's visual review.
- The visual target is [approved-layout.png](reference/approved-layout.png). The Russian-named PNG under `source/sprites/` is byte-identical. Use the artwork as a composition reference. Keep live HTML text and buttons.
- The section order is Hero, experience, Selected Work, Engineering Toolkit, My Approach and Contact. Hero is the only section with continuous motion.

## Reusable motion

- Animate the smallest necessary region. Keep facial features, anatomy, props and scenery fixed unless the intended effect explicitly moves them. Do not generate full-character or full-scene replacements to animate a local detail.
- [LayeredMotionImage](common/portfolio/layered-motion-image.tsx) uses the same responsive WebP for the still layer and each masked moving layer. The feature supplies the clip, feathered overlap or still cutout, anchor and optional timing. Keep anchors in the illustration's coordinate system and overlap inside the moving material so the join stays attached. The common wind keyframes stretch and skew only the clipped pixels and return to the resting pose.
- [MotionControl](common/portfolio/motion-control.tsx) and [scene-motion.ts](common/portfolio/scene-motion.ts) manage an ancestor marked `data-motion-scene`. CSS effects share `--scene-motion-play-state`. Playback pauses on demand, offscreen and in hidden tabs. Reduced-motion mode shows the resting pose. Images inside `data-motion-atlas` are decoded before playback. Mark effects ready only after successful decode and keep the original poster on failure.
- [globals.css](app/globals.css) defines each scene's isolated layers. Distant mountains use `z-index: 1`, clouds `2`, scene artwork `3`, foreground mountains `5`, and semantic content `6`. Local masks and overlays sit in their object container. Decorative elements use `aria-hidden` and do not intercept clicks.

## Hero effects

| Effect | Implementation and decisions |
| --- | --- |
| Cape, tie and hair | [portrait.tsx](features/hero/portrait.tsx) owns the cutouts and anchors on the existing `/assets/illustrations/hero-portrait.webp`. The cape follows the approved soft stretch-and-release effect inspired by animated Convene artwork. Its loop is 5.4 s. The tie uses 4.8 s, the hair 6.3 s, both with gentler motion. Keep the collar, knot, roots and face still. |
| Mecha and eyes | [view.module.css](features/hero/view.module.css) fades the enlarged static mecha with an elliptical mask that hides the cut right shoulder and lower edge. Keep that mask. [effects.module.css](features/hero/effects.module.css) pulses only the two eye masks over a 5.4 s loop. |
| Drill and mountain | [effects.tsx](features/hero/effects.tsx) always shows the complete frame-00 illustration. The rotating overlay fades into the interior of the spindle, and the intact assembly shudders by roughly 1–2 px during the spin. The drill stays attached to the mountain throughout. Preserve the edge, base and glow of the original illustration. Avoid reintroducing a lift or a polygon cut through the rock. |
| Glasses | The light sweeps right to left within the two lens masks, gaining speed, followed by restrained sparks. The loop is 8.1 s. The underlying portrait stays fixed. See [effects.module.css](features/hero/effects.module.css). |

### Drill asset

The original sequences are documented in [animation-manifest.json](animation-manifest.json). They are concept prototypes on fixed 396 × 396 canvases and include scenery that can drift. The drill overlay uses ten registered, equal-sized cells in `public/assets/animations/drill-spin.webp` (1440 × 142, about 33 KiB) and CSS steps at 10 fps during the spin. Regenerate it with `node source/sprites/build-drill-atlas.cjs`. Its frame guides are kept in [the generator](source/sprites/build-drill-atlas.cjs). Preserve the common registration across frames. The overlay fades out near the tip, around the spindle edges and before the rock junction.

## Remaining work when requested

- **Selected Work:** animate the glow on separate project-emblem overlays. Keep the artwork fixed relative to each card and provide an equivalent keyboard-focus state where the card has a real action. STO currently has a verified repository link.
- **Engineering Toolkit:** isolate or draw the red rim lights on a fixed radar. The current radar image is a static prototype frame.
- **My Approach:** separate the cape from the current composite landscape and anchor it at the shoulder. Keep the figure, rocks and background stationary. The supplied full-scene cape frames are a motion reference.
- **Contact:** animate the existing two-tile cloud track from `translateX(-50%)` to `translateX(0)` over 35–60 s. Inspect and fix the tile seam before enabling the loop. The foreground ridge belongs above the clouds.

## Run and verify

- Run `npm run dev` in a normal terminal and open `http://localhost:3000`. Run `npm run build` and `npm run typecheck` to verify changes. Both passed after the latest drill revision.
- The current self-contained review file is `out/portfolio-preview.html`. It includes inline playback logic and can be opened in a browser without a server. `out/` is ignored. The exporter was a temporary helper at `/tmp/spiral-offline-preview.py`; use the dev server if the file or helper is absent. The previous sandbox blocked binding to port 3000.
- Geometry, generated markup, and playback logic have been checked. The latest drill composite was inspected at several frames. Full browser profiling and cross-browser checks remain open. Check 1920, 1440 and 1280 widths, pause/resume, reduced motion, seams, 10 fps cadence and visible flicker before calling an effect final.
