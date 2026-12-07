import { z } from "zod";
import { BLOG_CATEGORIES, BLOG_STATUSES } from "../models/blog.model.js";

const tagsSchema = z
  .union([
    z.array(z.string().trim().min(1).max(48)).max(24),
    z.string().trim(),
  ])
  .optional()
  .transform((value) => {
    if (!value) return [];
    if (Array.isArray(value)) return value.map((t) => t.trim()).filter(Boolean);
    return value
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 24);
  });

export const blogBodySchema = z.object({
  title: z.string().trim().min(4).max(200),
  slug: z.string().trim().min(3).max(120).optional(),
  excerpt: z.string().trim().min(12).max(600),
  category: z.enum(BLOG_CATEGORIES),
  authorName: z.string().trim().min(2).max(120),
  authorRole: z.string().trim().max(160).optional().default(""),
  authorImageSrc: z.string().trim().max(2000).optional().default(""),
  authorImagePublicId: z.string().trim().max(500).optional().default(""),
  tags: tagsSchema,
  imageSrc: z.string().trim().min(1).max(2000),
  imagePublicId: z.string().trim().max(500).optional().default(""),
  imageAlt: z.string().trim().max(240).optional().default(""),
  contentHtml: z.string().trim().min(20).max(200000),
  readingTimeMinutes: z.coerce.number().int().min(1).max(120).optional().default(5),
  featured: z.boolean().optional().default(false),
  trending: z.boolean().optional().default(false),
  status: z.enum(BLOG_STATUSES).optional().default("draft"),
  seoTitle: z.string().trim().max(160).optional().default(""),
  seoDescription: z.string().trim().max(320).optional().default(""),
  relatedTreatmentSlugs: z
    .array(z.string().trim().min(1).max(96))
    .max(20)
    .optional()
    .default([]),
});

export const blogUpdateSchema = blogBodySchema.partial().extend({
  title: z.string().trim().min(4).max(200).optional(),
  excerpt: z.string().trim().min(12).max(600).optional(),
  category: z.enum(BLOG_CATEGORIES).optional(),
  authorName: z.string().trim().min(2).max(120).optional(),
  imageSrc: z.string().trim().min(1).max(2000).optional(),
  contentHtml: z.string().trim().min(20).max(200000).optional(),
});

export const blogListQuerySchema = z.object({
  search: z.string().trim().optional().default(""),
  status: z
    .enum(["all", "published", "draft", "archived"])
    .optional()
    .default("all"),
  category: z.string().trim().optional().default("all"),
  featured: z.enum(["true", "false", ""]).optional().default(""),
  trending: z.enum(["true", "false", ""]).optional().default(""),
  sort: z
    .enum([
      "newest",
      "oldest",
      "title-asc",
      "title-desc",
      "status-asc",
      "updated-desc",
    ])
    .optional()
    .default("newest"),
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(8),
});

export const blogPublicListQuerySchema = z.object({
  search: z.string().trim().optional().default(""),
  category: z.string().trim().optional().default("all"),
  featured: z.enum(["true", "false", ""]).optional().default(""),
  trending: z.enum(["true", "false", ""]).optional().default(""),
  limit: z.coerce.number().int().min(1).max(50).optional().default(24),
  homepage: z.enum(["true", "false", ""]).optional().default(""),
});

export const blogStatusSchema = z.object({
  status: z.enum(BLOG_STATUSES),
});

export const blogFeaturedSchema = z.object({
  featured: z.boolean(),
});

export const blogTrendingSchema = z.object({
  trending: z.boolean(),
});
