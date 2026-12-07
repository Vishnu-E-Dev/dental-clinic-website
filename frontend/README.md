# DentalCare Clinic Website

Professional frontend foundation and design system for a premium dental clinic website, built with Next.js App Router.

## Design System

- Temporary brand: **DentalCare Clinic** (`src/config/brand.ts`)
- Tokens: `src/styles/tokens.css`
- Internal preview: [http://localhost:3000/design-system](http://localhost:3000/design-system) (noindex)
- Docs: `docs/UI_UX_RESEARCH.md`, `docs/DESIGN_SYSTEM.md`, `docs/BRAND_GUIDELINES.md`, `docs/COMPONENT_GUIDELINES.md`

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Animation:** Motion
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod
- **Carousels:** Swiper.js
- **Testing:** Vitest (unit) + Playwright (e2e)
- **Quality:** ESLint + Prettier

## Getting Started

From the **repository root** (recommended):

```bash
npm install
cp frontend/.env.example frontend/.env.local
npm run dev
```

Or from this folder: `npm install` at the repo root first, then `npm run dev` here.

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run type-check` | Run TypeScript checks |
| `npm run test` | Run Vitest unit tests |
| `npm run test:e2e` | Run Playwright e2e tests |

## Project Structure

```text
src/
  app/(website)/     # Public website routes
  app/(admin)/       # Admin console routes
  components/        # UI, common, layout, sections, forms
  features/          # Feature modules
  config/            # App configuration
  constants/         # Shared constants
  data/              # Static data adapters
  hooks/             # Shared React hooks
  lib/               # Shared libraries (e.g. cn utils)
  services/          # API / CMS service layer
  types/             # Shared TypeScript types
  utils/             # Utility helpers
  validations/       # Zod schemas
  styles/            # Additional style modules
tests/
  unit/              # Vitest tests
  e2e/               # Playwright tests
```

## Deployment

The project is ready for Vercel. Set environment variables from `.env.example` in the Vercel dashboard.
