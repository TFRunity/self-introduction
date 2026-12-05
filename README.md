# Spiral Engineering — handoff for Codex

1. Extract this archive into a working directory. Read AGENTS.md first.
2. Use reference/approved-layout.png as visual direction. Copy public/assets into your Next.js repository. Preserve source/ separately as editable reference material.
3. See animation-manifest.json for the frame paths and timing. Each animation has 10 separate alpha WebP files, numbered 00–09. The cloud strip is a single alpha WebP.
4. Start with static layout and only then attach animations. No complete application is included.

## Asset status
Five generated sequences are included: hero cape, robot eyes, drill, radar, approach cape. These are **prototype** sprites, not exact pixel-extracted overlays from the approved design. Some redraw stationary objects, and alignment, transparency edges, exact visual matching, and loop continuity need manual review. The hero cape is full-body and must not replace the approved close-up portrait without adjustment. The original sprite sheets are retained for repair. The clouds are not guaranteed seamless.

The approved layout is a flattened reference for composition. The static preview uses standalone illustrations and live HTML copy. No contact URLs beyond confirmed LinkedIn are supplied. The project illustrations show each domain as concept artwork.

The artwork in the original handoff was previously generated concept art. Before publishing, verify permissions for any recognizable franchise assets and prefer original mecha motifs.

## Static preview

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The App Router entry is in `app/`. Page sections live in `features/<section>/view.tsx`, reusable UI lives in `components/ui/`, and shared decorative image markup lives in `common/portfolio/`. This follows the organization of STO's `frontend/web`. Typography uses system fonts during layout review. The preview metadata opts out of indexing.

| Scene | Static review | Still needed |
| --- | --- | --- |
| Hero | Close-up portrait with independently masked cape, tie, hair and lenses. The mecha uses local eye glows. The drill spins in place using a registered 10-frame WebP atlas while the mountain shudders slightly. | Final artwork cleanup and browser profiling |
| Selected work | Three standalone project illustrations in angled cards | Independent emblem masks for glow |
| Toolkit | One radar prototype frame and a separate foreground ridge | Clean radar plate and separate lights |
| My Approach | Text-free static landscape with figure on the ridge, drill and wind trails, plus a separate foreground ridge | Separate character, cape and the rock directly beneath the figure |
| Contact | Independent cloud track and transparent red-rock foreground ridge | Cloud seam check |

The six files in `public/assets/illustrations/` were made using built-in ImageGen with `reference/approved-layout.png` as the visual reference. The asset prompts requested a transparent waist-up portrait with glasses and a red cape, a regional hospital with a red cross, a repair garage with a wrench, a mountain observatory with an open book, the My Approach figure overlooking the illuminated drill, and a transparent red-rock foreground ridge. The project and landscape prompts specified standalone cel-shaded artwork without interface elements or text.

Each scene isolates its layer order. Distant mountains use `z-index: 1`, clouds use `2`, scene artwork uses `3`, foreground mountains use `5`, and text and controls use `6`. The transparent mountain ridge is shared by Hero, Toolkit, My Approach and Contact. The rocks in Selected Work are part of the individual project illustrations.

The Hero portrait uses the shared `LayeredMotionImage` in `common/portfolio`. The feature supplies masks, anchors and timing for the cape, tie and hair. All four layers share the portrait URL. The eye glow, drill and glasses use the same scene playback state. Motion pauses on request, offscreen and in hidden tabs, and reduced-motion mode shows the resting pose.

The drill atlas is rebuilt with `node source/sprites/build-drill-atlas.cjs`. Its ten equal cells fade into the interior of the spindle. The resting artwork supplies the intact mountain and drill silhouette throughout the cycle, including during decoding or if the atlas fails to load.

LinkedIn uses the verified contact URL. The STO card points to the repository identified by the owner. Verify the remaining contact and project links, location, and dated experience claims before publishing.

## Implementation stages

1. Review the static page and establish a browser performance baseline.
2. Replace the labeled placeholders and prototype frames with the approved static illustrations and separate animation layers.
3. Add hero eye and lens effects, drill rotation, and the localized cape and hair loops.
4. Add project card hover and keyboard-focus effects, then radar lights, the approach cape and footer cloud drift.
5. Verify pause, reduced motion, keyboard navigation, responsive layout, and loop seams in Chrome, Firefox and Safari. Record Lighthouse and browser profiles, comparing each animation with the static baseline.

The handoff contains 50 alpha WebP frames on 396 × 396 canvases and a 2172 × 724 alpha WebP cloud strip. The raw sequences total 5,336,076 bytes and the cloud strip adds 328,796 bytes. Localize and optimize the effects before using them within the 500 KB initial and 2 MB deferred animation budgets. For discrete sequences, use a shared clock, decode all frames before playback, gate playback by visibility, and check registration and the frame 09 → 00 transition in the browser.
