# Animation Guidelines

Home page motion builds on `src/lib/motion.ts` and reusable wrappers in `src/components/animations/`.

## Durations

- Microinteractions: 150–250ms (`motionDurations.fast` / base)
- Component transitions: 250–400ms
- Section reveals: ~400–700ms (`slow` / custom image reveal)
- Stagger: ~80ms between children

## Wrappers

| Component | Use |
| --- | --- |
| `ScrollReveal` | Single block fade-up on enter |
| `StaggerContainer` + `StaggerItem` | Card/list cascades |
| `ImageReveal` | Soft scale/fade for media |

## Rules

- Prefer opacity + transform only.
- Trigger with `whileInView` once.
- Respect `prefers-reduced-motion` (wrappers short-circuit to static markup).
- No scroll hijacking or continuous autoplay carousels.
- Keep essential content visible when motion is disabled.
