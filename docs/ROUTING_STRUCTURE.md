# Routing Structure

App Router group: `src/app/(website)/`

## Main public pages

| Page | Route |
| --- | --- |
| Home | `/` |
| About Us | `/about-us` |
| Our Doctors | `/doctors` |
| Dental Services | `/dental-services` |
| Smile Gallery | `/smile-gallery` |
| Patient Testimonials | `/testimonials` |
| Patient Information & FAQs | `/patient-information` |
| Blog & Dental Health | `/blog` |
| Book Appointment | `/book-appointment` |
| Contact Us | `/contact-us` |

## Supporting routes

| Page | Route |
| --- | --- |
| Treatment detail | `/dental-services/[slug]` |
| Doctor detail | `/doctors/[slug]` |
| Blog detail | `/blog/[slug]` |
| Booking confirmation | `/book-appointment/confirmation` |
| Privacy Policy | `/privacy-policy` |
| Terms & Conditions | `/terms-and-conditions` |

## Treatment slugs

Defined in `src/data/treatments.ts` and statically generated.

Invalid slugs call `notFound()`.

## Internal route

| Page | Route | Notes |
| --- | --- | --- |
| Design System | `/design-system` | `(internal)` group, `robots: noindex` |

## Custom Clinic Admin (`src/app/(console)/admin`)

Premium custom admin UI at `/admin`. Data will come from the external Node.js + MongoDB API.

| Page | Route | Notes |
| --- | --- | --- |
| Sign in | `/admin/login` | Custom login UI |
| Dashboard | `/admin/dashboard` | Overview + mock analytics |
| Admin home | `/admin` | Redirects to dashboard |

Admin pages use `robots: noindex` and do not render the public header/footer. Legacy `/console/*` URLs redirect to `/admin/*`.

## Layout ownership

- Root layout: fonts, global CSS, metadata base
- `(website)/layout.tsx`: header, footer, quick actions, scroll-to-top
- `(internal)/design-system`: preview only, no public chrome
- `(console)/admin/(panel)/layout.tsx`: admin chrome (sidebar/topbar)
