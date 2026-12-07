import mongoose from "mongoose";

export const EMAIL_NOTIFICATION_TYPES = [
  "booking_received",
  "appointment_confirmed",
  "appointment_rescheduled",
  "appointment_cancelled",
  "appointment_reminder_24h",
];

export const EMAIL_NOTIFICATION_STATUSES = [
  "queued",
  "sending",
  "sent",
  "failed",
  "skipped",
];

const attemptSchema = new mongoose.Schema(
  {
    at: { type: Date, required: true },
    success: { type: Boolean, required: true },
    error: { type: String, default: "", maxlength: 1000 },
    messageId: { type: String, default: "", maxlength: 320 },
  },
  { _id: false },
);

const emailNotificationSchema = new mongoose.Schema(
  {
    appointment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      required: true,
      index: true,
    },
    appointmentReference: {
      type: String,
      required: true,
      trim: true,
      maxlength: 32,
      index: true,
    },
    type: {
      type: String,
      enum: EMAIL_NOTIFICATION_TYPES,
      required: true,
      index: true,
    },
    /** Unique key preventing duplicate sends for the same event/schedule. */
    dedupeKey: {
      type: String,
      required: true,
      unique: true,
      maxlength: 220,
    },
    toEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    toName: { type: String, trim: true, default: "", maxlength: 100 },
    subject: { type: String, required: true, trim: true, maxlength: 200 },
    status: {
      type: String,
      enum: EMAIL_NOTIFICATION_STATUSES,
      default: "queued",
      index: true,
    },
    attempts: { type: Number, default: 0, min: 0 },
    maxAttempts: { type: Number, default: 3, min: 1, max: 10 },
    attemptLog: { type: [attemptSchema], default: [] },
    lastError: { type: String, default: "", maxlength: 1000 },
    providerMessageId: { type: String, default: "", maxlength: 320 },
    scheduleFingerprint: {
      type: String,
      default: "",
      maxlength: 64,
    },
    payloadSnapshot: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    nextRetryAt: { type: Date, default: null, index: true },
    sentAt: { type: Date, default: null },
    lastResentAt: { type: Date, default: null },
    skippedReason: { type: String, default: "", maxlength: 320 },
  },
  { timestamps: true },
);

emailNotificationSchema.index({ status: 1, nextRetryAt: 1 });
emailNotificationSchema.index({ appointment: 1, type: 1, createdAt: -1 });

export function toConsoleEmailNotification(doc) {
  if (!doc) return null;
  const raw = typeof doc.toObject === "function" ? doc.toObject() : doc;
  return {
    id: String(raw._id),
    appointmentId: raw.appointment ? String(raw.appointment) : "",
    appointmentReference: raw.appointmentReference,
    type: raw.type,
    toEmail: raw.toEmail,
    toName: raw.toName || "",
    subject: raw.subject,
    status: raw.status,
    attempts: raw.attempts,
    maxAttempts: raw.maxAttempts,
    lastError: raw.lastError || "",
    providerMessageId: raw.providerMessageId || "",
    scheduleFingerprint: raw.scheduleFingerprint || "",
    sentAt: raw.sentAt ? new Date(raw.sentAt).toISOString() : null,
    lastResentAt: raw.lastResentAt
      ? new Date(raw.lastResentAt).toISOString()
      : null,
    nextRetryAt: raw.nextRetryAt
      ? new Date(raw.nextRetryAt).toISOString()
      : null,
    createdAt: raw.createdAt
      ? new Date(raw.createdAt).toISOString()
      : new Date().toISOString(),
    updatedAt: raw.updatedAt
      ? new Date(raw.updatedAt).toISOString()
      : new Date().toISOString(),
  };
}

export const EmailNotification =
  mongoose.models.EmailNotification ||
  mongoose.model("EmailNotification", emailNotificationSchema);
