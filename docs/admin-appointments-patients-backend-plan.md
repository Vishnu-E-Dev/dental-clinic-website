# Future backend — appointments & patients (MongoDB + Express)

**Status:** plan only. Admin UI currently uses in-memory mock services via TanStack React Query.

## Stack

- Node.js + Express.js REST API
- MongoDB + Mongoose
- Existing JWT access + refresh auth
- Role checks: `appointments:*`, `patients:*` (see `lib/auth/constants.ts`)

## Schemas (draft)

### Patient

- `patientCode` (unique, display e.g. `PT-00042`)
- `fullName`, `phoneCountryCode`, `phone`, `email`
- `patientType`: `new` | `existing`
- `administrativeNotes`
- `archived` (boolean)
- `lastVisitedDoctor` (ObjectId ref Doctor, optional)
- `registeredAt`, `updatedAt`
- Indexes: `phone` + `phoneCountryCode`, `email`, text on name

### Appointment

- `referenceId` (unique, human-readable)
- `patient` (ObjectId ref Patient, required)
- `treatmentSlug`, `treatmentName`, `durationMinutes`
- `doctor` (ObjectId ref Doctor, optional)
- `appointmentDate` (Date at clinic TZ), `startTime`, `endTime`
- `status` (enum)
- `bookingSource`: `website` | `admin`
- `bookingFor`, `reasonForVisit`, `patientNotes`, `internalNotes`
- `consentContact`, `privacyAccepted` (website submissions)
- `timeline[]`: `{ type, at, summary, actorId? }`
- `previousSchedule` (subdocument, optional)
- Indexes: `appointmentDate` + `doctor`, `patient`, `status`, `referenceId`

## APIs (draft)

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/admin/appointments` | List + filters, pagination |
| GET | `/api/admin/appointments/stats` | KPI aggregates |
| GET | `/api/admin/appointments/:id` | Detail |
| POST | `/api/admin/appointments` | Create (admin) |
| PATCH | `/api/admin/appointments/:id` | Update / status |
| DELETE | `/api/admin/appointments/:id` | Hard delete (policy-limited) |
| GET | `/api/admin/patients` | List |
| GET | `/api/admin/patients/:id` | Detail + stats |
| GET | `/api/admin/patients/:id/appointments` | History |
| POST | `/api/admin/patients` | Create |
| PATCH | `/api/admin/patients/:id` | Update / archive |
| POST | `/api/public/appointments` | Website booking (pending) |
| GET | `/api/public/availability` | Month/day slots (existing mock contract) |

## Business rules (server)

- Availability and double-booking checks on create/reschedule
- Patient dedupe: match phone + country code, optional email
- Status transitions validated (e.g. no `completed` from `cancelled` without admin override)
- Notifications on confirm/reschedule (email/SMS — out of scope for UI phase)
- Audit log on timeline entries

## Frontend migration

1. Replace `lib/console-clinic-mock/*` calls with `fetch` in `lib/appointments-admin-api.ts` / `patients-admin-api.ts`.
2. Keep `queryKeys.appointments` / `queryKeys.patients` stable.
3. Remove `isDemo` banners when API is live.