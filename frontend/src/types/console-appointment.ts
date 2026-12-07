import type { BookingFor, PatientType } from "@/features/booking/types";

export const APPOINTMENT_STATUSES = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
  "rescheduled",
  "no_show",
] as const;

export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];

export type BookingSource = "website" | "admin";

export type AppointmentCalendarView = "month" | "week" | "day" | "agenda";

export type AppointmentsListView = "table" | "calendar";

export type AppointmentSortKey =
  | "date-desc"
  | "date-asc"
  | "created-desc"
  | "patient-asc"
  | "status-asc";

export type AppointmentStatusFilter = "all" | AppointmentStatus;

export type AppointmentTimelineEventType =
  | "created"
  | "confirmed"
  | "rescheduled"
  | "completed"
  | "cancelled"
  | "no_show"
  | "note"
  | "updated";

export type ConsoleAppointmentTimelineEvent = {
  id: string;
  type: AppointmentTimelineEventType;
  at: string;
  summary: string;
};

export type ConsoleAppointmentSchedule = {
  appointmentDate: string;
  startTime: string;
  endTime: string;
};

export type ConsoleAppointment = {
  id: string;
  referenceId: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  phoneCountryCode: string;
  patientType: PatientType;
  bookingFor: BookingFor;
  treatmentSlug: string;
  treatmentName: string;
  durationMinutes: number;
  doctorId: string | null;
  doctorSlug: string | null;
  doctorName: string;
  doctorImageSrc: string;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  status: AppointmentStatus;
  bookingSource: BookingSource;
  reasonForVisit: string;
  patientNotes: string;
  internalNotes: string;
  consentContact?: boolean;
  privacyAccepted?: boolean;
  rescheduleReason?: string;
  previousSchedule?: ConsoleAppointmentSchedule;
  createdAt: string;
  updatedAt: string;
  timeline: ConsoleAppointmentTimelineEvent[];
};

export type ConsoleAppointmentInput = {
  patientId?: string;
  newPatient?: {
    fullName: string;
    phoneCountryCode: string;
    phone: string;
    email: string;
    patientType: PatientType;
    administrativeNotes?: string;
  };
  patientType: PatientType;
  bookingFor: BookingFor;
  treatmentSlug: string;
  doctorId: string | null;
  doctorSlug: string | null;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  status: AppointmentStatus;
  bookingSource: BookingSource;
  reasonForVisit: string;
  patientNotes: string;
  internalNotes: string;
  rescheduleReason?: string;
};

export type AppointmentStats = {
  total: number;
  today: number;
  upcoming: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  noShow: number;
  rescheduled: number;
};

export type AppointmentListFilters = {
  search: string;
  doctorId: string;
  treatmentSlug: string;
  status: AppointmentStatusFilter;
  dateFrom: string | null;
  dateTo: string | null;
  todayOnly: boolean;
};

export type AppointmentColumnKey =
  | "reference"
  | "patient"
  | "phone"
  | "treatment"
  | "doctor"
  | "date"
  | "time"
  | "patientType"
  | "source"
  | "status"
  | "created"
  | "actions";