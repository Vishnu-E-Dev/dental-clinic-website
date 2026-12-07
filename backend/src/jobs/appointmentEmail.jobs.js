import cron from "node-cron";
import { env } from "../config/env.js";
import { isEmailConfigured } from "../config/email.js";
import {
  Appointment,
  ACTIVE_BOOKING_STATUSES,
  toConsoleAppointment,
} from "../models/appointment.model.js";
import {
  buildAppointmentEmailContext,
  appointmentStartsAt,
  scheduleFingerprint,
} from "../emails/format.js";
import {
  processDueEmailRetries,
  queueAndSendEmail,
} from "../services/email.service.js";
import { logger } from "../utils/logger.js";

let started = false;
const tasks = [];

/**
 * Persistent in-process scheduler:
 * - 24h appointment reminders (Mongo-tracked, deduped)
 * - failed email retries
 */
export function startAppointmentEmailJobs() {
  if (started) return;
  started = true;

  if (!isEmailConfigured()) {
    logger.warn("Email jobs not started — SMTP is not configured");
    return;
  }

  const reminderExpr = env.REMINDER_CRON || "*/15 * * * *";
  if (!cron.validate(reminderExpr)) {
    logger.error("Invalid REMINDER_CRON expression", { reminderExpr });
    return;
  }

  const reminderTask = cron.schedule(reminderExpr, () => {
    void runReminderSweep().catch((error) => {
      logger.error("Reminder sweep failed", { message: error.message });
    });
  });
  tasks.push(reminderTask);

  const retryTask = cron.schedule("*/5 * * * *", () => {
    void processDueEmailRetries().catch((error) => {
      logger.error("Email retry sweep failed", { message: error.message });
    });
  });
  tasks.push(retryTask);

  logger.info("Appointment email jobs started", {
    reminderCron: reminderExpr,
    reminderHoursBefore: env.REMINDER_HOURS_BEFORE,
  });

  // Warm pass shortly after boot.
  setTimeout(() => {
    void runReminderSweep().catch(() => {});
    void processDueEmailRetries().catch(() => {});
  }, 8_000).unref?.();
}

export function stopAppointmentEmailJobs() {
  for (const task of tasks) {
    try {
      task.stop();
    } catch {
      /* ignore */
    }
  }
  tasks.length = 0;
  started = false;
}

export async function runReminderSweep() {
  if (!isEmailConfigured()) return { sent: 0 };

  const hoursBefore = env.REMINDER_HOURS_BEFORE || 24;
  const windowMinutes = env.REMINDER_WINDOW_MINUTES || 30;
  const now = Date.now();
  const target = now + hoursBefore * 60 * 60 * 1000;
  const windowMs = windowMinutes * 60 * 1000;
  const windowStart = new Date(target - windowMs / 2);
  const windowEnd = new Date(target + windowMs / 2);

  // Pull a few days of active appointments and filter in JS for IST start times.
  const dayStart = new Date(windowStart.getTime() - 12 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);
  const dayEnd = new Date(windowEnd.getTime() + 12 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

  const docs = await Appointment.find({
    status: { $in: ACTIVE_BOOKING_STATUSES },
    appointmentDate: { $gte: dayStart, $lte: dayEnd },
  }).lean();

  let sent = 0;
  for (const doc of docs) {
    const starts = appointmentStartsAt(doc);
    if (Number.isNaN(starts.getTime())) continue;
    if (starts < windowStart || starts > windowEnd) continue;

    const appointment = toConsoleAppointment(doc);
    const fp = scheduleFingerprint(appointment);
    const dedupeKey = `${appointment.id}:appointment_reminder_24h:${fp}`;
    const context = buildAppointmentEmailContext(appointment);

    const result = await queueAndSendEmail({
      appointment,
      type: "appointment_reminder_24h",
      dedupeKey,
      scheduleFingerprint: fp,
      context,
    });
    if (result?.status === "sent") sent += 1;
  }

  if (sent > 0) {
    logger.info("Reminder emails sent", { sent, windowStart, windowEnd });
  }
  return { sent };
}
