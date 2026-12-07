import type { PatientType } from "@/features/booking/types";

export type PatientSortKey =
  | "name-asc"
  | "name-desc"
  | "registered-desc"
  | "appointments-desc";

export type PatientTypeFilter = "all" | PatientType;

export type PatientAppointmentFilter = "all" | "upcoming" | "completed" | "none";

export type PatientsListView = "table" | "grid";

export type ConsolePatientActivityType =
  | "registered"
  | "appointment_booked"
  | "appointment_confirmed"
  | "appointment_rescheduled"
  | "appointment_completed"
  | "appointment_cancelled"
  | "note_added"
  | "updated"
  | "archived"
  | "restored";

export type ConsolePatientActivityEvent = {
  id: string;
  type: ConsolePatientActivityType;
  at: string;
  summary: string;
  appointmentId?: string;
};

export type ConsolePatientStatsSnapshot = {
  total: number;
  completed: number;
  upcoming: number;
  cancelled: number;
};

export type ConsolePatient = {
  id: string;
  patientId: string;
  fullName: string;
  phoneCountryCode: string;
  phone: string;
  email: string;
  patientType: PatientType;
  administrativeNotes: string;
  archived: boolean;
  registeredAt: string;
  updatedAt: string;
  lastVisitedDoctorId: string | null;
  lastVisitedDoctorName: string | null;
  lastAppointmentDate: string | null;
  nextAppointmentDate: string | null;
  stats: ConsolePatientStatsSnapshot;
  activity: ConsolePatientActivityEvent[];
  source?: "admin" | "website";
};

export type ConsolePatientInput = {
  fullName: string;
  phoneCountryCode: string;
  phone: string;
  email: string;
  patientType: PatientType;
  administrativeNotes: string;
};

export type PatientStats = {
  total: number;
  newPatients: number;
  returning: number;
  withUpcoming: number;
  withCompleted: number;
  archived: number;
};

export type PatientListFilters = {
  search: string;
  patientType: PatientTypeFilter;
  appointmentFilter: PatientAppointmentFilter;
  registeredFrom: string | null;
  registeredTo: string | null;
  includeArchived: boolean;
};

export type PatientListQuery = PatientListFilters & {
  sort: PatientSortKey;
  page: number;
  pageSize: number;
};

export type PatientListMeta = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type PatientListResult = {
  items: ConsolePatient[];
  meta: PatientListMeta;
};

export type PatientColumnKey =
  | "patientId"
  | "name"
  | "phone"
  | "email"
  | "type"
  | "totalAppointments"
  | "lastAppointment"
  | "upcoming"
  | "lastDoctor"
  | "registered"
  | "actions";