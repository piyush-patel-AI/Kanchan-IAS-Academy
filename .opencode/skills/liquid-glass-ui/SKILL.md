---
name: liquid-glass-ui
description: Restrict @samasante/liquid-glass to floating UI overlays (sticky navbar, scroll stat badges, floating WhatsApp dock) while keeping all content cards solid #FFFFFF for 60fps mobile performance. Include a clean CSS backdrop-filter fallback.
---

# Liquid Glass UI — Overlay Only

## Allowed Surfaces (strict allowlist)
Use `<Glass>` from `@samasante/liquid-glass` ONLY on:
- Sticky/floating navigation bar
- Scroll stat badges / floating pills
- Floating WhatsApp / contact dock

Everything else — Bento cards, course panels, testimonials, forms, footers — stays **solid `#FFFFFF`** with `border-black/[0.06]`. Never wrap a content card or long scrolling section in `<Glass>`.

## Why
SVG `feDisplacementMap` refraction + DOM rasterization is expensive on mobile. Limiting `<Glass>` to 1–3 small fixed overlays preserves 60fps and avoids stacking-context/clipping artifacts over the WebGL canvas.

## Implementation Rules
- `"use client"` for any component importing `Glass`; keep the glass element small and `position: fixed`/`sticky` with `z-index` above content.
- Use restrained optics (gentle `frost`, low `dispersion`, subtle `brightness`) so text stays legible over light and dark backdrops.
- Ensure overlay text meets WCAG contrast; add a solid/near-solid fallback tint where backdrop brightness varies.
- Never nest `<Glass>` inside another `<Glass>` or inside a transformed GSAP pin wrapper.

## Fallback Utility
Apply the `liquid-glass-fallback` utility (defined in `src/app/globals.css`) alongside `<Glass>` wrappers so browsers without `backdrop-filter` support get a clean translucent near-white surface with `-webkit-backdrop-filter` coverage:

```css
.liquid-glass-fallback {
  background: rgba(255, 255, 255, 0.78);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  backdrop-filter: blur(18px) saturate(160%);
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .liquid-glass-fallback { background: rgba(250, 248, 245, 0.96); }
}
```
