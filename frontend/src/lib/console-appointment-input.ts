import type {
  ConsoleAppointment,
  ConsoleAppointmentInput,
} from "@/types/console-appointment";

export function appointmentToInput(
  apt: ConsoleAppointment,
  patch?: Partial<ConsoleAppointmentInput>,
): ConsoleAppointmentInput {
  return {
    patientId: apt.patientId,
    patientType: apt.patientType,
    bookingFor: apt.bookingFor,
    treatmentSlug: apt.treatmentSlug,
    doctorId: apt.doctorId,
    doctorSlug: apt.doctorSlug,
    appointmentDate: apt.appointmentDate,
    startTime: apt.startTime,
    endTime: apt.endTime,
    durationMinutes: apt.durationMinutes,
    status: apt.status,
    bookingSource: apt.bookingSource,
    reasonForVisit: apt.reasonForVisit,
    patientNotes: apt.patientNotes,
    internalNotes: apt.internalNotes,
    rescheduleReason: apt.rescheduleReason,
    ...patch,
  };
}