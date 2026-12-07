# Doctors Management — Implementation Plan

## 1. Public website doctor inventory

Canonical source: `src/data/doctors.ts` (`DoctorProfile`).

| Surface | Fields used |
|---|---|
| Home doctors (`doctors-section`) | image, initials, specialty, name, qualification, experience years, slug |
| About experts | lead + mini cards: image, name, qualification, specialty, experience |
| Doctors listing | specialty filter, featured, full cards |
| Doctor detail `/doctors/[slug]` | portrait, bio, philosophy, education, clinicalExpertise, languages, focusAreas |
| Treatments specialists | match `specialty` ∈ treatment `specialistSpecialties` |
| Booking form | doctor select by slug; preview name/specialty/qualification/image |
| Blog authors | name/role/image only (not slug-linked) |

Admin module fields map 1:1 to public `DoctorProfile` plus display/ops fields: designation, shortBio, availability, featured/homepage/order/active/publish, SEO.

Public pages are **not** wired to this admin store yet (frontend-only CRUD).

## 2. Admin frontend architecture (shipped)

| Piece | Location |
|---|---|
| Types | `src/types/console-doctor.ts` |
| Seed mock data | `src/data/console-doctors.ts` (from public doctors) |
| Pure helpers | `src/lib/console-doctors.ts` |
| Client store | `src/components/console/doctors/doctors-store.tsx` |
| UI | `src/components/console/doctors/*` |
| Routes | `/admin/doctors`, `/new`, `/[id]`, `/[id]/edit` |

Swap the store for `fetch(API_BASE_URL + '/doctors')` later without redesigning forms/tables.

## 3. Future Node.js + Express + MongoDB plan (document only)

### Architecture

- Express API under `/api/v1` (or existing Nest/Express service).
- MongoDB + Mongoose `Doctor` collection.
- JWT auth for `/admin` API; roles: `SUPER_ADMIN`, `ADMIN`, `RECEPTIONIST` (read/limited write).
- Multer/S3 (or Cloudinary) for image uploads; store public URLs on the document.

### Suggested Mongoose schema

```js
{
  slug: { type: String, unique: true, index: true },
  name: String,
  designation: String,
  qualification: String,
  specialty: { type: String, index: true },
  experienceLabel: String,
  yearsExperience: Number,
  initials: String,
  imageSrc: String,
  imageAlt: String,
  portraitSrc: String,
  additionalImages: [String],
  shortBio: String,
  bio: String,
  philosophy: String,
  focusAreas: [String],
  education: [String],
  clinicalExpertise: [String],
  certifications: [String],
  achievements: [String],
  languages: [String],
  memberships: [String],
  workingDays: [String],
  consultationHours: String,
  availabilityNote: String,
  isAvailable: Boolean,
  isFeatured: Boolean,
  showOnHomepage: Boolean,
  sortOrder: Number,
  isActive: Boolean,
  publishStatus: { type: String, enum: ['draft', 'published'] },
  metaTitle: String,
  metaDescription: String,
  ogImageSrc: String,
}, { timestamps: true }
```

### REST endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/doctors` | Public published list (filters: specialty, featured) |
| GET | `/doctors/:slug` | Public detail |
| GET | `/admin/doctors` | Admin list (search, status, pagination) |
| GET | `/admin/doctors/:id` | Admin detail |
| POST | `/admin/doctors` | Create |
| PATCH | `/admin/doctors/:id` | Update |
| DELETE | `/admin/doctors/:id` | Soft or hard delete |
| POST | `/admin/doctors/:id/duplicate` | Duplicate |
| PATCH | `/admin/doctors/bulk` | Activate / deactivate / delete |
| POST | `/admin/uploads` | Image upload |

### Relationships

- Treatments: keep specialty string match **or** add `treatmentIds[]` later.
- Appointments: store `doctorId` / `doctorSlug` on appointment docs.
- Publishing: public CMS helpers (`getPublishedDoctors`) already expect `/doctors`.

### Migration

1. Seed Mongo from `src/data/doctors.ts`.
2. Point `src/services/cms/doctors.ts` at live API.
3. Replace admin mock store with authenticated REST client.
4. Gradually remove hardcoded public imports once API is stable.

### Validation & security

- Zod/Joi on create/update (required name, specialty, slug uniqueness).
- JWT + role guards on `/admin/*`.
- Sanitize HTML if rich text is ever added; currently plain text.
- Rate-limit uploads; validate MIME/size.
