import mongoose from "mongoose";

export const WORKING_DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export const PUBLISH_STATUSES = ["draft", "published"];

const doctorSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 96,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 160 },
    designation: {
      type: String,
      trim: true,
      default: "Consultant Dentist",
      maxlength: 160,
    },
    qualification: { type: String, trim: true, default: "BDS", maxlength: 240 },
    specialty: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
      index: true,
    },
    experienceLabel: { type: String, trim: true, default: "", maxlength: 120 },
    yearsExperience: { type: Number, default: 0, min: 0, max: 80 },
    initials: { type: String, trim: true, default: "DR", maxlength: 8 },

    imageSrc: { type: String, trim: true, default: "" },
    imagePublicId: { type: String, trim: true, default: "" },
    imageWidth: { type: Number, default: null },
    imageHeight: { type: Number, default: null },
    imageAlt: { type: String, trim: true, default: "", maxlength: 240 },

    portraitSrc: { type: String, trim: true, default: "" },
    portraitPublicId: { type: String, trim: true, default: "" },
    additionalImages: { type: [String], default: [] },

    shortBio: { type: String, trim: true, default: "", maxlength: 500 },
    bio: { type: String, trim: true, default: "", maxlength: 8000 },
    philosophy: { type: String, trim: true, default: "", maxlength: 2000 },

    focusAreas: { type: [String], default: [] },
    education: { type: [String], default: [] },
    clinicalExpertise: { type: [String], default: [] },
    certifications: { type: [String], default: [] },
    achievements: { type: [String], default: [] },
    languages: { type: [String], default: [] },
    memberships: { type: [String], default: [] },

    workingDays: {
      type: [String],
      enum: WORKING_DAYS,
      default: [],
    },
    consultationHours: { type: String, trim: true, default: "", maxlength: 120 },
    availabilityNote: { type: String, trim: true, default: "", maxlength: 240 },
    isAvailable: { type: Boolean, default: true },

    isFeatured: { type: Boolean, default: false, index: true },
    showOnHomepage: { type: Boolean, default: false, index: true },
    sortOrder: { type: Number, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
    publishStatus: {
      type: String,
      enum: PUBLISH_STATUSES,
      default: "draft",
      index: true,
    },

    metaTitle: { type: String, trim: true, default: "", maxlength: 160 },
    metaDescription: { type: String, trim: true, default: "", maxlength: 320 },
    ogImageSrc: { type: String, trim: true, default: "" },
    ogImagePublicId: { type: String, trim: true, default: "" },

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

doctorSchema.index({ name: "text", specialty: "text", qualification: "text" });
doctorSchema.index({ isActive: 1, publishStatus: 1, sortOrder: 1 });
doctorSchema.index({ specialty: 1, isActive: 1 });

export function toConsoleDoctor(doc) {
  if (!doc) return null;
  const raw = typeof doc.toObject === "function" ? doc.toObject() : doc;
  return {
    id: String(raw._id),
    slug: raw.slug,
    name: raw.name,
    designation: raw.designation,
    qualification: raw.qualification,
    specialty: raw.specialty,
    experienceLabel: raw.experienceLabel,
    yearsExperience: raw.yearsExperience,
    initials: raw.initials,
    imageSrc: raw.imageSrc,
    imageAlt: raw.imageAlt,
    portraitSrc: raw.portraitSrc || undefined,
    additionalImages: raw.additionalImages || [],
    shortBio: raw.shortBio,
    bio: raw.bio,
    philosophy: raw.philosophy,
    focusAreas: raw.focusAreas || [],
    education: raw.education || [],
    clinicalExpertise: raw.clinicalExpertise || [],
    certifications: raw.certifications || [],
    achievements: raw.achievements || [],
    languages: raw.languages || [],
    memberships: raw.memberships || [],
    workingDays: raw.workingDays || [],
    consultationHours: raw.consultationHours,
    availabilityNote: raw.availabilityNote,
    isAvailable: raw.isAvailable,
    isFeatured: raw.isFeatured,
    showOnHomepage: raw.showOnHomepage,
    sortOrder: raw.sortOrder,
    isActive: raw.isActive,
    publishStatus: raw.publishStatus,
    metaTitle: raw.metaTitle,
    metaDescription: raw.metaDescription,
    ogImageSrc: raw.ogImageSrc,
    createdAt: raw.createdAt?.toISOString?.() ?? raw.createdAt,
    updatedAt: raw.updatedAt?.toISOString?.() ?? raw.updatedAt,
    imagePublicId: raw.imagePublicId || "",
    portraitPublicId: raw.portraitPublicId || "",
  };
}

export const Doctor =
  mongoose.models.Doctor || mongoose.model("Doctor", doctorSchema);