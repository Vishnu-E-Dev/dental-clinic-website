import mongoose from "mongoose";
import { Blog, toConsoleBlog, toPublicBlog } from "../models/blog.model.js";
import { ApiError } from "../utils/apiError.js";
import {
  deleteCloudinaryAsset,
  uploadImageBuffer,
} from "./cloudinary.service.js";

const BLOG_FOLDER = "dental-clinic/blogs";

function assertObjectId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid blog id");
  }
}

function slugify(title) {
  return String(title || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

async function ensureUniqueSlug(base, excludeId) {
  let slug = base || `blog-${Date.now()}`;
  let i = 0;
  while (true) {
    const candidate = i === 0 ? slug : `${slug}-${i}`;
    const filter = { slug: candidate };
    if (excludeId) filter._id = { $ne: excludeId };
    const exists = await Blog.exists(filter);
    if (!exists) return candidate;
    i += 1;
  }
}

function sortSpec(sort) {
  switch (sort) {
    case "oldest":
      return { createdAt: 1 };
    case "title-asc":
      return { title: 1 };
    case "title-desc":
      return { title: -1 };
    case "status-asc":
      return { status: 1, updatedAt: -1 };
    case "updated-desc":
      return { updatedAt: -1 };
    case "newest":
    default:
      return { createdAt: -1 };
  }
}

function normalizePayload(input, { existing } = {}) {
  const title = (input.title ?? existing?.title ?? "").trim();
  const excerpt = (input.excerpt ?? existing?.excerpt ?? "").trim();
  const status = input.status ?? existing?.status ?? "draft";
  let publishedAt = existing?.publishedAt ?? null;
  if (status === "published") {
    publishedAt = existing?.publishedAt || new Date();
  } else if (status === "draft" || status === "archived") {
    if (input.status && input.status !== "published") {
      publishedAt = status === "published" ? publishedAt : existing?.publishedAt || null;
    }
  }
  if (input.status === "published" && !publishedAt) {
    publishedAt = new Date();
  }
  if (input.status && input.status !== "published" && existing?.status === "published") {
    // keep publishedAt history when archiving/drafting
    publishedAt = existing.publishedAt;
  }

  return {
    title,
    excerpt,
    category: input.category ?? existing?.category,
    authorName: (input.authorName ?? existing?.authorName ?? "").trim(),
    authorRole: (input.authorRole ?? existing?.authorRole ?? "").trim(),
    authorImageSrc: (input.authorImageSrc ?? existing?.authorImageSrc ?? "").trim(),
    authorImagePublicId: (
      input.authorImagePublicId ??
      existing?.authorImagePublicId ??
      ""
    ).trim(),
    tags: Array.isArray(input.tags)
      ? input.tags
      : existing?.tags || [],
    imageSrc: (input.imageSrc ?? existing?.imageSrc ?? "").trim(),
    imagePublicId: (input.imagePublicId ?? existing?.imagePublicId ?? "").trim(),
    imageAlt:
      (input.imageAlt ?? existing?.imageAlt ?? "").trim() || title || "Blog image",
    contentHtml: (input.contentHtml ?? existing?.contentHtml ?? "").trim(),
    readingTimeMinutes:
      Number(input.readingTimeMinutes ?? existing?.readingTimeMinutes ?? 5) || 5,
    featured: Boolean(input.featured ?? existing?.featured ?? false),
    trending: Boolean(input.trending ?? existing?.trending ?? false),
    status,
    seoTitle:
      (input.seoTitle ?? existing?.seoTitle ?? "").trim() || title,
    seoDescription:
      (input.seoDescription ?? existing?.seoDescription ?? "").trim() || excerpt,
    relatedTreatmentSlugs: Array.isArray(input.relatedTreatmentSlugs)
      ? input.relatedTreatmentSlugs
      : existing?.relatedTreatmentSlugs || [],
    publishedAt:
      status === "published"
        ? publishedAt || new Date()
        : existing?.publishedAt || null,
  };
}

export async function listBlogs(query) {
  const filter = {};
  if (query.search) {
    filter.$text = { $search: query.search };
  }
  if (query.status && query.status !== "all") {
    filter.status = query.status;
  }
  if (query.category && query.category !== "all") {
    filter.category = query.category;
  }
  if (query.featured === "true") filter.featured = true;
  if (query.featured === "false") filter.featured = false;
  if (query.trending === "true") filter.trending = true;
  if (query.trending === "false") filter.trending = false;

  const page = query.page;
  const pageSize = query.pageSize;
  const skip = (page - 1) * pageSize;

  const [total, rows] = await Promise.all([
    Blog.countDocuments(filter),
    Blog.find(filter).sort(sortSpec(query.sort)).skip(skip).limit(pageSize).lean(),
  ]);

  return {
    items: rows.map(toConsoleBlog),
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  };
}

export async function getBlogStats() {
  const [total, published, draft, archived] = await Promise.all([
    Blog.countDocuments(),
    Blog.countDocuments({ status: "published" }),
    Blog.countDocuments({ status: "draft" }),
    Blog.countDocuments({ status: "archived" }),
  ]);
  return { total, published, draft, archived };
}

export async function getBlogById(id) {
  assertObjectId(id);
  const doc = await Blog.findById(id).lean();
  if (!doc) throw new ApiError(404, "Blog not found");
  return toConsoleBlog(doc);
}

export async function createBlog(input, adminId) {
  const normalized = normalizePayload(input);
  if (!normalized.title || !normalized.excerpt || !normalized.contentHtml) {
    throw new ApiError(400, "Title, excerpt, and content are required");
  }
  if (!normalized.imageSrc) {
    throw new ApiError(400, "Featured image is required");
  }
  const slugBase = (input.slug || "").trim() || slugify(normalized.title);
  const slug = await ensureUniqueSlug(slugify(slugBase));

  const created = await Blog.create({
    ...normalized,
    slug,
    createdBy: adminId || null,
    updatedBy: adminId || null,
  });
  return toConsoleBlog(created);
}

export async function updateBlog(id, input, adminId) {
  assertObjectId(id);
  const existing = await Blog.findById(id);
  if (!existing) throw new ApiError(404, "Blog not found");

  const normalized = normalizePayload(input, { existing });
  const nextSlugBase =
    input.slug !== undefined
      ? slugify(input.slug || normalized.title)
      : existing.slug;
  const slug = await ensureUniqueSlug(nextSlugBase, existing._id);

  const previousImagePublicId = existing.imagePublicId;

  Object.assign(existing, normalized, {
    slug,
    updatedBy: adminId || null,
  });
  await existing.save();

  if (
    previousImagePublicId &&
    previousImagePublicId !== existing.imagePublicId
  ) {
    const stillUsed = await Blog.countDocuments({
      imagePublicId: previousImagePublicId,
      _id: { $ne: existing._id },
    });
    if (!stillUsed) await deleteCloudinaryAsset(previousImagePublicId);
  }

  return toConsoleBlog(existing);
}

export async function deleteBlog(id) {
  assertObjectId(id);
  const existing = await Blog.findById(id);
  if (!existing) throw new ApiError(404, "Blog not found");
  const publicId = existing.imagePublicId;
  await existing.deleteOne();
  if (publicId) {
    const stillUsed = await Blog.countDocuments({ imagePublicId: publicId });
    if (!stillUsed) await deleteCloudinaryAsset(publicId);
  }
  return { deleted: true };
}

export async function updateBlogStatus(id, status, adminId) {
  assertObjectId(id);
  const existing = await Blog.findById(id);
  if (!existing) throw new ApiError(404, "Blog not found");
  existing.status = status;
  if (status === "published" && !existing.publishedAt) {
    existing.publishedAt = new Date();
  }
  existing.updatedBy = adminId || null;
  await existing.save();
  return toConsoleBlog(existing);
}

export async function updateBlogFeatured(id, featured, adminId) {
  assertObjectId(id);
  const existing = await Blog.findById(id);
  if (!existing) throw new ApiError(404, "Blog not found");
  existing.featured = Boolean(featured);
  existing.updatedBy = adminId || null;
  await existing.save();
  return toConsoleBlog(existing);
}

export async function updateBlogTrending(id, trending, adminId) {
  assertObjectId(id);
  const existing = await Blog.findById(id);
  if (!existing) throw new ApiError(404, "Blog not found");
  existing.trending = Boolean(trending);
  existing.updatedBy = adminId || null;
  await existing.save();
  return toConsoleBlog(existing);
}

export async function uploadBlogImage(file) {
  if (!file?.buffer) throw new ApiError(400, "Image file is required");
  const uploaded = await uploadImageBuffer(file.buffer, {
    filename: file.originalname,
    folder: BLOG_FOLDER,
    preserveFullFrame: true,
  });
  return {
    url: uploaded.url,
    storageKey: uploaded.publicId,
    publicId: uploaded.publicId,
    width: uploaded.width,
    height: uploaded.height,
  };
}

export async function listPublicBlogs(query) {
  const filter = { status: "published" };
  if (query.search) filter.$text = { $search: query.search };
  if (query.category && query.category !== "all") {
    filter.category = query.category;
  }
  if (query.featured === "true") filter.featured = true;
  if (query.trending === "true") filter.trending = true;

  const limit = query.homepage === "true" ? Math.min(query.limit || 3, 6) : query.limit;

  const rows = await Blog.find(filter)
    .sort(
      query.homepage === "true"
        ? { featured: -1, publishedAt: -1 }
        : { publishedAt: -1, createdAt: -1 },
    )
    .limit(limit)
    .lean();

  return rows.map(toPublicBlog);
}

export async function getPublicBlogBySlug(slug) {
  const doc = await Blog.findOne({
    slug: String(slug || "").toLowerCase().trim(),
    status: "published",
  }).lean();
  if (!doc) throw new ApiError(404, "Blog not found");
  return toPublicBlog(doc);
}

export async function getPublicRelatedBlogs(slug, limit = 3) {
  const current = await Blog.findOne({
    slug: String(slug || "").toLowerCase().trim(),
    status: "published",
  }).lean();
  if (!current) return [];

  const related = await Blog.find({
    status: "published",
    _id: { $ne: current._id },
    $or: [{ category: current.category }, { tags: { $in: current.tags || [] } }],
  })
    .sort({ publishedAt: -1 })
    .limit(limit)
    .lean();

  if (related.length >= limit) return related.map(toPublicBlog);

  const extras = await Blog.find({
    status: "published",
    _id: {
      $nin: [current._id, ...related.map((r) => r._id)],
    },
  })
    .sort({ publishedAt: -1 })
    .limit(limit - related.length)
    .lean();

  return [...related, ...extras].map(toPublicBlog);
}

export async function getPublicAdjacentBlogs(slug) {
  const current = await Blog.findOne({
    slug: String(slug || "").toLowerCase().trim(),
    status: "published",
  }).lean();
  if (!current) return { previous: null, next: null };

  const publishedAt = current.publishedAt || current.createdAt;

  const [previous, next] = await Promise.all([
    Blog.findOne({
      status: "published",
      publishedAt: { $lt: publishedAt },
    })
      .sort({ publishedAt: -1 })
      .lean(),
    Blog.findOne({
      status: "published",
      publishedAt: { $gt: publishedAt },
    })
      .sort({ publishedAt: 1 })
      .lean(),
  ]);

  return {
    previous: previous ? toPublicBlog(previous) : null,
    next: next ? toPublicBlog(next) : null,
  };
}
