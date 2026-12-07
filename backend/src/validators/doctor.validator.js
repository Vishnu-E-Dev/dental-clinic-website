import { z } from "zod";
import { WORKING_DAYS, PUBLISH_STATUSES } from "../models/doctor.model.js";

const stringList = z.array(z.string().trim().min(1).max(240)).max(40).default([]);

const workingDay = z.enum(WORKING_DAYS);

export const doctorBodySchema = z.object({
  slug: z.string().trim().min(2).max(96).optional(),
  name: z.string().trim().min(2).max(160),
  designation: z.string().trim().max(160).optional().default("Consultant Dentist"),
  qualification: z.string().trim().max(240).optional().default("BDS"),
  specialty: z.string().trim().min(2).max(120),
  experienceLabel: z.string().trim().max(120).optional().default(""),
  yearsExperience: z.coerce.number().int().min(0).max(80).default(0),
  initials: z.string().trim().max(8).optional(),
  imageSrc: z.string().trim().max(2000).optional().default(""),
  imagePublicId: z.string().trim().max(500).optional().default(""),
  imageWidth: z.coerce.number().int().positive().nullable().optional(),
  imageHeight: z.coerce.number().int().positive().nullable().optional(),
  imageAlt: z.string().trim().max(240).optional().default(""),
  portraitSrc: z.string().trim().max(2000).optional().default(""),
  portraitPublicId: z.string().trim().max(500).optional().default(""),
  additionalImages: z.array(z.string().trim().url().or(z.string().trim().min(1))).max(12).optional().default([]),
  shortBio: z.string().trim().max(500).optional().default(""),
  bio: z.string().trim().max(8000).optional().default(""),
  philosophy: z.string().trim().max(2000).optional().default(""),
  focusAreas: stringList,
  education: stringList,
  clinicalExpertise: stringList,
  certifications: stringList,
  achievements: stringList,
  languages: stringList,
  memberships: stringList,
  workingDays: z.array(workingDay).max(7).optional().default([]),
  consultationHours: z.string().trim().max(120).optional().default(""),
  availabilityNote: z.string().trim().max(240).optional().default(""),
  isAvailable: z.boolean().optional().default(true),
  isFeatured: z.boolean().optional().default(false),
  showOnHomepage: z.boolean().optional().default(false),
  sortOrder: z.coerce.number().int().min(0).max(10000).optional().default(0),
  isActive: z.boolean().optional().default(true),
  publishStatus: z.enum(PUBLISH_STATUSES).optional().default("draft"),
  metaTitle: z.string().trim().max(160).optional().default(""),
  metaDescription: z.string().trim().max(320).optional().default(""),
  ogImageSrc: z.string().trim().max(2000).optional().default(""),
  ogImagePublicId: z.string().trim().max(500).optional().default(""),
});

export const doctorUpdateSchema = doctorBodySchema.partial().extend({
  name: z.string().trim().min(2).max(160).optional(),
  specialty: z.string().trim().min(2).max(120).optional(),
});

export const doctorListQuerySchema = z.object({
  search: z.string().trim().optional().default(""),
  specialty: z.string().trim().optional().default(""),
  status: z.enum(["all", "active", "inactive"]).optional().default("all"),
  featured: z.enum(["true", "false", ""]).optional().default(""),
  publishStatus: z.enum(["draft", "published", "all", ""]).optional().default(""),
  sort: z
    .enum([
      "name-asc",
      "name-desc",
      "experience-desc",
      "experience-asc",
      "order-asc",
      "order-desc",
      "created-desc",
      "updated-desc",
      "updated-asc",
    ])
    .optional()
    .default("created-desc"),
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(20),
});

export const statusSchema = z.object({
  isActive: z.boolean(),
});

export const publishSchema = z.object({
  publishStatus: z.enum(PUBLISH_STATUSES),
});

export const featuredSchema = z.object({
  isFeatured: z.boolean(),
});

export const reorderSchema = z.object({
  orders: z
    .array(
      z.object({
        id: z.string().min(1),
        sortOrder: z.coerce.number().int().min(0),
      }),
    )
    .min(1)
    .max(200),
});

export const bulkDeleteSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).max(100),
});

export const bulkStatusSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).max(100),
  isActive: z.boolean(),
});