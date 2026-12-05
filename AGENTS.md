# Spiral Engineering — implementation contract

Build an English desktop-first personal portfolio for Alexey Babanov, backend-oriented full-stack engineer. Next.js + React + Tailwind CSS. Use existing repository conventions; prefer CSS animations and IntersectionObserver, optionally Motion only for orchestration. No WebGL required. Preserve the approved anime-inspired cel-shaded teal/red/cream visual direction; no forest, no glassmorphism. Do not use the screenshot as a page background or bake text into images.

## Live development

The owner reviews changes live on the running Next.js dev server. For routine edits, save the source files and let Fast Refresh apply the changes. Start or restart the dev server, run a production build, or regenerate the offline HTML preview only when the owner requests it.

## Layout
- Use the approved composition in the current portfolio as the visual reference.
- At 1920 CSS px, centered semantic content width exactly 1440 px, 240 px side margins. Fluid below this: width min(1440px, calc(100% - 64px)); decorative layers may be full bleed. 12 columns, 24px gutters, 98px columns at 1440px. Header 88px. Use 8px spacing scale; section gaps 96–120px, allow 160px for major visual breaks. Hero 720–840px minimum at desktop, 7/5 or 6/6 split. Do not compress everything into one screen. Avoid overlapping text and artwork.
- H1 64–72px, H2 40–48px, H3 24–32px, body 18px, meta 14–16px. Body line height 1.5–1.7; long text 60–70ch max. Bold angular display face, legible sans body; verify font licenses. Colors from approved illustration: deep teal, cream, red accents, green energy. Keep text contrast WCAG AA.
- Order: header, hero + compact competence/experience strip, selected work, engineering toolkit, my approach, contact. Keep generous whitespace and concise English copy.
- Hero: “Building software. Thinking in systems.” Backend-oriented Full-Stack Engineer. Clojure / Go / React / PostgreSQL. CTA Explore my work, About me. Warsaw, Poland if still accurate.
- Projects: Alkona healthcare information system (regional healthcare, business logic and integrations); STO automotive service management (Go, microservices; university project, not confirmed production); FAQ employee onboarding / knowledge platform (React, Next.js, Elasticsearch). Distinct illustrations, angled cards, real text and links. Do not invent metrics, tech assignments, or production status. Confirm years of experience before publishing: About and employment dates previously differed.
- Toolkit: Clojure, Go, React, Next.js, PostgreSQL, Elasticsearch, C#/.NET, microservices, FP, system design. Approach: simplicity, composability, maintainability. Contact: LinkedIn, GitHub, Telegram, Email, Upwork; no phone. LinkedIn https://www.linkedin.com/in/alexey-dust-a082b8451/ ; remaining contact URLs require owner verification. Do not invent links.

## Implementation / animations

Read [ANIMATION-HANDOFF.md](ANIMATION-HANDOFF.md) for the current animation checkpoint, shared components, asset workflow and remaining validation.

Animate only the part that moves. Keep the approved character, props and scenery as static artwork. For a cape effect, extract the cape into its own transparent layer and animate only that layer. Keep its shoulder attachment fixed in the same scene coordinates across all frames. Fill the area behind the cape once on a static layer so its movement can reveal it. Apply the same rule to hair, eyes and glasses highlights. Never generate full-character or full-scene replacement frames for a local effect, including when adapting the supplied prototypes.

For soft wind on a still illustration, reuse `LayeredMotionImage` from `common/portfolio`. Place its two layers on the same canvas and use the same source image and responsive sizes. Clip the moving layer to the free edge and feather the static mask across a small overlap inside the moving material so the join stays attached. Keep the masks, anchor and placement with the feature. Use the shared CSS wind loop to stretch and skew only the clipped layer, returning to the resting pose at the end of the loop. Check the full sweep for exposed bitmap boundaries. Use a scene with `data-motion-scene` and the shared `MotionControl` for pause, visibility and reduced motion. Other CSS effects can use the same `--scene-motion-play-state` without inheriting the wind keyframes.

`animation-manifest.json` lists the static WebP posters for the mecha, drill and radar. The hero drill atlas generator reads all ten WebP source frames in `public/assets/animations/drill/`. Keep the source frames on the same 396 × 396 canvas so the generator can register them.

Use a reusable client-side FrameSequence with fixed aspect ratio, absolute positioning, visibility gating via IntersectionObserver, page visibility pause and prefers-reduced-motion. Preload/decode all frames for the active sequence before starting; keep frame 00 visible until ready. Use a single shared animation clock or CSS steps with a correctly repacked atlas; do not set React state every frame for the whole page. For discrete files, use preloaded Image objects and a local canvas or image layer swap; calculate index floor(elapsed/100)%10. No ping-pong on already A→B→A sequences. Inspect wrap transition for duplicates/jumps. Keep stationary anatomy and rocks aligned; current assets are concept prototypes with possible frame-to-frame drift and alpha fringes. Clean/register before production; use only local animated patches where possible.

| Section | Motion | Implementation |
|---|---|---|
| Hero | Robot eyes pulse | Keep the mecha illustration fixed. Isolate glow masks for the eyes, anchor them to the lenses, and pulse only the masks over the 4.1-second loop. |
| Hero | Drill spins in place and the mountain shudders | Keep the complete resting illustration visible. Register the rotating texture in a 10 fps atlas and feather it inside the spindle silhouette. Add a slight shake to the intact assembly during the spin so the spindle stays attached to the mountain. |
| Hero | Cape, tie and hair in wind | Use the shared CSS deformation on separate masks for the free fabric and hair tips. Anchor the cape at the shoulder, the tie near the knot and the hair near the scalp. Keep tie and hair motion gentler than the cape. Use 10 fps for frame-based loops. |
| Hero | Anime glasses glint | CSS/SVG clipped highlight over lens, brief sweep every 5–9s; no full face redraw |
| Projects | Hover enlarge and symbol glow | CSS transform scale(1.03), 200–300ms. Give each project emblem a separate transparent overlay anchored to the card illustration. Animate only the emblem glow with opacity. Keep the illustration fixed relative to the card during the glow. Provide a keyboard focus equivalent and preserve layout dimensions. |
| Toolkit | Radar red lights travel around rim | radar prototype or static radar with SVG ellipse/path and sequential opacity of red points, 1.5–3s loop |
| Approach | Cape waves A→B→A | Extract the cape into a transparent layer and animate only that layer at 10 fps with a fixed shoulder anchor. Keep the figure, rocks and background static. |
| Contact | Clouds drift right continuously | independent cloud layer, two identical tiles on a track, CSS linear transform from translateX(-50%) to translateX(0), 35–60s; each tile same width, track exactly 2× tile width, overflow hidden. Keep sky/space behind, mountains in front, text above all. Check tile seam and fade/retouch edges if necessary; current cloud image not certified seamless. |

Layer order: sky/space, distant mountains, clouds (or per scene depth), static mecha/character/props, localized animated overlays, foreground rocks, semantic UI. Set pointer-events:none on decoration, aria-hidden=true. Use opacity/transform for smooth effects; reserve layout dimensions. Provide visible pause control for continuous decorative motion, and disable loops for reduced-motion preference. No fast flashes; keep glints subtle.

## Performance and acceptance
- Load hero static art first; lazy load lower sections and frame sequences near viewport (e.g. rootMargin 200px). Pause offscreen and in hidden tabs; no per-frame network requests. Prefer WebP with alpha, SVG for masks and simple effects; use appropriately sized sources, not tiny upscaled art. Measure actual memory, network and rendering cost; initial animation budget target <= 500 KB compressed, total deferred animation budget target <= 2 MB, optimize further if exceeded. Current lossless prototype assets may exceed budgets.
- Check 1920, 1440, 1280 widths; no horizontal overflow; keyboard navigation, reduced motion and pause control; test Chrome/Firefox/Safari. Verify 10 fps cadence, wrap, no visible seams or jitter. Aim for smooth scrolling and no layout shifts; run Lighthouse and browser profiler rather than claiming performance in advance.
- Work in stages: static layout first, then separated artwork, then hero animation, cards, radar, approach, clouds, final audit. Keep changes reviewable. If a necessary asset is missing, use a clearly labeled local placeholder and report it, don't silently substitute a different design.
