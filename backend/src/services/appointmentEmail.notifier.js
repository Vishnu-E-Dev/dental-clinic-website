import {
  buildAppointmentEmailContext,
  scheduleFingerprint,
} from "../emails/format.js";
import { safeQueueEmail, queueAndSendEmail } from "./email.service.js";
import { logger } from "../utils/logger.js";

function dedupe(appointment, type, fingerprint = "") {
  const fp = fingerprint || scheduleFingerprint(appointment);
  return `${appointment.id}:${type}:${fp}`;
}

/**
 * Fire-and-forget appointment emails after successful DB writes.
 * Failures are logged/tracked and must never break booking APIs.
 */
export function notifyAppointmentBooked(appointment) {
  if (!appointment?.patientEmail) return;

  const context = buildAppointmentEmailContext(appointment);
  const fp = scheduleFingerprint(appointment);

  if (appointment.status === "confirmed") {
    safeQueueEmail(
      queueAndSendEmail({
        appointment,
        type: "appointment_confirmed",
        dedupeKey: dedupe(appointment, "appointment_confirmed", fp),
        scheduleFingerprint: fp,
        context,
      }),
    );
    return;
  }

  safeQueueEmail(
    queueAndSendEmail({
      appointment,
      type: "booking_received",
      dedupeKey: dedupe(appointment, "booking_received", fp),
      scheduleFingerprint: fp,
      context,
    }),
  );
}

export function notifyAppointmentConfirmed(appointment) {
  if (!appointment?.patientEmail) return;
  const context = buildAppointmentEmailContext(appointment);
  const fp = scheduleFingerprint(appointment);
  safeQueueEmail(
    queueAndSendEmail({
      appointment,
      type: "appointment_confirmed",
      dedupeKey: dedupe(appointment, "appointment_confirmed", fp),
      scheduleFingerprint: fp,
      context,
    }),
  );
}

export function notifyAppointmentRescheduled(appointment) {
  if (!appointment?.patientEmail) return;
  const context = buildAppointmentEmailContext(appointment);
  const fp = scheduleFingerprint(appointment);
  safeQueueEmail(
    queueAndSendEmail({
      appointment,
      type: "appointment_rescheduled",
      dedupeKey: dedupe(appointment, "appointment_rescheduled", fp),
      scheduleFingerprint: fp,
      context,
    }),
  );
}

export function notifyAppointmentCancelled(appointment) {
  if (!appointment?.patientEmail) return;
  const context = buildAppointmentEmailContext(appointment);
  // One cancellation notice per appointment (not schedule-bound).
  const dedupeKey = `${appointment.id}:appointment_cancelled`;
  safeQueueEmail(
    queueAndSendEmail({
      appointment,
      type: "appointment_cancelled",
      dedupeKey,
      scheduleFingerprint: scheduleFingerprint(appointment),
      context,
    }),
  );
}

export function notifyAppointmentStatusChange(appointment, previousStatus) {
  try {
    if (!appointment) return;
    if (appointment.status === previousStatus) return;

    if (appointment.status === "confirmed") {
      notifyAppointmentConfirmed(appointment);
      return;
    }
    if (appointment.status === "cancelled") {
      notifyAppointmentCancelled(appointment);
      return;
    }
    if (appointment.status === "rescheduled") {
      notifyAppointmentRescheduled(appointment);
    }
  } catch (error) {
    logger.error("notifyAppointmentStatusChange failed", {
      message: error.message,
    });
  }
}
