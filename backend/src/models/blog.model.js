import mongoose from "mongoose";

export const BLOG_STATUSES = ["published", "draft", "archived"];

export const BLOG_CATEGORIES = [
  "Oral Health & Hygiene",
  "Cosmetic Dentistry",
  "Dental Implants",
  "Orthodontics & Clear Aligners",
  "Pediatric Dentistry",
  "Preventive Dentistry",
  "Dental Technology",
  "Treatment Aftercare",
  "Clinic News & Updates",
];

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
      index: true,
    },
    excerpt: { type: String, required: true, trim: true, maxlength: 600 },
    category: {
      type: String,
      required: true,
      enum: BLOG_CATEGORIES,
      index: true,
    },
    authorName: { type: String, required: true, trim: true, maxlength: 120 },
    authorRole: { type: String, trim: true, default: "", maxlength: 160 },
    authorImageSrc: { type: String, trim: true, default: "", maxlength: 2000 },
    authorImagePublicId: { type: String, trim: true, default: "", maxlength: 500 },
    tags: { type: [String], default: [] },
    imageSrc: { type: String, trim: true, default: "", maxlength: 2000 },
    imagePublicId: { type: String, trim: true, default: "", maxlength: 500 },
    imageAlt: { type: String, trim: true, default: "", maxlength: 240 },
    contentHtml: { type: String, required: true, default: "", maxlength: 200000 },
    readingTimeMinutes: { type: Number, default: 5, min: 1, max: 120 },
    featured: { type: Boolean, default: false, index: true },
    trending: { type: Boolean, default: false, index: true },
    status: {
      type: String,
      enum: BLOG_STATUSES,
      default: "draft",
      index: true,
    },
    seoTitle: { type: String, trim: true, default: "", maxlength: 160 },
    seoDescription: { type: String, trim: true, default: "", maxlength: 320 },
    relatedTreatmentSlugs: { type: [String], default: [] },
    publishedAt: { type: Date, default: null, index: true },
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

blogSchema.index({ title: "text", excerpt: "text", tags: "text", authorName: "text" });
blogSchema.index({ status: 1, publishedAt: -1 });
blogSchema.index({ category: 1, status: 1 });

export function toConsoleBlog(doc) {
  if (!doc) return null;
  const raw = typeof doc.toObject === "function" ? doc.toObject() : doc;
  return {
    id: String(raw._id),
    title: raw.title,
    slug: raw.slug,
    excerpt: raw.excerpt,
    category: raw.category,
    authorName: raw.authorName,
    authorRole: raw.authorRole || "",
    authorImageSrc: raw.authorImageSrc || "",
    authorImagePublicId: raw.authorImagePublicId || "",
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    imageSrc: raw.imageSrc || "",
    imagePublicId: raw.imagePublicId || "",
    imageAlt: raw.imageAlt || "",
    contentHtml: raw.contentHtml || "",
    readingTimeMinutes: raw.readingTimeMinutes ?? 5,
    featured: Boolean(raw.featured),
    trending: Boolean(raw.trending),
    status: raw.status,
    seoTitle: raw.seoTitle || "",
    seoDescription: raw.seoDescription || "",
    relatedTreatmentSlugs: Array.isArray(raw.relatedTreatmentSlugs)
      ? raw.relatedTreatmentSlugs
      : [],
    publishedAt: raw.publishedAt ? new Date(raw.publishedAt).toISOString() : null,
    updatedAt: raw.updatedAt ? new Date(raw.updatedAt).toISOString() : null,
    createdAt: raw.createdAt ? new Date(raw.createdAt).toISOString() : null,
  };
}

export function toPublicBlog(doc) {
  const blog = toConsoleBlog(doc);
  if (!blog) return null;
  return {
    id: blog.id,
    slug: blog.slug,
    title: blog.title,
    excerpt: blog.excerpt,
    category: blog.category,
    publishedAt: blog.publishedAt,
    updatedAt: blog.updatedAt,
    readingTimeMinutes: blog.readingTimeMinutes,
    imageSrc: blog.imageSrc,
    imageAlt: blog.imageAlt || blog.title,
    author: {
      name: blog.authorName,
      role: blog.authorRole,
      imageSrc: blog.authorImageSrc,
      imageAlt: blog.authorName,
    },
    tags: blog.tags,
    featured: blog.featured,
    trending: blog.trending,
    contentHtml: blog.contentHtml,
    seoTitle: blog.seoTitle || blog.title,
    seoDescription: blog.seoDescription || blog.excerpt,
    relatedTreatmentSlugs: blog.relatedTreatmentSlugs,
  };
}

export const Blog =
  mongoose.models.Blog || mongoose.model("Blog", blogSchema);
