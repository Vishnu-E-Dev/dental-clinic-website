import { env } from "../config/env.js";
import {
  getFromAddress,
  getMailTransporter,
  isEmailConfigured,
} from "../config/email.js";
import {
  EmailNotification,
  toConsoleEmailNotification,
} from "../models/emailNotification.model.js";
import { buildEmailContent } from "../emails/templates/appointmentEmails.js";
import { logger } from "../utils/logger.js";

/**
 * Queue + send an appointment email with duplicate prevention and retries.
 * Never throws to callers when used via safe wrappers — returns tracking doc.
 */
export async function queueAndSendEmail({
  appointment,
  type,
  dedupeKey,
  scheduleFingerprint = "",
  forceResend = false,
  context,
}) {
  if (!appointment?.patientEmail) {
    logger.warn("Skip email — missing patient email", {
      type,
      referenceId: appointment?.referenceId,
    });
    return null;
  }

  if (!isEmailConfigured()) {
    logger.warn("Skip email — SMTP not configured", { type });
    return null;
  }

  let notification = await EmailNotification.findOne({ dedupeKey });

  if (notification) {
    if (notification.status === "sent" && !forceResend) {
      logger.info("Skip duplicate email", {
        type,
        dedupeKey,
        id: String(notification._id),
      });
      return notification;
    }
    if (
      (notification.status === "queued" || notification.status === "sending") &&
      !forceResend
    ) {
      return notification;
    }
  } else {
    notification = await EmailNotification.create({
      appointment: appointment.id || appointment._id,
      appointmentReference: appointment.referenceId,
      type,
      dedupeKey,
      toEmail: String(appointment.patientEmail).toLowerCase(),
      toName: appointment.patientName || "",
      subject: "Pending",
      status: "queued",
      maxAttempts: env.EMAIL_MAX_RETRIES,
      scheduleFingerprint,
      payloadSnapshot: {
        referenceId: appointment.referenceId,
        appointmentDate: appointment.appointmentDate,
        startTime: appointment.startTime,
        endTime: appointment.endTime,
        status: appointment.status,
      },
    });
  }

  const content = buildEmailContent(type, context);
  notification.subject = content.subject;
  notification.toEmail = String(appointment.patientEmail).toLowerCase();
  notification.toName = appointment.patientName || "";
  notification.scheduleFingerprint = scheduleFingerprint;
  notification.status = "sending";
  if (forceResend) {
    notification.lastResentAt = new Date();
    // Allow another full retry budget on manual resend.
    notification.attempts = 0;
    notification.lastError = "";
  }
  await notification.save();

  return deliverNotification(notification, content);
}

async function deliverNotification(notification, content) {
  const transporter = getMailTransporter();
  const from = getFromAddress();
  if (!transporter || !from) {
    notification.status = "skipped";
    notification.skippedReason = "SMTP not configured";
    await notification.save();
    return notification;
  }

  const maxAttempts = notification.maxAttempts || env.EMAIL_MAX_RETRIES;
  notification.attempts += 1;

  try {
    const info = await transporter.sendMail({
      from,
      to: notification.toName
        ? `"${notification.toName}" <${notification.toEmail}>`
        : notification.toEmail,
      subject: content.subject,
      text: content.text,
      html: content.html,
      headers: {
        "X-DentalCare-Notification": notification.type,
        "X-DentalCare-Reference": notification.appointmentReference,
      },
    });

    notification.status = "sent";
    notification.sentAt = new Date();
    notification.providerMessageId = info.messageId || "";
    notification.nextRetryAt = null;
    notification.lastError = "";
    notification.attemptLog.push({
      at: new Date(),
      success: true,
      error: "",
      messageId: info.messageId || "",
    });
    await notification.save();
    logger.info("Email sent", {
      type: notification.type,
      to: notification.toEmail,
      referenceId: notification.appointmentReference,
      messageId: info.messageId,
    });
    return notification;
  } catch (error) {
    const lastError = error.message || "Send failed";
    notification.lastError = lastError.slice(0, 1000);
    notification.attemptLog.push({
      at: new Date(),
      success: false,
      error: lastError.slice(0, 1000),
      messageId: "",
    });
    notification.status = "failed";
    notification.nextRetryAt =
      notification.attempts < maxAttempts
        ? new Date(Date.now() + (env.EMAIL_RETRY_INTERVAL_MS || 60_000))
        : null;
    await notification.save();
    logger.error("Email send attempt failed", {
      type: notification.type,
      attempt: notification.attempts,
      message: lastError,
      nextRetryAt: notification.nextRetryAt,
    });
    return notification;
  }
}

/** Process failed emails whose nextRetryAt has passed. */
export async function processDueEmailRetries(limit = 20) {
  if (!isEmailConfigured()) return { processed: 0 };

  const due = await EmailNotification.find({
    status: "failed",
    nextRetryAt: { $lte: new Date() },
    $expr: { $lt: ["$attempts", "$maxAttempts"] },
  })
    .sort({ nextRetryAt: 1 })
    .limit(limit);

  let processed = 0;
  for (const notification of due) {
    try {
      const appointmentLike = {
        id: String(notification.appointment),
        referenceId: notification.appointmentReference,
        patientEmail: notification.toEmail,
        patientName: notification.toName,
        ...(notification.payloadSnapshot || {}),
      };
      // Rebuild minimal context from snapshot — prefer live appointment when available.
      const { Appointment } = await import("../models/appointment.model.js");
      const { toConsoleAppointment } = await import(
        "../models/appointment.model.js"
      );
      const {
        buildAppointmentEmailContext,
      } = await import("../emails/format.js");

      const live = await Appointment.findById(notification.appointment).lean();
      const dto = live
        ? toConsoleAppointment(live)
        : {
            ...appointmentLike,
            treatmentName: "Appointment",
            doctorName: "Clinic team",
            phoneCountryCode: "+91",
            patientPhone: "",
          };
      const context = buildAppointmentEmailContext(dto);
      const content = buildEmailContent(notification.type, context);
      notification.status = "sending";
      await notification.save();
      await deliverNotification(notification, content);
      processed += 1;
    } catch (error) {
      logger.error("Retry job failed for notification", {
        id: String(notification._id),
        message: error.message,
      });
    }
  }
  return { processed };
}

export async function resendEmailNotification(id) {
  const notification = await EmailNotification.findById(id);
  if (!notification) {
    const err = new Error("Email notification not found");
    err.statusCode = 404;
    throw err;
  }

  const { Appointment, toConsoleAppointment } = await import(
    "../models/appointment.model.js"
  );
  const { buildAppointmentEmailContext } = await import("../emails/format.js");

  const live = await Appointment.findById(notification.appointment).lean();
  if (!live) {
    const err = new Error("Linked appointment not found");
    err.statusCode = 404;
    throw err;
  }

  const dto = toConsoleAppointment(live);
  const context = buildAppointmentEmailContext(dto);
  return queueAndSendEmail({
    appointment: dto,
    type: notification.type,
    dedupeKey: notification.dedupeKey,
    scheduleFingerprint: notification.scheduleFingerprint,
    forceResend: true,
    context,
  });
}

export async function listEmailsForAppointment(appointmentId) {
  const rows = await EmailNotification.find({ appointment: appointmentId })
    .sort({ createdAt: -1 })
    .lean();
  return rows.map((row) => toConsoleEmailNotification(row));
}

export async function listFailedEmails({ page = 1, pageSize = 20 } = {}) {
  const filter = { status: "failed" };
  const total = await EmailNotification.countDocuments(filter);
  const rows = await EmailNotification.find(filter)
    .sort({ updatedAt: -1 })
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .lean();
  return {
    items: rows.map((row) => toConsoleEmailNotification(row)),
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  };
}

export function safeQueueEmail(taskPromise) {
  Promise.resolve(taskPromise).catch((error) => {
    logger.error("Background email task failed", {
      message: error?.message || String(error),
    });
  });
}

/**
 * Send a one-off transactional email (enquiry replies, staff alerts, etc.).
 * Does not use the appointment EmailNotification collection.
 */
export async function sendTransactionalEmail({
  to,
  toName = "",
  subject,
  html,
  text,
  replyTo,
  headers = {},
}) {
  if (!isEmailConfigured()) {
    return { sent: false, reason: "SMTP is not configured" };
  }
  const transporter = getMailTransporter();
  const from = getFromAddress();
  if (!transporter || !from) {
    return { sent: false, reason: "SMTP transporter unavailable" };
  }

  try {
    const info = await transporter.sendMail({
      from,
      to: toName ? `"${toName}" <${to}>` : to,
      subject,
      html,
      text,
      replyTo,
      headers,
    });
    logger.info("Transactional email sent", {
      to,
      subject,
      messageId: info.messageId,
    });
    return { sent: true, messageId: info.messageId || "" };
  } catch (error) {
    logger.error("Transactional email failed", {
      to,
      subject,
      message: error.message,
    });
    return { sent: false, reason: error.message || "Send failed" };
  }
}
