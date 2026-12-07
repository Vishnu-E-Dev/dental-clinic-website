# Component Guidelines

## Philosophy

Build reusable, accessible primitives first. Compose page sections later.

Stack:

- **shadcn/ui** + Tailwind for primitives
- **Lucide React** for icons
- **Motion** for intentional interaction/reveal animations
- **Swiper** for carousels
- Project wrappers in `components/common`, `components/cards`, and `components/layout`

---

## UI primitives (`components/ui`)

| Need | Component |
| --- | --- |
| Buttons | `Button` |
| Inputs | `Input`, `Textarea`, `Select`, `Checkbox`, `RadioGroup` |
| Feedback | `Badge`, `Skeleton`, `Spinner`, `Tooltip` |
| Surfaces | `Card`, `Dialog`, `Accordion`, `Separator` |
| Nav helpers | `Breadcrumb` |
| Labels | `Label` |

Button heights: 40 / 44 / 48px. Input height: 44px.

---

## Common components (`components/common`)

| Component | Use |
| --- | --- |
| `Container` / `SectionWrapper` | Layout shells |
| `SectionHeading` / `PageBanner` | Page/section titles |
| `CtaBlock` / `AppointmentCta` | Conversion blocks |
| `BrandLogo` / `SocialLinks` | Branding |
| `EmptyState` / `ErrorState` | Status surfaces |
| `SearchInput` / `FilterDropdown` / `Pagination` | Listing controls |
| `FaqAccordion` / `ImageCarousel` / `RatingDisplay` | Content patterns |
| `SkipToContent` / `ScrollToTop` | Accessibility / UX |

---

## Clinic cards (`components/cards`)

| Component | Use |
| --- | --- |
| `TreatmentCard` | Services catalogue |
| `DoctorCard` | Team listings |
| `TestimonialCard` | Reviews (mark demonstration content) |
| `BlogCard` | Articles |
| `SmileGalleryCard` / `BeforeAfter` | Gallery foundations |
| `ClinicInfoCard` / `ContactInfoCard` | Location/contact |
| `AppointmentCta` | Primary booking action |

Do not present demonstration copy as verified clinical claims.

---

## Layout components (`components/layout`)

| Component | Use |
| --- | --- |
| `SiteHeader` | Top bar + main nav + mobile drawer |
| `SiteFooter` | Footer columns + legal |
| `QuickActionBar` | Mobile persistent actions |

---

## Do / Don’t

**Do**

- Pull labels/hrefs from `config/navigation.ts` and `config/routes.ts`
- Keep contact actions disabled until `brandConfig.contactVerified`
- Prefer Server Components; mark Client Components only when interactive

**Don’t**

- Hardcode clinic phone/email in leaf components
- Duplicate header/footer inside pages
- Invent one-off spacing outside the token scale
