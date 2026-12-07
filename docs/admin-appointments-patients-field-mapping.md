# Admin appointments & patients — field mapping

Reference: public booking flow (`features/booking`), aligned with website booking only. Demonstration admin data is **not** real PHI.

## Website booking → admin storage

| Website / booking field | Patient record | Appointment record | Notes |
| --- | --- | --- | --- |
| `fullName` | `fullName` | `patientName` (denormalized for table) | |
| `phoneCountryCode` | `phoneCountryCode` | `phoneCountryCode` | Default `+91` in schema |
| `phone` | `phone` | `patientPhone` (display) | Digits 8–12 |
| `email` | `email` | `patientEmail` | |
| `patientType` (`new` \| `existing`) | `patientType` | `patientType` | |
| `bookingFor` (`self` \| `someone_else`) | — | `bookingFor` | Appointment context |
| `reason` | — | `reasonForVisit` | Max 240 chars on website |
| `message` | `administrativeNotes` (admin copy) | `patientNotes` | Website “message to clinic” |
| `consentContact` | — | `consentContact` | Website-only flag |
| `privacyAccepted` | — | `privacyAccepted` | Website-only flag |
| `treatmentSlug` | — | `treatmentSlug`, `treatmentName`, `durationMinutes` | From `getBookingTreatments()` |
| `doctorSlug` | `lastVisitedDoctorId` / name | `doctorId`, `doctorSlug`, `doctorName`, `doctorImageSrc` | `__any-available__` → null doctor |
| `appointmentDate` | — | `appointmentDate` | ISO date `YYYY-MM-DD` |
| `startTime` / `endTime` | — | `startTime`, `endTime` | `HH:mm` |
| Demo reference | — | `referenceId` | e.g. `DC-DEMO-20260304-1042` |
| — | `patientId` (display `PT-0001`) | `id` | Internal UUID-style ids |
| — | `archived` | — | Admin-only |
| — | `registeredAt` | `createdAt` | |
| — | stats / activity | `status`, `bookingSource`, `timeline` | Admin / mock layer |

## Admin-only fields (not on public form)

| Field | Entity | Purpose |
| --- | --- | --- |
| `internalNotes` | Appointment | Staff-only notes |
| `rescheduleReason` | Appointment | Reschedule audit |
| `previousSchedule` | Appointment | UI diff on reschedule |
| `status` | Appointment | `pending`, `confirmed`, `completed`, `cancelled`, `rescheduled`, `no_show` |
| `bookingSource` | Appointment | `website` \| `admin` |

## Module implementation map

| Module | Route | Primary components |
| --- | --- | --- |
| Appointments list | `/admin/appointments` | `AppointmentsListPage`, table, calendar |
| Patients list | `/admin/patients` | `PatientsListPage`, table |
| Patient profile | `/admin/patients/[id]` | `PatientDetailPage`, tabs |
| Patient add/edit | `/admin/patients/new`, `[id]/edit` | `PatientForm` |
| Appointment add/edit | Drawers on list page | `AppointmentFormDialog` |

## Future website → admin flow (backend phase)

1. Public POST creates appointment (`pending`, `bookingSource: website`) + patient match/create.
2. Admin list invalidates React Query keys `appointments.list` / `patients.list`.
3. Confirm/reschedule APIs update status timeline and patient stats server-side.