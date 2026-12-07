# Design System — DentalCare Clinic

## Purpose

This document defines the global design foundation for the DentalCare Clinic website: color, typography, spacing, layout, radius, shadows, motion, and responsive rules.

**Source of truth**

| Layer | Location |
| --- | --- |
| CSS tokens | `src/styles/tokens.css` |
| Tailwind theme mapping | `src/app/globals.css` |
| TS token reference | `src/config/design-tokens.ts` |
| Brand config | `src/config/brand.ts` |
| Motion helpers | `src/lib/motion.ts` |
| Preview | `/design-system` (noindex) |

---

## Design principles

1. **Clinical trust** — clear hierarchy, calm blues, generous whitespace
2. **White-dominant** — blue used for actions, links, icons, and selected surfaces
3. **Consistency** — token-driven spacing, type, and controls
4. **Patient-first** — readable type, large tap targets, reduced-motion support
5. **Premium restraint** — subtle shadows, limited decoration, no template clutter

---

## Color system

| Token | Hex | Usage |
| --- | --- | --- |
| Primary | `#0B4F8A` | Primary buttons, key links, brand mark |
| Secondary | `#176BCE` | Hover emphasis, interactive highlights |
| Accent | `#0EA5E9` | Icons, badges, selected accents |
| Dark Navy | `#0F2742` | High-emphasis text blocks / dark bands |
| Light Blue BG | `#EFF6FF` | Soft section backgrounds |
| Primary BG | `#FFFFFF` | Default page background |
| Secondary BG | `#F8FAFC` | Alternating sections |
| Primary Text | `#0F172A` | Headings and body |
| Secondary Text | `#475569` | Supporting copy |
| Border | `#E2E8F0` | Dividers, inputs, cards |
| Success | `#15803D` | Positive states |
| Error | `#DC2626` | Errors / destructive |
| Warning | `#B45309` | Caution states |

Semantic CSS variables map into Tailwind classes (`bg-primary`, `text-muted-foreground`, `bg-surface-blue`, etc.).

Contrast target: WCAG 2.2 AA for text and interactive controls.

---

## Typography

| Role | Family | Notes |
| --- | --- | --- |
| Headings | Manrope | Loaded via `next/font` |
| Body | Inter | Loaded via `next/font` |
| Fallback | system-ui sans-serif | Automatic |

### Desktop scale

| Style | Size | Utility |
| --- | --- | --- |
| Display | 64px | `.text-display` |
| H1 | 48px | `.text-h1` |
| H2 | 40px | `.text-h2` |
| H3 | 32px | `.text-h3` |
| H4 | 24px | `.text-h4` |
| H5 | 20px | `.text-h5` |
| H6 | 18px | `.text-h6` |
| Large body | 18px | `.text-body-lg` |
| Body | 16px | `.text-body` |
| Small | 14px | `.text-small` |
| Caption | 12px | `.text-caption` |

Responsive sizes use `clamp()` so mobile headings stay controlled.

Weights: 400 body, 500–600 UI emphasis, 600–700 headings. Avoid excessive bold.

---

## Spacing

8-point system with 4px increments where needed:

`4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 120`

Section vertical rhythm:

| Breakpoint | Padding |
| --- | --- |
| Mobile | 40–48px (`--section-y-mobile`) |
| Tablet | 64px (`--section-y-tablet`) |
| Desktop | 80–96px (`--section-y-desktop`) |

Utility: `.section-y`

---

## Layout and grid

| Rule | Value |
| --- | --- |
| Max content width | 1280px |
| Desktop columns | 12 |
| Tablet columns | 8 |
| Mobile columns | 4 |
| Desktop pad | 32px |
| Tablet pad | 24px |
| Mobile pad | 16px |
| Grid gap | 24px |

Utilities:

- `.container-page` — centered content shell
- `.grid-page` — responsive 4/8/12 grid
- `<Container />` — React wrapper

Full-width section backgrounds should wrap an inner `Container`.

---

## Radius and elevation

| Token | Value |
| --- | --- |
| Small | 6px |
| Standard | 8px |
| Card | 12px |
| Large | 16px |

Shadows: `--shadow-xs` → `--shadow-lg` (subtle only). Prefer light borders + soft shadows.

Control heights:

- Buttons: 44px default / 48px large
- Inputs: 44px default

---

## Motion

| Token | Duration |
| --- | --- |
| Fast | 150ms |
| Base | 250ms |
| Slow | 400ms |

Easing: `cubic-bezier(0.16, 1, 0.3, 1)`

Patterns in `src/lib/motion.ts`: fade-up reveal, fade-in, hover lift, tap press.

`prefers-reduced-motion` zeroes CSS durations and is respected in Motion demos via `useReducedMotion`.

---

## Responsive breakpoints

Use Tailwind defaults (mobile-first):

- `sm` 640px
- `md` 768px
- `lg` 1024px
- `xl` 1280px
- `2xl` 1536px

Ensure no horizontal overflow; type and spacing adapt via tokens/utilities.

---

## Accessibility

- Visible `:focus-visible` rings
- Semantic headings
- Sufficient color contrast
- Large tap targets for primary actions
- Reduced-motion support
- Internal preview excluded from indexing

---

## Preview

Open `/design-system` in development to inspect palette, type, spacing, components, and motion states.
