import mongoose from "mongoose";

export const ENQUIRY_STATUSES = [
  "new",
  "pending",
  "contacted",
  "resolved",
  "closed",
];

export const ENQUIRY_INQUIRY_TYPES = [
  "general",
  "appointment",
  "treatment",
  "payment",
  "feedback",
  "other",
];

export const ENQUIRY_SOURCES = ["contact_page", "home_cta", "treatment_page"];

export const ENQUIRY_SOURCE_LABELS = {
  contact_page: "Contact form",
  home_cta: "Homepage CTA",
  treatment_page: "Treatment page",
};

export const ENQUIRY_INQUIRY_TYPE_LABELS = {
  general: "General Inquiry",
  appointment: "Appointment Inquiry",
  treatment: "Dental Treatment Inquiry",
  payment: "Payment and Insurance",
  feedback: "Feedback",
  other: "Other",
};

const replySchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    body: { type: String, required: true, maxlength: 5000 },
    createdAt: { type: Date, required: true },
    authorName: { type: String, required: true, maxlength: 120 },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },
    emailSent: { type: Boolean, default: false },
    emailError: { type: String, default: "", maxlength: 500 },
  },
  { _id: false },
);

const enquirySchema = new mongoose.Schema(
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

    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
      index: true,
    },
    phone: { type: String, required: true, trim: true, maxlength: 24 },
    subject: { type: String, trim: true, default: "", maxlength: 140 },
    inquiryType: {
      type: String,
      enum: ENQUIRY_INQUIRY_TYPES,
      required: true,
      index: true,
    },
    message: { type: String, trim: true, default: "", maxlength: 2500 },
    privacyConsent: { type: Boolean, default: false },

    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: "new",
      index: true,
    },
    source: {
      type: String,
      enum: ENQUIRY_SOURCES,
      default: "contact_page",
      index: true,
    },
    sourceLabel: { type: String, trim: true, default: "Contact form", maxlength: 80 },
    treatmentInterest: { type: String, trim: true, default: "", maxlength: 160 },

    internalNotes: { type: String, trim: true, default: "", maxlength: 4000 },
    replies: { type: [replySchema], default: [] },

    /** Soft spam / duplicate fingerprint (email + message hash window). */
    fingerprint: { type: String, trim: true, default: "", maxlength: 80, index: true },

    ip: { type: String, trim: true, default: "", maxlength: 64 },
    userAgent: { type: String, trim: true, default: "", maxlength: 400 },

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

enquirySchema.index({
  fullName: "text",
  email: "text",
  phone: "text",
  subject: "text",
  message: "text",
  referenceId: "text",
});
enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ status: 1, createdAt: -1 });

export function toConsoleEnquiry(doc) {
  if (!doc) return null;
  const raw = typeof doc.toObject === "function" ? doc.toObject() : doc;
  return {
    id: String(raw._id),
    referenceId: raw.referenceId,
    fullName: raw.fullName,
    email: raw.email,
    phone: raw.phone,
    subject: raw.subject,
    inquiryType: raw.inquiryType,
    inquiryTypeLabel:
      ENQUIRY_INQUIRY_TYPE_LABELS[raw.inquiryType] || raw.inquiryType,
    message: raw.message,
    privacyConsent: Boolean(raw.privacyConsent),
    status: raw.status,
    source: raw.source,
    sourceLabel:
      raw.sourceLabel || ENQUIRY_SOURCE_LABELS[raw.source] || "Contact form",
    treatmentInterest: raw.treatmentInterest || undefined,
    internalNotes: raw.internalNotes || "",
    createdAt:
      raw.createdAt instanceof Date
        ? raw.createdAt.toISOString()
        : String(raw.createdAt || new Date().toISOString()),
    updatedAt:
      raw.updatedAt instanceof Date
        ? raw.updatedAt.toISOString()
        : String(raw.updatedAt || new Date().toISOString()),
    replies: (raw.replies || []).map((reply) => ({
      id: reply.id,
      body: reply.body,
      createdAt:
        reply.createdAt instanceof Date
          ? reply.createdAt.toISOString()
          : String(reply.createdAt),
      authorName: reply.authorName,
      emailSent: Boolean(reply.emailSent),
      emailError: reply.emailError || "",
    })),
  };
}

export const Enquiry =
  mongoose.models.Enquiry || mongoose.model("Enquiry", enquirySchema);
