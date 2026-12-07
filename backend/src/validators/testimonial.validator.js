import { z } from "zod";
import {
  TESTIMONIAL_MEDIA_TYPES,
  TESTIMONIAL_STATUSES,
} from "../models/testimonial.model.js";

export const testimonialBodySchema = z
  .object({
    patientName: z.string().trim().min(2).max(120),
    treatment: z.string().trim().min(2).max(160),
    quote: z.string().trim().min(12).max(2000),
    rating: z.coerce.number().int().min(1).max(5).default(5),
    imageSrc: z.string().trim().max(2000).optional().default(""),
    imagePublicId: z.string().trim().max(500).optional().default(""),
    mediaType: z.enum(TESTIMONIAL_MEDIA_TYPES).optional().default("image"),
    videoUrl: z.string().trim().max(2000).optional().default(""),
    featured: z.boolean().optional().default(false),
    status: z.enum(TESTIMONIAL_STATUSES).optional().default("pending"),
    consentGiven: z.boolean().optional().default(true),
    sortOrder: z.coerce.number().int().min(0).max(10000).optional().default(0),
  })
  .superRefine((value, ctx) => {
    if (value.mediaType === "image" && !value.imageSrc?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["imageSrc"],
        message: "Profile image is required for image testimonials",
      });
    }
    if (value.mediaType === "video" && !value.videoUrl?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["videoUrl"],
        message: "Video URL is required for video testimonials",
      });
    }
  });

export const testimonialUpdateSchema = z
  .object({
    patientName: z.string().trim().min(2).max(120).optional(),
    treatment: z.string().trim().min(2).max(160).optional(),
    quote: z.string().trim().min(12).max(2000).optional(),
    rating: z.coerce.number().int().min(1).max(5).optional(),
    imageSrc: z.string().trim().max(2000).optional(),
    imagePublicId: z.string().trim().max(500).optional(),
    mediaType: z.enum(TESTIMONIAL_MEDIA_TYPES).optional(),
    videoUrl: z.string().trim().max(2000).optional(),
    featured: z.boolean().optional(),
    status: z.enum(TESTIMONIAL_STATUSES).optional(),
    consentGiven: z.boolean().optional(),
    sortOrder: z.coerce.number().int().min(0).max(10000).optional(),
  })
  .superRefine((value, ctx) => {
    if (value.mediaType === "image" && value.imageSrc !== undefined && !value.imageSrc.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["imageSrc"],
        message: "Profile image cannot be empty",
      });
    }
    if (value.mediaType === "video" && value.videoUrl !== undefined && !value.videoUrl.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["videoUrl"],
        message: "Video URL cannot be empty",
      });
    }
  });

export const testimonialListQuerySchema = z.object({
  search: z.string().trim().optional().default(""),
  status: z
    .enum(["all", "published", "pending", "hidden"])
    .optional()
    .default("all"),
  featured: z.enum(["all", "featured", "standard", ""]).optional().default("all"),
  sort: z
    .enum([
      "newest",
      "oldest",
      "rating-desc",
      "name-asc",
      "status-asc",
      "updated-desc",
    ])
    .optional()
    .default("newest"),
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(8),
});

export const testimonialPublicListQuerySchema = z.object({
  featured: z.enum(["true", "false", ""]).optional().default(""),
  limit: z.coerce.number().int().min(1).max(50).optional().default(12),
  homepage: z.enum(["true", "false", ""]).optional().default(""),
});

export const testimonialStatusSchema = z.object({
  status: z.enum(TESTIMONIAL_STATUSES),
});

export const testimonialFeaturedSchema = z.object({
  featured: z.boolean(),
});
