# Doctors Management API

Express + MongoDB + Cloudinary. JWT-protected. Admin UI uses Next.js BFF `/api/admin/doctors/*` with `Authorization: Bearer <accessToken>`.

## Setup

```bash
npm install
npm run seed:doctors          # idempotent import from frontend static data
npm run seed:doctors --workspace=dental-clinic-api -- --dry-run
npm run dev:backend
npm run dev
```

## Endpoints (`/api/doctors`)

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/` | List (search, filter, sort, pagination) |
| GET | `/stats` | Totals |
| POST | `/` | Create |
| GET | `/:id` | Details |
| PATCH | `/:id` | Update |
| DELETE | `/:id` | Delete (+ Cloudinary cleanup if unreferenced) |
| PATCH | `/:id/status` | `{ isActive }` |
| PATCH | `/:id/publish` | `{ publishStatus }` |
| PATCH | `/:id/featured` | `{ isFeatured }` |
| POST | `/:id/duplicate` | Draft copy |
| PATCH | `/reorder` | `{ orders: [{ id, sortOrder }] }` |
| POST | `/bulk-delete` | `{ ids }` |
| POST | `/bulk-status` | `{ ids, isActive }` |
| POST | `/upload-image` | multipart `image` → Cloudinary |

All routes require `authenticateAdmin` + roles `super_admin` \| `admin`.

## Field map

See [DOCTORS_FIELD_MAP.md](./DOCTORS_FIELD_MAP.md).

## Notes

- Public website is **unchanged** and still uses static `frontend/src/data/doctors.ts`.
- Seed does not overwrite existing admin-managed slugs.
- Image uploads require Cloudinary env vars in `backend/.env`.