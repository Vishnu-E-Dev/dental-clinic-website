# Home Page Architecture

Phase 4 home composition lives in `src/app/(website)/page.tsx` and section modules under `src/components/sections/home/`.

## Section order

1. `HeroSection` — full-bleed editorial hero
2. `TrustSection` — demonstration metrics with counters
3. `AboutSection` — asymmetric clinic introduction
4. `TreatmentsSection` — featured treatment tiles
5. `WhyChooseUsSection` — feature strip + imagery
6. `TechnologySection` — provisional technology list
7. `DoctorsSection` — Swiper doctor carousel
8. `SmileGallerySection` — accessible before/after slider
9. `TestimonialsSection` — Swiper testimonials
10. `PatientJourneySection` — five-step journey
11. `BlogSection` — education previews
12. `FaqSection` — accordion FAQs
13. `AppointmentSection` — navy conversion banner
14. `ContactSection` — contact + map placeholder

Header and footer remain Phase 3 layout chrome.

## Data sources

| File | Purpose |
| --- | --- |
| `src/data/home.ts` | Hero, trust, about, treatments subset, why/tech/journey/FAQ/CTA copy |
| `src/data/doctors.ts` | Demonstration doctor profiles |
| `src/data/testimonials.ts` | Demonstration testimonials |
| `src/data/blogs.ts` | Demonstration articles |
| `src/data/smile-cases.ts` | Illustrative before/after assets |
| `src/data/treatments.ts` | Full treatment catalogue |

## Shared primitives

- Animations: `ScrollReveal`, `StaggerContainer`, `ImageReveal`, `lib/motion.ts`
- Interaction: `BeforeAfterSlider`, `AnimatedCounter`, Swiper sections
- Layout: `SectionWrapper`, `SectionHeading`, `Container`
