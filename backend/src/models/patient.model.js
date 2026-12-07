import mongoose from "mongoose";

export const PATIENT_TYPES = ["new", "existing"];
export const PATIENT_SOURCES = ["admin", "website"];
export const PATIENT_ACTIVITY_TYPES = [
  "registered",
  "appointment_booked",
  "appointment_confirmed",
  "appointment_rescheduled",
  "appointment_completed",
  "appointment_cancelled",
  "note_added",
  "updated",
  "archived",
  "restored",
];

const activitySchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: { type: String, enum: PATIENT_ACTIVITY_TYPES, required: true },
    at: { type: Date, required: true },
    summary: { type: String, required: true, maxlength: 240 },
    appointmentId: { type: String, default: null },
  },
  { _id: false },
);

const statsSchema = new mongoose.Schema(
  {
    total: { type: Number, default: 0, min: 0 },
    completed: { type: Number, default: 0, min: 0 },
    upcoming: { type: Number, default: 0, min: 0 },
    cancelled: { type: Number, default: 0, min: 0 },
  },
  { _id: false },
);

const patientSchema = new mongoose.Schema(
  {
    patientId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 24,
      index: true,
    },
    patientIdSeq: { type: Number, required: true, unique: true, index: true },
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    phoneCountryCode: {
      type: String,
      required: true,
      trim: true,
      maxlength: 8,
    },
    phone: { type: String, required: true, trim: true, maxlength: 12 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    patientType: {
      type: String,
      enum: PATIENT_TYPES,
      default: "new",
      index: true,
    },
    administrativeNotes: { type: String, trim: true, default: "", maxlength: 2000 },
    source: {
      type: String,
      enum: PATIENT_SOURCES,
      default: "admin",
      index: true,
    },
    archived: { type: Boolean, default: false, index: true },
    archivedAt: { type: Date, default: null },

    lastVisitedDoctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      default: null,
    },
    lastVisitedDoctorName: { type: String, trim: true, default: "", maxlength: 160 },
    lastAppointmentDate: { type: String, trim: true, default: null, maxlength: 10 },
    nextAppointmentDate: { type: String, trim: true, default: null, maxlength: 10 },
    lastAppointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    stats: {
      type: statsSchema,
      default: () => ({ total: 0, completed: 0, upcoming: 0, cancelled: 0 }),
    },
    activity: { type: [activitySchema], default: [] },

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

patientSchema.index({ phoneCountryCode: 1, phone: 1 }, { unique: true });
patientSchema.index({ email: 1 }, { unique: true });
patientSchema.index({ archived: 1, createdAt: -1 });
patientSchema.index({ archived: 1, patientType: 1 });
patientSchema.index({ archived: 1, "stats.upcoming": 1 });
patientSchema.index({ archived: 1, "stats.completed": 1 });
patientSchema.index({ archived: 1, "stats.total": -1 });
patientSchema.index({ fullName: 1 });
patientSchema.index({
  fullName: "text",
  email: "text",
  patientId: "text",
  phone: "text",
});

const LIST_PROJECTION = {
  patientId: 1,
  fullName: 1,
  phoneCountryCode: 1,
  phone: 1,
  email: 1,
  patientType: 1,
  archived: 1,
  archivedAt: 1,
  createdAt: 1,
  updatedAt: 1,
  lastVisitedDoctorId: 1,
  lastVisitedDoctorName: 1,
  lastAppointmentDate: 1,
  nextAppointmentDate: 1,
  stats: 1,
  source: 1,
};

function iso(value) {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") return value;
  return null;
}

export function toConsolePatient(doc, { includeActivity = true } = {}) {
  if (!doc) return null;
  const raw = typeof doc.toObject === "function" ? doc.toObject() : doc;
  const createdAt = iso(raw.createdAt);
  return {
    id: String(raw._id),
    patientId: raw.patientId,
    fullName: raw.fullName,
    phoneCountryCode: raw.phoneCountryCode,
    phone: raw.phone,
    email: raw.email,
    patientType: raw.patientType,
    administrativeNotes: raw.administrativeNotes ?? "",
    archived: Boolean(raw.archived),
    registeredAt: createdAt || new Date().toISOString(),
    updatedAt: iso(raw.updatedAt) ?? createdAt,
    lastVisitedDoctorId: raw.lastVisitedDoctorId
      ? String(raw.lastVisitedDoctorId)
      : null,
    lastVisitedDoctorName: raw.lastVisitedDoctorName || null,
    lastAppointmentDate: raw.lastAppointmentDate || null,
    nextAppointmentDate: raw.nextAppointmentDate || null,
    lastAppointmentId: raw.lastAppointmentId
      ? String(raw.lastAppointmentId)
      : null,
    stats: {
      total: raw.stats?.total ?? 0,
      completed: raw.stats?.completed ?? 0,
      upcoming: raw.stats?.upcoming ?? 0,
      cancelled: raw.stats?.cancelled ?? 0,
    },
    activity: includeActivity
      ? (raw.activity || []).map((event) => ({
          id: event.id,
          type: event.type,
          at: iso(event.at) ?? event.at,
          summary: event.summary,
          appointmentId: event.appointmentId || undefined,
        }))
      : [],
    source: raw.source || "admin",
  };
}

export { LIST_PROJECTION };

export const Patient =
  mongoose.models.Patient || mongoose.model("Patient", patientSchema);