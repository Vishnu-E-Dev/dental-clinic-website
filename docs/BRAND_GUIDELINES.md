# Brand Guidelines — Temporary Identity

> These assets and copy are **temporary** until the client provides official branding.
> Keep all brand values centralized so replacement does not require component rewrites.

## Temporary brand

| Field | Value |
| --- | --- |
| Name | DentalCare Clinic |
| Short name | DentalCare |
| Tagline | Precision care. Confident smiles. |
| Description | A premium dental clinic delivering specialist-led care with calm, transparent patient experiences. |

Config file: `src/config/brand.ts`  
Site wiring: `src/config/site.ts`  
Env override: `NEXT_PUBLIC_APP_NAME`

---

## Logo system

Dummy logos live in `public/logos/`:

| Asset | File | Use |
| --- | --- | --- |
| Mark | `dentalcare-mark.svg` | Favicon, compact UI, app icon |
| Wordmark / Lockup | Mark SVG + typed brand text | Header lockups via `BrandLogo` |
| Optional SVG backups | `dentalcare-wordmark.svg`, `dentalcare-lockup.svg` | Replaceable static assets |

React helper: `<BrandLogo variant="mark|wordmark|lockup" />`  
Wordmark/lockup variants compose the mark with Manrope/Inter text from `brandConfig` so temporary branding stays easy to replace.

### Logo rules

- Prefer SVG
- Keep clear space roughly equal to the mark’s corner radius
- Do not recolor outside approved blues/white
- Do not stretch, add shadows, or place on low-contrast photography without a scrim

---

## Voice and messaging (temporary)

**Tone:** calm, precise, reassuring, professional — never salesy or fear-based.

**Primary CTA labels** (from config):

- Book Appointment
- Talk on WhatsApp
- Call Clinic

**Positioning statement:** Specialist-led dentistry with transparent care and a patient-first experience.

---

## Color usage with brand

- Brand mark fill: Primary Blue `#0B4F8A`
- Accent highlight in mark: Accent Blue `#0EA5E9`
- Wordmark: Primary + Secondary blue
- Tagline text: Secondary Text `#475569`

---

## Replacement checklist (when official brand arrives)

1. Update `src/config/brand.ts` name, tagline, description, contact, CTAs
2. Replace files in `public/logos/`
3. Update `.env.example` / deployment env `NEXT_PUBLIC_APP_NAME`
4. Refresh favicon if provided
5. Re-check contrast on real logo colors
6. Smoke-test `/` and `/design-system`

Do **not** hardcode the clinic name inside leaf components when config/brand helpers are available.
