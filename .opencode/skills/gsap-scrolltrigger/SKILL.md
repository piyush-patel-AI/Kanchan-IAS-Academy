---
name: gsap-scrolltrigger
description: Enforce disciplined GSAP ScrollTrigger usage for scroll-driven reveals and silky 3D book transitions — plugin registration, gsap.context cleanup, matchMedia desktop/mobile paths, and scrub: 1. Apply to all animation work.
---

# GSAP ScrollTrigger Discipline

## Setup & Teardown
- Register once at module or client entry: `gsap.registerPlugin(ScrollTrigger, useGSAP)`.
- Every animation block MUST be wrapped in `gsap.context(() => { ... }, containerRef)` with `return () => ctx.revert()` on unmount (or use `useGSAP` from `@gsap/react` with `{ scope: ref }`).
- Call `ScrollTrigger.refresh()` after fonts/images settle; never create triggers in server components or without `"use client"`.

## Responsive Paths
- Use `gsap.matchMedia()` for distinct desktop vs. mobile timelines:
  - `"(min-width: 1024px)"` — full pinned/scrubbed 3D book choreography.
  - `"(max-width: 1023px)"` — simplified reveal/rotation, no pinning, shorter scroll distance.
  - `"(prefers-reduced-motion: reduce)"` — static final states, no scrub.
- `mm.revert()` in cleanup removes all media-scoped triggers automatically.

## 3D Book Transitions
- Use `scrub: 1` (1s catch-up smoothing) on scroll-linked book rotation/position tweens; never `scrub: true` for the 3D book.
- Drive Three.js objects through refs (`group.rotation.y`, `camera.position.z`), not React state, so GSAP updates at 60fps without re-renders.
- Keep `invalidateOnRefresh: true` when pinning or when layout changes affect scroll distance.

## Restraint
- Reveal once (`once: true`) for text/cards with `y: 24 -> 0`, `opacity: 0 -> 1`, duration `0.7`, ease `"power3.out"` (Apple-like settle).
- Never animate every element; stagger purposefully (`stagger: 0.08`) and leave above-the-fold content visible without JS.
