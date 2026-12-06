# Spiral Engineering animation handoff

Read [AGENTS.md](AGENTS.md) for the implementation contract. This file records the current implementation and the decisions made during review, so a new chat can continue from the workspace. Use the current source for exact coordinates and timing.

## Current checkpoint

- The static portfolio and Hero effects are implemented in Next.js, React and Tailwind CSS. The latest change removed the drill lift after the owner spotted a visible gap at its base. The updated browser preview is still awaiting the owner's visual review.
- Use the current portfolio as the composition reference. Keep live HTML text and buttons.
- The section order is Hero, experience, Selected Work, Engineering Toolkit, My Approach and Contact. Hero, Selected Work, Engineering Toolkit, My Approach and Contact have continuous decorative motion, with a pause control in each section.

## Reusable motion

- Animate the smallest necessary region. Keep facial features, anatomy, props and scenery fixed unless the intended effect explicitly moves them. Do not generate full-character or full-scene replacements to animate a local detail.
- [LayeredMotionImage](common/portfolio/layered-motion-image.tsx) uses the same responsive WebP for the still layer and each masked moving layer. The feature supplies the clip, feathered overlap or still cutout, anchor and optional timing. Keep anchors in the illustration's coordinate system and overlap inside the moving material so the join stays attached. The common wind keyframes stretch and skew only the clipped pixels and return to the resting pose.
- [MotionControl](common/portfolio/motion-control.tsx) and [scene-motion.ts](common/portfolio/scene-motion.ts) manage an ancestor marked `data-motion-scene`. CSS effects share `--scene-motion-play-state`. Playback pauses on demand, offscreen and in hidden tabs. Reduced-motion mode shows the resting pose. Images inside `data-motion-atlas` are decoded before playback. Mark effects ready only after successful decode and keep the original poster on failure.
- [WindCloud](common/portfolio/view.tsx) shares the cloud animation across Hero, Selected Work and Engineering Toolkit. The [shared keyframes](common/portfolio/wind-cloud.module.css) stretch and compress each cloud cluster around its own center and allow an optional horizontal drift. Keep the masks, placement and timing with the feature.
- [globals.css](app/globals.css) defines each scene's isolated layers. Distant mountains use `z-index: 1`, clouds `2`, scene artwork `3`, foreground mountains `5`, and semantic content `6`. Local masks and overlays sit in their object container. Decorative elements use `aria-hidden` and do not intercept clicks.

## Worked examples for new effects

### Simple animation — Hero cape

Use this approach when a small stretch and skew of existing pixels can create the motion. The Hero cape reuses the portrait WebP on the same responsive canvas for both the still and moving layers.

1. In [portrait.tsx](features/hero/portrait.tsx), clip the moving copy to the free edge of the cape and place its transform origin at the shoulder in portrait coordinates. Feather the still layer across a small overlap inside the cape to hide the join during the gust.
2. Reuse [LayeredMotionImage](common/portfolio/layered-motion-image.tsx) and its [shared wind keyframes](common/portfolio/layered-motion-image.module.css). The cape stretches, recoils and returns to rest over 5.4 s. The tie and hair demonstrate gentler motion with their own anchors and durations.
3. Check the resting pose, peak gust and return at each target width. Watch for a gap at the shoulder, exposed bitmap edges and movement outside the intended material.

### Complex animation — Hero drill

Use this approach when the visible texture changes from frame to frame. The complete frame-00 illustration supplies the drill silhouette, tip, reflected glow and rock junction throughout the loop.

1. In [build-drill-atlas.cjs](source/sprites/build-drill-atlas.cjs), use the measured tip, base and radius of each prototype frame to align the rotating texture to the resting spindle. Feather the patch inside the silhouette and pack the patches into ten equal cells with a shared origin.
2. Mount the atlas over the poster in [effects.tsx](features/hero/effects.tsx). Use the [CSS timing and masks](features/hero/effects.module.css) to step through the cells at 10 fps during the spin, fade the patch in and out, and shake the poster and overlay together by roughly 1–2 px. The shared scene control keeps the poster visible while the atlas decodes or if loading fails.
3. Check the frame cadence and the return to rest. Inspect the spindle edge and rock junction during the entire spin and shake. The latest revision removed the upward lift after it exposed a gap at the base.

## Hero effects

| Effect | Implementation and decisions |
| --- | --- |
| Cape, tie and hair | [portrait.tsx](features/hero/portrait.tsx) owns the cutouts and anchors on the existing `/assets/illustrations/hero-portrait.webp`. The cape follows the approved soft stretch-and-release effect inspired by animated Convene artwork. Its loop is 5.4 s. The tie uses 3.6 s, the hair 4.8 s, both with gentler motion. Keep the collar, knot, roots and face still. |
| Mecha and eyes | [view.module.css](features/hero/view.module.css) fades the enlarged static mecha with an elliptical mask that hides the cut right shoulder and lower edge. Keep that mask. [effects.module.css](features/hero/effects.module.css) pulses only the two eye masks over a 4.1 s loop. |
| Drill and mountain | [effects.tsx](features/hero/effects.tsx) always shows the complete frame-00 illustration. The rotating overlay fades into the interior of the spindle, and the intact assembly shudders by roughly 1–2 px during the spin. The drill repeats every 4 s with a 10 fps texture update during the spin. Preserve the edge, base and glow of the original illustration. Avoid reintroducing a lift or a polygon cut through the rock. |
| Glasses | The light sweeps right to left within the two lens masks, gaining speed, followed by restrained sparks. The loop is 6 s. The underlying portrait stays fixed. See [effects.module.css](features/hero/effects.module.css). |

### Drill asset

The [animation manifest](animation-manifest.json) lists the still posters. The drill generator uses all ten 396 × 396 WebP source frames from `public/assets/animations/drill/` to build the overlay. The overlay uses ten registered, equal-sized cells in `public/assets/animations/drill-spin.webp` (1440 × 142, about 33 KiB) and CSS steps at 10 fps during the spin. Regenerate it with `node source/sprites/build-drill-atlas.cjs`. Its frame guides are kept in [the generator](source/sprites/build-drill-atlas.cjs). Preserve the common registration across frames. The overlay fades out near the tip, around the spindle edges and before the rock junction.

## Engineering Toolkit effects

- [view.tsx](features/toolkit/view.tsx) uses a static radar poster and ten red lights placed on its rim in the original 396 × 396 coordinates. Their opacity pulses sequentially clockwise over 2.8 s. The two moving clouds sit behind the dish in a band that stays clear of the toolkit labels. Both effects use the shared pause and reduced-motion behavior.

## My Approach effects

- [approach.webp](public/assets/illustrations/approach.webp) supplies the original landscape and drill. [approach-character-clean.webp](public/assets/illustrations/approach-character-clean.webp) covers the original cape with the green-suited figure, visible white cuffs and clean sky.
- [approach-cape-fabric.webp](public/assets/illustrations/approach-cape-fabric.webp) supplies the cape fabric on the same canvas. [view.tsx](features/approach/view.tsx) feathers the fixed overlap and anchors the shared wind effect at the shoulder. The wind and drill have independent loops and share the scene's pause control.
- [build-approach-drill-atlas.cjs](source/sprites/build-approach-drill-atlas.cjs) packs ten patches of the rotating spindle and shifting ridge. The shared [ridge outline](features/approach/ridge-outline.json) cuts the moving area out of the poster once the atlas is ready. Each frame covers the cutout, moves the ridge silhouette with its texture, and blends into the fixed clouds and flanks. [view.module.css](features/approach/view.module.css) plays the atlas in a continuous 1 s loop at 10 fps.
- The large and small white rings have moving highlights masked where they pass behind the drill. Six separate `WindCloud` overlays deform gently, including the small one above the cape. All moving layers use the same scene controls.

## Contact effects

- [Contact](features/contact/view.tsx) keeps the text over dark sky. Three rows of [contact-cloud-bank.webp](public/assets/backgrounds/contact-cloud-bank.webp) sit 40 px apart and drift right in independent 48 s, 59 s and 54 s loops. The middle and lowest rows start at different points in their loops. The repeated tiles have transparent ends. Three additional clouds deform along the foreground ridge. All loops use the shared pause and reduced-motion behavior.
- The Contact star field has more stars near the upper boundary, with longer intervals toward the clouds. Tiny white dots show a four-point glint in white, gold or blue, and remain static in reduced-motion mode.

## Remaining work when requested

- **Selected Work:** animate the glow on separate project-emblem overlays. Keep the artwork fixed relative to each card and provide an equivalent keyboard-focus state where the card has a real action. STO currently has a verified repository link.

## Run and verify

- Run `npm run dev` in a normal terminal and open `http://localhost:3000`. Run `npm run build` and `npm run typecheck` to verify changes. Both passed after the latest drill revision.
- The current self-contained review file is `out/portfolio-preview.html`. It includes inline playback logic and can be opened in a browser without a server. `out/` is ignored. The exporter was a temporary helper at `/tmp/spiral-offline-preview.py`; use the dev server if the file or helper is absent. The previous sandbox blocked binding to port 3000.
- Geometry, generated markup, and playback logic have been checked. The latest drill composite was inspected at several frames. Full browser profiling and cross-browser checks remain open. Check 1920, 1440 and 1280 widths, pause/resume, reduced motion, seams, 10 fps cadence and visible flicker before calling an effect final.
