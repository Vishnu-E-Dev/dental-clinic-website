/** Format helpers for appointment emails (IST / en-IN). */

const TIME_ZONE = "Asia/Kolkata";

export function scheduleFingerprint(appointment) {
  return [
    appointment.appointmentDate,
    appointment.startTime,
    appointment.endTime,
  ].join("|");
}

export function formatAppointmentDate(isoDate) {
  try {
    const d = new Date(`${isoDate}T00:00:00+05:30`);
    return new Intl.DateTimeFormat("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: TIME_ZONE,
    }).format(d);
  } catch {
    return isoDate;
  }
}

export function formatTimeRange(startTime, endTime) {
  const fmt = (t) => {
    const [h, m] = String(t).split(":").map(Number);
    const d = new Date(Date.UTC(2000, 0, 1, h, m));
    return new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    }).format(d);
  };
  try {
    return `${fmt(startTime)} – ${fmt(endTime)}`;
  } catch {
    return `${startTime} – ${endTime}`;
  }
}

export function formatPhone(countryCode, phone) {
  const code = String(countryCode || "+91").trim();
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length === 10) {
    return `${code} ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return `${code} ${digits || phone || ""}`.trim();
}

export function appointmentStartsAt(appointment) {
  // Clinic local time stored as date + HH:mm without TZ → treat as IST.
  return new Date(
    `${appointment.appointmentDate}T${appointment.startTime}:00+05:30`,
  );
}

export function buildAppointmentEmailContext(appointment, extras = {}) {
  return {
    patientName: appointment.patientName,
    patientEmail: appointment.patientEmail,
    patientPhone: formatPhone(
      appointment.phoneCountryCode,
      appointment.patientPhone,
    ),
    referenceId: appointment.referenceId,
    treatmentName: appointment.treatmentName,
    doctorName: appointment.doctorName || "Any available doctor",
    appointmentDateLabel: formatAppointmentDate(appointment.appointmentDate),
    timeRangeLabel: formatTimeRange(appointment.startTime, appointment.endTime),
    appointmentDate: appointment.appointmentDate,
    startTime: appointment.startTime,
    endTime: appointment.endTime,
    status: appointment.status,
    bookingSource: appointment.bookingSource,
    reasonForVisit: appointment.reasonForVisit || "",
    previousSchedule: appointment.previousSchedule
      ? {
          dateLabel: formatAppointmentDate(
            appointment.previousSchedule.appointmentDate,
          ),
          timeRangeLabel: formatTimeRange(
            appointment.previousSchedule.startTime,
            appointment.previousSchedule.endTime,
          ),
        }
      : null,
    rescheduleReason: appointment.rescheduleReason || "",
    ...extras,
  };
}
