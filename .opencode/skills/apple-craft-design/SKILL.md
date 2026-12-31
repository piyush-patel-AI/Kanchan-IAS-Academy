---
name: apple-craft-design
description: Enforce Apple-level visual restraint and tactile craft for the Kanchan IAS Academy site — generous vertical rhythm, tight display tracking, airy body leading, rounded Bento cards with hairline borders, diffused shadows, and weighted easing. Apply whenever writing or reviewing page sections, cards, typography, or transitions.
---

# Apple Craft Design

## Rhythm & Space
- Sections MUST use `py-24 lg:py-32` (96px–128px vertical padding) minimum. Never compress sections to fit more content above the fold.
- Use a max-width container (`max-w-6xl` / `max-w-7xl` mx-auto px-6 lg:px-8) with generous gutters; let whitespace carry hierarchy.

## Typography
- Display headings: tight negative tracking `tracking-[-0.03em]` and tight leading (`leading-[1.05]`–`leading-[1.12]`).
- Body copy: `leading-relaxed` (1.625), restrained line length (`max-w-[65ch]`), 16px minimum.
- One clear focal point per section; avoid decorative italics, gradients on text, and stacked superlatives.

## Surfaces & Depth
- Bento cards: `rounded-2xl` (24px), solid surface, `border border-black/[0.06]` hairline.
- Shadows: soft diffused ambient elevation only, e.g. `shadow-[0_12px_40px_-12px_rgba(17,24,39,0.10)]`. No hard drop shadows, no neon glows.
- Keep surfaces calm: at most one accent per card, no busy background patterns.

## Motion
- Weighted Apple cubic-bezier easing everywhere: `cubic-bezier(0.22, 1, 0.36, 1)` (CSS `--ease-apple`, GSAP `CustomEase` or equivalent).
- Transitions 300ms–700ms; transform/opacity only. Never bounce, overshoot wildly, or animate layout properties on scroll.
- Honor `prefers-reduced-motion`: reduce or disable non-essential motion.

## Anti-Slop Checklist
- No purple/blue gradient blobs, no glassmorphism on content cards, no emoji as icons, no 4-column dense feature grids.
- If a section feels "busy", remove elements rather than adding decoration.
