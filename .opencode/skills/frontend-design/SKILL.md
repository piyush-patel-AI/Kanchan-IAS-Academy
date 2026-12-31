---
name: frontend-design
description: Enforce the warm editorial design system for Kanchan IAS Academy — alabaster canvas, white cards, Royal Blue CTAs, Terracotta-Orange brand accents, subtle gold borders, WCAG-safe contrast, and zero generic boilerplate. Apply to all UI and styling work.
---

# Frontend Design — Warm Editorial System

## Palette (single source of truth)
| Token | Hex | Role |
| --- | --- | --- |
| Alabaster canvas | `#FAF8F5` | Page background |
| Card surface | `#FFFFFF` | Bento cards, panels |
| Royal Blue | `#1755bf` | Primary CTAs, links, focus rings |
| Terracotta Orange | `#f59660` | Brand accents, badges, small highlights |
| Subtle Gold | `#D4AF37` | Thin borders, dividers, prestige details |
| Ink | `#1C1917` | Headings, primary body text |
| Muted ink | `#57534E` | Secondary copy (contrast ≥ 4.5:1 on `#FAF8F5`) |

## Contrast Rules (non-negotiable, WCAG AA)
- **NEVER put white text on `#f59660`.** Contrast is ~2.2:1. Terracotta carries dark ink (`#1C1917`) or is used as a non-text accent/border/dot only.
- White text on `#1755bf` is approved (~6.6:1); hover darkens to `#12439a`.
- Gold `#D4AF37` is **border/hairline/accent only** — never text on light backgrounds, never a button fill with white text.
- Verify every text/background pair ≥ 4.5:1 (≥ 3:1 for ≥ 24px display text).

## Composition
- Warm editorial tone: generous serif/sans pairing or a single refined sans, calm asymmetry, editorial rules and numerals.
- Royal Blue is reserved for action; Terracotta and Gold are supporting brand signals, not competing CTAs.
- Zero generic boilerplate: no "Trusted by 10,000+ students", no fake 5-star carousels, no generic feature icons in circles, no lorem ipsum, no template hero copy.

## Implementation
- Define palette tokens in `src/app/globals.css` via `@theme` so classes like `bg-canvas`, `text-ink`, `bg-royal`, `text-terracotta` stay consistent.
- Keep content cards solid `#FFFFFF`; reserve translucency for floating overlays only.
