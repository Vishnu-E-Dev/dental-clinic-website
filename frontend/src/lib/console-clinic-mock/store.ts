import { format, isBefore, parseISO, startOfDay } from "date-fns";
import { generateDemoBookingReference } from "@/features/booking/services/mock-availability";
import { getBookingTreatmentBySlug } from "@/features/booking/data/booking-treatments";
import { DEMO_DOCTORS, createSeedClinicData } from "@/lib/console-clinic-mock/seed";
import type {
  AppointmentStats,
  AppointmentStatus,
  ConsoleAppointment,
  ConsoleAppointmentInput,
  ConsoleAppointmentTimelineEvent,
} from "@/types/console-appointment";
import type {
  ConsolePatient,
  ConsolePatientInput,
  PatientStats,
} from "@/types/console-patient";

type ClinicMockStore = {
  patients: ConsolePatient[];
  appointments: ConsoleAppointment[];
};

let store: ClinicMockStore | null = null;

function getStore(): ClinicMockStore {
  if (!store) {
    store = createSeedClinicData();
  }
  return store;
}

function nowIso() {
  return new Date().toISOString();
}

function nextPatientCode(patients: ConsolePatient[]) {
  const max = patients.reduce((acc, p) => {
    const n = Number(p.patientId.replace(/\D/g, ""));
    return Number.isFinite(n) ? Math.max(acc, n) : acc;
  }, 0);
  return `PT-${String(max + 1).padStart(4, "0")}`;
}

function syncPatientFromAppointments(patientId: string) {
  const data = getStore();
  const patient = data.patients.find((p) => p.id === patientId);
  if (!patient) return;

  const appts = data.appointments.filter((a) => a.patientId === patientId);
  const today = startOfDay(new Date());

  const completed = appts.filter((a) => a.status === "completed");
  const upcoming = appts.filter(
    (a) =>
      ["pending", "confirmed", "rescheduled"].includes(a.status) &&
      !isBefore(parseISO(a.appointmentDate), today),
  );
  const cancelled = appts.filter((a) => a.status === "cancelled");

  const sortedPast = [...appts]
    .filter((a) => isBefore(parseISO(a.appointmentDate), today) || a.status === "completed")
    .sort((a, b) => b.appointmentDate.localeCompare(a.appointmentDate));
  const sortedFuture = [...upcoming].sort((a, b) =>
    a.appointmentDate.localeCompare(b.appointmentDate),
  );

  const last = sortedPast[0];
  const next = sortedFuture[0];

  patient.stats = {
    total: appts.length,
    completed: completed.length,
    upcoming: upcoming.length,
    cancelled: cancelled.length,
  };
  patient.lastAppointmentDate = last?.appointmentDate ?? null;
  patient.nextAppointmentDate = next?.appointmentDate ?? null;
  patient.lastVisitedDoctorId = last?.doctorId ?? patient.lastVisitedDoctorId;
  patient.lastVisitedDoctorName = last?.doctorName ?? patient.lastVisitedDoctorName;
  patient.updatedAt = nowIso();
}

function resolveDoctor(doctorId: string | null, doctorSlug: string | null) {
  const fromId = doctorId
    ? DEMO_DOCTORS.find((d) => d.id === doctorId)
    : undefined;
  const fromSlug = doctorSlug
    ? DEMO_DOCTORS.find((d) => d.slug === doctorSlug)
    : undefined;
  const doc = fromId ?? fromSlug;
  if (!doc) {
    return {
      doctorId: null,
      doctorSlug: null,
      doctorName: "Any available doctor",
      doctorImageSrc: "",
    };
  }
  return {
    doctorId: doc.id,
    doctorSlug: doc.slug,
    doctorName: doc.name,
    doctorImageSrc: doc.imageSrc,
  };
}

function appendTimeline(
  appointment: ConsoleAppointment,
  event: Omit<ConsoleAppointmentTimelineEvent, "id">,
) {
  appointment.timeline.push({
    ...event,
    id: `tl_${appointment.id}_${appointment.timeline.length + 1}`,
  });
}

const delay = (ms = 280) => new Promise((r) => setTimeout(r, ms));

export async function mockFetchPatients() {
  await delay();
  return [...getStore().patients];
}

export async function mockFetchPatientById(id: string) {
  await delay();
  const patient = getStore().patients.find((p) => p.id === id);
  if (!patient) throw new Error("Patient not found");
  return { ...patient };
}

export async function mockFetchAppointments() {
  await delay();
  return [...getStore().appointments];
}

export async function mockFetchAppointmentById(id: string) {
  await delay();
  const row = getStore().appointments.find((a) => a.id === id);
  if (!row) throw new Error("Appointment not found");
  return { ...row };
}

export async function mockFetchAppointmentStats(): Promise<AppointmentStats> {
  await delay(120);
  return computeAppointmentStats(getStore().appointments);
}

export async function mockFetchPatientStats(): Promise<PatientStats> {
  await delay(120);
  return computePatientStats(getStore().patients);
}

export function computeAppointmentStats(
  appointments: ConsoleAppointment[],
): AppointmentStats {
  const todayKey = format(new Date(), "yyyy-MM-dd");
  const todayStart = startOfDay(new Date());

  let today = 0;
  let upcoming = 0;
  const counts: Record<AppointmentStatus, number> = {
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
    rescheduled: 0,
    no_show: 0,
  };

  for (const apt of appointments) {
    counts[apt.status] += 1;
    if (apt.appointmentDate === todayKey) today += 1;
    const d = parseISO(apt.appointmentDate);
    if (
      !isBefore(d, todayStart) &&
      ["pending", "confirmed", "rescheduled"].includes(apt.status)
    ) {
      upcoming += 1;
    }
  }

  return {
    total: appointments.length,
    today,
    upcoming,
    pending: counts.pending,
    confirmed: counts.confirmed,
    completed: counts.completed,
    cancelled: counts.cancelled,
    noShow: counts.no_show,
    rescheduled: counts.rescheduled,
  };
}

export function computePatientStats(patients: ConsolePatient[]): PatientStats {
  const active = patients.filter((p) => !p.archived);
  return {
    total: active.length,
    newPatients: active.filter((p) => p.patientType === "new").length,
    returning: active.filter((p) => p.patientType === "existing").length,
    withUpcoming: active.filter((p) => p.stats.upcoming > 0).length,
    withCompleted: active.filter((p) => p.stats.completed > 0).length,
    archived: patients.filter((p) => p.archived).length,
  };
}

export async function mockCreatePatient(input: ConsolePatientInput) {
  await delay();
  const data = getStore();
  const existing = data.patients.find(
    (p) =>
      p.phone === input.phone.trim() &&
      p.phoneCountryCode === input.phoneCountryCode &&
      !p.archived,
  );
  if (existing) return { ...existing };

  const created = nowIso();
  const patient: ConsolePatient = {
    id: `pat_${Date.now()}`,
    patientId: nextPatientCode(data.patients),
    fullName: input.fullName.trim(),
    phoneCountryCode: input.phoneCountryCode,
    phone: input.phone.trim(),
    email: input.email.trim(),
    patientType: input.patientType,
    administrativeNotes: input.administrativeNotes.trim(),
    archived: false,
    registeredAt: created,
    updatedAt: created,
    lastVisitedDoctorId: null,
    lastVisitedDoctorName: null,
    lastAppointmentDate: null,
    nextAppointmentDate: null,
    stats: { total: 0, completed: 0, upcoming: 0, cancelled: 0 },
    activity: [
      {
        id: `act_${Date.now()}`,
        type: "registered",
        at: created,
        summary: "Patient added by administrator (demo).",
      },
    ],
  };
  data.patients.unshift(patient);
  return { ...patient };
}

export async function mockUpdatePatient(
  id: string,
  input: ConsolePatientInput,
) {
  await delay();
  const data = getStore();
  const patient = data.patients.find((p) => p.id === id);
  if (!patient) throw new Error("Patient not found");
  patient.fullName = input.fullName.trim();
  patient.phoneCountryCode = input.phoneCountryCode;
  patient.phone = input.phone.trim();
  patient.email = input.email.trim();
  patient.patientType = input.patientType;
  patient.administrativeNotes = input.administrativeNotes.trim();
  patient.updatedAt = nowIso();
  patient.activity.unshift({
    id: `act_${Date.now()}`,
    type: "note_added",
    at: patient.updatedAt,
    summary: "Patient details updated (demo).",
  });
  return { ...patient };
}

export async function mockArchivePatient(id: string) {
  await delay();
  const patient = getStore().patients.find((p) => p.id === id);
  if (!patient) throw new Error("Patient not found");
  patient.archived = true;
  patient.updatedAt = nowIso();
  patient.activity.unshift({
    id: `act_${Date.now()}`,
    type: "archived",
    at: patient.updatedAt,
    summary: "Patient archived — appointment history retained (demo).",
  });
  return { ...patient };
}

export async function mockCreateAppointment(input: ConsoleAppointmentInput) {
  await delay(400);
  const data = getStore();
  let patient: ConsolePatient;

  if (input.patientId) {
    const found = data.patients.find((p) => p.id === input.patientId);
    if (!found) throw new Error("Patient not found");
    patient = found;
  } else if (input.newPatient) {
    patient = await mockCreatePatient({
      fullName: input.newPatient.fullName,
      phoneCountryCode: input.newPatient.phoneCountryCode,
      phone: input.newPatient.phone,
      email: input.newPatient.email,
      patientType: input.newPatient.patientType,
      administrativeNotes: input.newPatient.administrativeNotes ?? "",
    });
  } else {
    throw new Error("Select or create a patient");
  }

  const treatment = getBookingTreatmentBySlug(input.treatmentSlug);
  const doctor = resolveDoctor(input.doctorId, input.doctorSlug);
  const created = nowIso();

  const appointment: ConsoleAppointment = {
    id: `apt_${Date.now()}`,
    referenceId: generateDemoBookingReference(),
    patientId: patient.id,
    patientName: patient.fullName,
    patientPhone: patient.phone,
    patientEmail: patient.email,
    phoneCountryCode: patient.phoneCountryCode,
    patientType: input.patientType,
    bookingFor: input.bookingFor,
    treatmentSlug: input.treatmentSlug,
    treatmentName: treatment?.name ?? input.treatmentSlug,
    durationMinutes: input.durationMinutes,
    ...doctor,
    appointmentDate: input.appointmentDate,
    startTime: input.startTime,
    endTime: input.endTime,
    status: input.status,
    bookingSource: input.bookingSource,
    reasonForVisit: input.reasonForVisit.trim(),
    patientNotes: input.patientNotes.trim(),
    internalNotes: input.internalNotes.trim(),
    rescheduleReason: input.rescheduleReason,
    createdAt: created,
    updatedAt: created,
    timeline: [
      {
        id: `tl_${Date.now()}`,
        type: "created",
        at: created,
        summary: "Appointment created in admin console (demo).",
      },
    ],
  };

  data.appointments.unshift(appointment);
  patient.activity.unshift({
    id: `act_${Date.now()}`,
    type: "appointment_booked",
    at: created,
    summary: `Appointment ${appointment.referenceId} scheduled.`,
    appointmentId: appointment.id,
  });
  syncPatientFromAppointments(patient.id);
  return { ...appointment };
}

export async function mockUpdateAppointment(
  id: string,
  input: ConsoleAppointmentInput,
) {
  await delay(400);
  const data = getStore();
  const appointment = data.appointments.find((a) => a.id === id);
  if (!appointment) throw new Error("Appointment not found");

  const prevSchedule = {
    appointmentDate: appointment.appointmentDate,
    startTime: appointment.startTime,
    endTime: appointment.endTime,
  };
  const scheduleChanged =
    prevSchedule.appointmentDate !== input.appointmentDate ||
    prevSchedule.startTime !== input.startTime;

  if (input.patientId && input.patientId !== appointment.patientId) {
    const patient = data.patients.find((p) => p.id === input.patientId);
    if (!patient) throw new Error("Patient not found");
    const oldPatientId = appointment.patientId;
    appointment.patientId = patient.id;
    appointment.patientName = patient.fullName;
    appointment.patientPhone = patient.phone;
    appointment.patientEmail = patient.email;
    appointment.phoneCountryCode = patient.phoneCountryCode;
    syncPatientFromAppointments(oldPatientId);
  }

  const treatment = getBookingTreatmentBySlug(input.treatmentSlug);
  const doctor = resolveDoctor(input.doctorId, input.doctorSlug);

  appointment.patientType = input.patientType;
  appointment.bookingFor = input.bookingFor;
  appointment.treatmentSlug = input.treatmentSlug;
  appointment.treatmentName = treatment?.name ?? input.treatmentSlug;
  appointment.durationMinutes = input.durationMinutes;
  appointment.doctorId = doctor.doctorId;
  appointment.doctorSlug = doctor.doctorSlug;
  appointment.doctorName = doctor.doctorName;
  appointment.doctorImageSrc = doctor.doctorImageSrc;
  appointment.appointmentDate = input.appointmentDate;
  appointment.startTime = input.startTime;
  appointment.endTime = input.endTime;
  appointment.status = input.status;
  appointment.bookingSource = input.bookingSource;
  appointment.reasonForVisit = input.reasonForVisit.trim();
  appointment.patientNotes = input.patientNotes.trim();
  appointment.internalNotes = input.internalNotes.trim();
  appointment.rescheduleReason = input.rescheduleReason;
  if (scheduleChanged) {
    appointment.previousSchedule = prevSchedule;
    if (input.status !== "rescheduled") {
      appointment.status = "rescheduled";
    }
    appendTimeline(appointment, {
      type: "rescheduled",
      at: nowIso(),
      summary:
        input.rescheduleReason?.trim() ||
        `Rescheduled to ${input.appointmentDate} ${input.startTime} (demo).`,
    });
  } else {
    appendTimeline(appointment, {
      type: "updated",
      at: nowIso(),
      summary: "Appointment details updated (demo).",
    });
  }
  appointment.updatedAt = nowIso();
  syncPatientFromAppointments(appointment.patientId);
  return { ...appointment };
}

export async function mockSetAppointmentStatus(
  id: string,
  status: AppointmentStatus,
  note?: string,
) {
  await delay(320);
  const appointment = getStore().appointments.find((a) => a.id === id);
  if (!appointment) throw new Error("Appointment not found");
  appointment.status = status;
  appointment.updatedAt = nowIso();
  const typeMap: Record<AppointmentStatus, ConsoleAppointmentTimelineEvent["type"]> = {
    pending: "updated",
    confirmed: "confirmed",
    completed: "completed",
    cancelled: "cancelled",
    rescheduled: "rescheduled",
    no_show: "no_show",
  };
  appendTimeline(appointment, {
    type: typeMap[status],
    at: appointment.updatedAt,
    summary:
      note?.trim() ||
      `Status set to ${status.replace("_", " ")} (demo).`,
  });
  const patient = getStore().patients.find((p) => p.id === appointment.patientId);
  if (patient) {
    const actType =
      status === "confirmed"
        ? "appointment_confirmed"
        : status === "completed"
          ? "appointment_completed"
          : status === "cancelled"
            ? "appointment_cancelled"
            : status === "rescheduled"
              ? "appointment_rescheduled"
              : "appointment_booked";
    patient.activity.unshift({
      id: `act_${Date.now()}`,
      type: actType,
      at: appointment.updatedAt,
      summary: `${appointment.referenceId} — ${status}`,
      appointmentId: appointment.id,
    });
  }
  syncPatientFromAppointments(appointment.patientId);
  return { ...appointment };
}

export async function mockDeleteAppointment(id: string) {
  await delay(300);
  const data = getStore();
  const apt = data.appointments.find((a) => a.id === id);
  if (!apt) throw new Error("Appointment not found");
  data.appointments = data.appointments.filter((a) => a.id !== id);
  syncPatientFromAppointments(apt.patientId);
  return { id };
}

export async function mockDeleteAppointments(ids: string[]) {
  await delay(400);
  const set = new Set(ids);
  const data = getStore();
  const touched = new Set<string>();
  data.appointments = data.appointments.filter((a) => {
    if (set.has(a.id)) {
      touched.add(a.patientId);
      return false;
    }
    return true;
  });
  touched.forEach((pid) => syncPatientFromAppointments(pid));
  return { count: ids.length };
}

/** Test helper — resets in-memory demo data */
export function resetClinicMockStore() {
  store = null;
}