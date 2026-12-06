# Spiral Engineering

### Personal portfolio for Alexey Babanov, backend-oriented full-stack engineer

The site presents selected work in healthcare systems, automotive service management, and employee onboarding. Each section renders as HTML, with animated illustration layers behind the content.

## Features

- The home route uses the browser language or the visitor’s saved choice. The header switcher links to the English and Russian pages at `/en` and `/ru`.
- Project summaries cover the problem each project addresses and the engineering work behind it. The STO card links to the [Go and Next.js repository](https://github.com/TFRunity/sto).
- Each animated section has a keyboard-accessible pause control. Playback also follows the system's reduced-motion preference.
- The hero drill keeps its resting illustration visible while its animation atlas loads. The same illustration serves as the fallback if decoding fails.

## Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)

## Architecture

| Module | Responsibility |
| --- | --- |
| [App Router](app/) | Serves the home and localized routes and delegates to the portfolio composition |
| [Features](features/) | Own section content, layout, and scene-specific CSS |
| [Shared portfolio components](common/portfolio/) | Render illustration layers and manage motion playback |
| [UI components](components/ui/) | Provide reusable links, headings, and icons |
| [Atlas generators](source/sprites/) | Turn source artwork into WebP overlays as a separate development step |

### Motion playback

The page and section markup use Server Components. The client-side motion control observes scene visibility with `IntersectionObserver`, listens for tab visibility and motion preference changes, and writes the playback state to the scene element. CSS reads that state and advances the animation without a React render per frame. Unmounting disconnects the observer and removes the event listeners. [Motion control](common/portfolio/motion-control.tsx) · [Playback lifecycle](common/portfolio/scene-motion.ts)

### Layered artwork

The hero's cape, tie, and hair reuse the same portrait on aligned layers. Each movable area has a clip and an anchor, so its free edge can move while the attachment stays in place. The drill uses a different technique because the spindle texture changes between frames. The generator aligns ten frames to the resting silhouette and packs feathered patches into one atlas. CSS steps through the cells at 10 fps during the spin. [Portrait layers](features/hero/portrait.tsx) · [Drill generator](source/sprites/build-drill-atlas.cjs) · [Drill playback](features/hero/effects.module.css)

## Local Setup

Use Node.js 20.9 or newer and npm. The portfolio runs with the assets in this repository.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Verification

Run the TypeScript check and production build from the repository root.

```sh
npm run typecheck
npm run build
```

For changes to motion, check keyboard navigation and the pause control, then try scrolling a scene out of view, switching tabs, and enabling reduced motion. For changes to the drill, block the atlas request in DevTools and confirm that the resting illustration stays visible. Full browser profiling and cross-browser verification are pending.
