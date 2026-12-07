# Appointment Booking — Frontend Phase & Future Integration

## Phase 1 (this delivery)

Public multi-step booking UI only:

1. Select treatment  
2. Select doctor  
3. Calendar + time slots (mock availability)  
4. Patient details (RHF + Zod)  
5. Review request  
6. Simulated success (demo reference)

- No payment gateway  
- No Mongo appointment schemas / Express appointment APIs in this phase  
- No admin Appointment Management UI  
- Temporary availability clearly labeled as demonstration data  
- Zustand holds UI selections (not patient PII); React Query prepares server-state hooks  

Route: `/book-appointment` (supports `?doctor=` / `?treatment=` preselection)

## Frontend data shape (ready for backend)

```ts
type AppointmentRequestPayload = {
  bookingReference: string; // server-generated later
  doctorId: string | null; // null = any available
  doctorSlug: string | null;
  treatmentId: string | null;
  treatmentSlug: string;
  patient: {
    fullName: string;
    phone: string; // E.164-ish
    email: string;
    bookingFor: "self" | "someone_else";
    patientType: "new" | "existing";
    reason?: string;
    message?: string;
  };
  appointmentDate: string; // YYYY-MM-DD (clinic TZ Asia/Kolkata)
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  status: "pending_confirmation";
  bookingSource: "website";
  consentContact: true;
  privacyAccepted: true;
  timezone: "Asia/Kolkata";
};
```

## Future backend (Node / Express / Mongo / JWT)

Suggested routes (not implemented):

| Method | Path | Notes |
|--------|------|--------|
| GET | `/api/public/treatments` | Published treatments |
| GET | `/api/public/doctors` | Already approximated via website reader |
| GET | `/api/public/availability?doctorId&from&to` | Working days + open slots |
| POST | `/api/public/appointments` | Create pending request; rate-limit; honeypot |
| GET/PATCH | `/api/admin/appointments` | JWT admin only |

Server must: validate slot still free, prevent double-booking, store patient data securely, never expose admin APIs publicly.

## Future admin dashboard

Statuses: pending → approved / rejected / rescheduled / cancelled / completed / no_show  

Features: list + filters, calendar board, doctor availability CRUD, stats, confirmation notifications (email/SMS) after real integration.

## Demo vs production messaging

Until backend ships, UI must say requests are **simulated** and references are **demonstration only**.
