import type { DoctorProfile } from "@/types/home";

export const BOOKING_STEPS = [
  { id: 1, key: "treatment", label: "Treatment" },
  { id: 2, key: "doctor", label: "Doctor" },
  { id: 3, key: "schedule", label: "Date & time" },
  { id: 4, key: "patient", label: "Your details" },
  { id: 5, key: "review", label: "Review" },
  { id: 6, key: "success", label: "Requested" },
] as const;

export type BookingStepId = (typeof BOOKING_STEPS)[number]["id"];

export type BookingFor = "self" | "someone_else";
export type PatientType = "new" | "existing";

export type TimePeriod = "morning" | "afternoon" | "evening";

export type SlotStatus =
  | "available"
  | "selected"
  | "unavailable"
  | "booked"
  | "disabled"
  | "past";

export type BookingTimeSlot = {
  id: string;
  startTime: string;
  endTime: string;
  label: string;
  period: TimePeriod;
  status: SlotStatus;
};

export type DayAvailability = {
  date: string;
  available: boolean;
  reason?: "past" | "closed" | "fully_booked" | "doctor_off";
  slots: BookingTimeSlot[];
};

export type BookingTreatmentOption = {
  slug: string;
  name: string;
  shortDescription: string;
  category: string;
  durationLabel: string;
  durationMinutes: number;
  icon: "sparkles" | "shield" | "smile" | "tooth" | "child" | "syringe" | "general";
  imageSrc?: string;
  specialistSpecialties: string[];
  isGeneralConsultation?: boolean;
};

export type BookingPatientDraft = {
  fullName: string;
  phoneCountryCode: string;
  phone: string;
  email: string;
  bookingFor: BookingFor;
  patientType: PatientType;
  reason: string;
  message: string;
};

export type BookingSuccessPayload = {
  reference: string;
  /** @deprecated Use `reference` */
  demoReference?: string;
  submittedAt: string;
  treatmentSlug: string;
  doctorSlug: string | null;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  isSimulated?: boolean;
};

export type BookingDoctorOption = DoctorProfile & {
  availableDaysLabel: string;
  workingWeekdays: number[];
};

export const ANY_DOCTOR_SLUG = "__any-available__" as const;