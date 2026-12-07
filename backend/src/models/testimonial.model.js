import mongoose from "mongoose";

export const TESTIMONIAL_STATUSES = ["published", "pending", "hidden"];
export const TESTIMONIAL_MEDIA_TYPES = ["image", "video"];

const testimonialSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true, trim: true, maxlength: 120 },
    treatment: { type: String, required: true, trim: true, maxlength: 160 },
    quote: { type: String, required: true, trim: true, maxlength: 2000 },
    rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
    imageSrc: { type: String, trim: true, default: "", maxlength: 2000 },
    imagePublicId: { type: String, trim: true, default: "", maxlength: 500 },
    mediaType: {
      type: String,
      enum: TESTIMONIAL_MEDIA_TYPES,
      default: "image",
    },
    videoUrl: { type: String, trim: true, default: "", maxlength: 2000 },
    featured: { type: Boolean, default: false, index: true },
    status: {
      type: String,
      enum: TESTIMONIAL_STATUSES,
      default: "pending",
      index: true,
    },
    consentGiven: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0, index: true },
    submittedAt: { type: Date, default: Date.now, index: true },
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

testimonialSchema.index({
  patientName: "text",
  treatment: "text",
  quote: "text",
});
testimonialSchema.index({ status: 1, featured: -1, submittedAt: -1 });

export function toConsoleTestimonial(doc) {
  if (!doc) return null;
  const raw = typeof doc.toObject === "function" ? doc.toObject() : doc;
  return {
    id: String(raw._id),
    patientName: raw.patientName,
    treatment: raw.treatment,
    quote: raw.quote,
    rating: raw.rating,
    imageSrc: raw.imageSrc || "",
    imagePublicId: raw.imagePublicId || "",
    mediaType: raw.mediaType || "image",
    videoUrl: raw.videoUrl || "",
    featured: Boolean(raw.featured),
    status: raw.status,
    consentGiven: raw.consentGiven !== false,
    sortOrder: raw.sortOrder ?? 0,
    submittedAt: raw.submittedAt
      ? new Date(raw.submittedAt).toISOString()
      : raw.createdAt
        ? new Date(raw.createdAt).toISOString()
        : null,
    updatedAt: raw.updatedAt ? new Date(raw.updatedAt).toISOString() : null,
    createdAt: raw.createdAt ? new Date(raw.createdAt).toISOString() : null,
  };
}

export function toPublicTestimonial(doc) {
  const item = toConsoleTestimonial(doc);
  if (!item) return null;
  return {
    id: item.id,
    quote: item.quote,
    name: item.patientName,
    treatment: item.treatment,
    rating: item.rating,
    imageSrc: item.imageSrc || undefined,
    mediaType: item.mediaType,
    videoUrl: item.videoUrl || undefined,
    featured: item.featured,
  };
}

export const Testimonial =
  mongoose.models.Testimonial ||
  mongoose.model("Testimonial", testimonialSchema);
