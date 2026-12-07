# Navigation Architecture

Source of truth: approved Dental Clinic Website Sitemap (`docs/Dental_Clinic_Sitemap.pdf`) and `src/config/navigation.ts`.

## Primary header

| Item | Type | Destinations |
| --- | --- | --- |
| Home | Link | `/` |
| About | Link | `/about-us` |
| Smile Gallery | Link | `/smile-gallery` |
| Doctors | Link | `/doctors` |
| Dental Treatment | Mega menu | All Dental Services + 10 treatments |
| Patient Corner | Dropdown | Testimonials, Patient Information & FAQs |
| Blog | Link | `/blog` |
| Contact | Link | `/contact-us` |
| Book Appointment | CTA | `/book-appointment` |

## Persistent actions

- Desktop/header CTA: Book Appointment
- Mobile bottom bar: Call Clinic, WhatsApp, Book Appointment
- Call/WhatsApp remain disabled while `brandConfig.contactVerified` is `false`

## Behavior

- Sticky header with subtle elevation on scroll
- Active states via pathname matching (`src/lib/navigation.ts`)
- Desktop menus: Escape + outside click dismiss
- Mobile drawer: body scroll lock, focus on close control, closes on route change
- Skip-to-content link targets `#main-content`

## Configuration files

- `src/config/navigation.ts`
- `src/config/routes.ts`
- `src/config/brand.ts`
- `src/data/treatments.ts`
