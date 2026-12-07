/** Clinic scheduling uses Bengaluru local time for this phase. */
export const CLINIC_TIMEZONE = "Asia/Kolkata";

export const CLINIC_WEEKDAY_OPEN = [1, 2, 3, 4, 5, 6] as const; // Mon–Sat
export const CLINIC_CLOSED_WEEKDAYS = [0] as const; // Sunday

/** Each bookable start reserves exactly one grid slot. */
export const BOOKING_SLOT_MINUTES = 15;

export const SLOT_PERIODS = [
  { id: "morning" as const, label: "Morning", range: "10:00 – 12:00" },
  { id: "afternoon" as const, label: "Afternoon", range: "12:00 – 16:00" },
  { id: "evening" as const, label: "Evening", range: "16:00 – 20:00" },
];

export const PHONE_COUNTRY_CODES = [
  { code: "+91", label: "India (+91)" },
  { code: "+1", label: "US/CA (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+65", label: "Singapore (+65)" },
] as const;

export const DEMO_AVAILABILITY_DISCLAIMER =
  "Availability reflects live clinic openings and already-booked slots. Our team will still confirm your request.";

export const NO_PAYMENT_MESSAGE =
  "No online payment is required to request an appointment. Our clinic team will confirm your appointment based on availability.";