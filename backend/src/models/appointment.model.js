import mongoose from "mongoose";

export const APPOINTMENT_STATUSES = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
  "rescheduled",
  "no_show",
];

export const BOOKING_SOURCES = ["website", "admin"];
export const BOOKING_FOR = ["self", "someone_else"];
export const PATIENT_TYPES = ["new", "existing"];

export const ACTIVE_BOOKING_STATUSES = ["pending", "confirmed", "rescheduled"];

export const TIMELINE_TYPES = [
  "created",
  "confirmed",
  "rescheduled",
  "completed",
  "cancelled",
  "no_show",
  "note",
  "updated",
];

const timelineSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: { type: String, enum: TIMELINE_TYPES, required: true },
    at: { type: Date, required: true },
    summary: { type: String, required: true, maxlength: 320 },
  },
  { _id: false },
);

const previousScheduleSchema = new mongoose.Schema(
  {
    appointmentDate: { type: String, required: true, maxlength: 10 },
    startTime: { type: String, required: true, maxlength: 5 },
    endTime: { type: String, required: true, maxlength: 5 },
  },
  { _id: false },
);

const appointmentSchema = new mongoose.Schema(
  {
    referenceId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 32,
      index: true,
    },
    referenceSeq: { type: Number, required: true, unique: true, index: true },

    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
      index: true,
    },
    patientName: { type: String, required: true, trim: true, maxlength: 100 },
    patientPhone: { type: String, required: true, trim: true, maxlength: 12 },
    patientEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    phoneCountryCode: { type: String, required: true, trim: true, maxlength: 8 },
    patientType: {
      type: String,
      enum: PATIENT_TYPES,
      default: "new",
    },
    bookingFor: {
      type: String,
      enum: BOOKING_FOR,
      default: "self",
    },

    treatmentSlug: { type: String, required: true, trim: true, maxlength: 96 },
    treatmentName: { type: String, required: true, trim: true, maxlength: 160 },
    durationMinutes: { type: Number, required: true, min: 15, max: 240 },

    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      default: null,
      index: true,
    },
    doctorSlug: { type: String, trim: true, default: null, maxlength: 96 },
    doctorName: { type: String, trim: true, default: "Any available doctor", maxlength: 160 },
    doctorImageSrc: { type: String, trim: true, default: "" },

    appointmentDate: {
      type: String,
      required: true,
      trim: true,
      maxlength: 10,
      index: true,
    },
    startTime: { type: String, required: true, trim: true, maxlength: 5 },
    endTime: { type: String, required: true, trim: true, maxlength: 5 },

    status: {
      type: String,
      enum: APPOINTMENT_STATUSES,
      default: "pending",
      index: true,
    },
    bookingSource: {
      type: String,
      enum: BOOKING_SOURCES,
      default: "website",
      index: true,
    },

    reasonForVisit: { type: String, trim: true, default: "", maxlength: 500 },
    patientNotes: { type: String, trim: true, default: "", maxlength: 2000 },
    internalNotes: { type: String, trim: true, default: "", maxlength: 2000 },
    rescheduleReason: { type: String, trim: true, default: "", maxlength: 500 },
    previousSchedule: { type: previousScheduleSchema, default: null },

    consentContact: { type: Boolean, default: false },
    privacyAccepted: { type: Boolean, default: false },

    timeline: { type: [timelineSchema], default: [] },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },
  },
  { timestamps: true },
);

appointmentSchema.index({
  doctor: 1,
  appointmentDate: 1,
  startTime: 1,
  status: 1,
});
appointmentSchema.index({ appointmentDate: 1, startTime: 1 });
appointmentSchema.index({ patientName: "text", patientPhone: "text", patientEmail: "text", referenceId: "text" });

export function timelineEvent(type, summary, at = new Date()) {
  return {
    id: `evt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    type,
    at,
    summary,
  };
}

export function toConsoleAppointment(doc) {
  if (!doc) return null;
  const raw = typeof doc.toObject === "function" ? doc.toObject() : doc;
  const patientId =
    raw.patient?._id != null
      ? String(raw.patient._id)
      : raw.patient
        ? String(raw.patient)
        : "";
  const doctorId =
    raw.doctor?._id != null
      ? String(raw.doctor._id)
      : raw.doctor
        ? String(raw.doctor)
        : null;

  return {
    id: String(raw._id),
    referenceId: raw.referenceId,
    patientId,
    patientName: raw.patientName,
    patientPhone: raw.patientPhone,
    patientEmail: raw.patientEmail,
    phoneCountryCode: raw.phoneCountryCode,
    patientType: raw.patientType,
    bookingFor: raw.bookingFor,
    treatmentSlug: raw.treatmentSlug,
    treatmentName: raw.treatmentName,
    durationMinutes: raw.durationMinutes,
    doctorId,
    doctorSlug: raw.doctorSlug || null,
    doctorName: raw.doctorName || "Any available doctor",
    doctorImageSrc: raw.doctorImageSrc || "",
    appointmentDate: raw.appointmentDate,
    startTime: raw.startTime,
    endTime: raw.endTime,
    status: raw.status,
    bookingSource: raw.bookingSource,
    reasonForVisit: raw.reasonForVisit || "",
    patientNotes: raw.patientNotes || "",
    internalNotes: raw.internalNotes || "",
    consentContact: Boolean(raw.consentContact),
    privacyAccepted: Boolean(raw.privacyAccepted),
    rescheduleReason: raw.rescheduleReason || undefined,
    previousSchedule: raw.previousSchedule
      ? {
          appointmentDate: raw.previousSchedule.appointmentDate,
          startTime: raw.previousSchedule.startTime,
          endTime: raw.previousSchedule.endTime,
        }
      : undefined,
    createdAt:
      raw.createdAt instanceof Date
        ? raw.createdAt.toISOString()
        : String(raw.createdAt || new Date().toISOString()),
    updatedAt:
      raw.updatedAt instanceof Date
        ? raw.updatedAt.toISOString()
        : String(raw.updatedAt || new Date().toISOString()),
    timeline: (raw.timeline || []).map((event) => ({
      id: event.id,
      type: event.type,
      at:
        event.at instanceof Date
          ? event.at.toISOString()
          : String(event.at),
      summary: event.summary,
    })),
  };
}

export const Appointment =
  mongoose.models.Appointment ||
  mongoose.model("Appointment", appointmentSchema);
