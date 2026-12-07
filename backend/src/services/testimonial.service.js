import mongoose from "mongoose";
import {
  Testimonial,
  toConsoleTestimonial,
  toPublicTestimonial,
} from "../models/testimonial.model.js";
import { ApiError } from "../utils/apiError.js";
import {
  deleteCloudinaryAsset,
  uploadImageBuffer,
} from "./cloudinary.service.js";

const TESTIMONIAL_FOLDER = "dental-clinic/testimonials";

function assertObjectId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid testimonial id");
  }
}

function sortSpec(sort) {
  switch (sort) {
    case "oldest":
      return { submittedAt: 1 };
    case "rating-desc":
      return { rating: -1, submittedAt: -1 };
    case "name-asc":
      return { patientName: 1 };
    case "status-asc":
      return { status: 1, submittedAt: -1 };
    case "updated-desc":
      return { updatedAt: -1 };
    case "newest":
    default:
      return { submittedAt: -1 };
  }
}

function normalizePayload(input, { existing } = {}) {
  return {
    patientName: (input.patientName ?? existing?.patientName ?? "").trim(),
    treatment: (input.treatment ?? existing?.treatment ?? "").trim(),
    quote: (input.quote ?? existing?.quote ?? "").trim(),
    rating: Number(input.rating ?? existing?.rating ?? 5) || 5,
    imageSrc: (input.imageSrc ?? existing?.imageSrc ?? "").trim(),
    imagePublicId: (input.imagePublicId ?? existing?.imagePublicId ?? "").trim(),
    mediaType: input.mediaType ?? existing?.mediaType ?? "image",
    videoUrl: (input.videoUrl ?? existing?.videoUrl ?? "").trim(),
    featured: Boolean(input.featured ?? existing?.featured ?? false),
    status: input.status ?? existing?.status ?? "pending",
    consentGiven:
      input.consentGiven ?? existing?.consentGiven ?? true,
    sortOrder: Number(input.sortOrder ?? existing?.sortOrder ?? 0) || 0,
  };
}

export async function listTestimonials(query) {
  const filter = {};
  if (query.search) {
    filter.$text = { $search: query.search };
  }
  if (query.status && query.status !== "all") {
    filter.status = query.status;
  }
  if (query.featured === "featured") filter.featured = true;
  if (query.featured === "standard") filter.featured = false;

  const page = query.page;
  const pageSize = query.pageSize;
  const skip = (page - 1) * pageSize;

  const [total, rows] = await Promise.all([
    Testimonial.countDocuments(filter),
    Testimonial.find(filter)
      .sort(sortSpec(query.sort))
      .skip(skip)
      .limit(pageSize)
      .lean(),
  ]);

  return {
    items: rows.map(toConsoleTestimonial),
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  };
}

export async function getTestimonialStats() {
  const [total, published, pending, hidden] = await Promise.all([
    Testimonial.countDocuments(),
    Testimonial.countDocuments({ status: "published" }),
    Testimonial.countDocuments({ status: "pending" }),
    Testimonial.countDocuments({ status: "hidden" }),
  ]);
  return { total, published, pending, hidden };
}

export async function getTestimonialById(id) {
  assertObjectId(id);
  const doc = await Testimonial.findById(id).lean();
  if (!doc) throw new ApiError(404, "Testimonial not found");
  return toConsoleTestimonial(doc);
}

export async function createTestimonial(input, adminId) {
  const normalized = normalizePayload(input);
  if (!normalized.patientName || !normalized.treatment || !normalized.quote) {
    throw new ApiError(400, "Patient name, treatment, and quote are required");
  }
  if (normalized.mediaType === "image" && !normalized.imageSrc) {
    throw new ApiError(400, "Profile image is required");
  }
  if (normalized.mediaType === "video" && !normalized.videoUrl) {
    throw new ApiError(400, "Video URL is required");
  }

  const created = await Testimonial.create({
    ...normalized,
    submittedAt: new Date(),
    createdBy: adminId || null,
    updatedBy: adminId || null,
  });
  return toConsoleTestimonial(created);
}

export async function updateTestimonial(id, input, adminId) {
  assertObjectId(id);
  const existing = await Testimonial.findById(id);
  if (!existing) throw new ApiError(404, "Testimonial not found");

  const normalized = normalizePayload(input, { existing });
  if (normalized.mediaType === "image" && !normalized.imageSrc) {
    throw new ApiError(400, "Profile image is required");
  }
  if (normalized.mediaType === "video" && !normalized.videoUrl) {
    throw new ApiError(400, "Video URL is required");
  }

  const previousImagePublicId = existing.imagePublicId;
  Object.assign(existing, normalized, { updatedBy: adminId || null });
  await existing.save();

  if (
    previousImagePublicId &&
    previousImagePublicId !== existing.imagePublicId
  ) {
    const stillUsed = await Testimonial.countDocuments({
      imagePublicId: previousImagePublicId,
      _id: { $ne: existing._id },
    });
    if (!stillUsed) await deleteCloudinaryAsset(previousImagePublicId);
  }

  return toConsoleTestimonial(existing);
}

export async function deleteTestimonial(id) {
  assertObjectId(id);
  const existing = await Testimonial.findById(id);
  if (!existing) throw new ApiError(404, "Testimonial not found");
  const publicId = existing.imagePublicId;
  await existing.deleteOne();
  if (publicId) {
    const stillUsed = await Testimonial.countDocuments({
      imagePublicId: publicId,
    });
    if (!stillUsed) await deleteCloudinaryAsset(publicId);
  }
  return { deleted: true };
}

export async function updateTestimonialStatus(id, status, adminId) {
  assertObjectId(id);
  const existing = await Testimonial.findById(id);
  if (!existing) throw new ApiError(404, "Testimonial not found");
  existing.status = status;
  existing.updatedBy = adminId || null;
  await existing.save();
  return toConsoleTestimonial(existing);
}

export async function updateTestimonialFeatured(id, featured, adminId) {
  assertObjectId(id);
  const existing = await Testimonial.findById(id);
  if (!existing) throw new ApiError(404, "Testimonial not found");
  existing.featured = Boolean(featured);
  existing.updatedBy = adminId || null;
  await existing.save();
  return toConsoleTestimonial(existing);
}

export async function uploadTestimonialImage(file) {
  if (!file?.buffer) throw new ApiError(400, "Image file is required");
  const uploaded = await uploadImageBuffer(file.buffer, {
    filename: file.originalname,
    folder: TESTIMONIAL_FOLDER,
    faceCrop: true,
  });
  return {
    url: uploaded.url,
    storageKey: uploaded.publicId,
    publicId: uploaded.publicId,
    width: uploaded.width,
    height: uploaded.height,
  };
}

export async function listPublicTestimonials(query) {
  const filter = {
    status: "published",
    consentGiven: { $ne: false },
  };
  if (query.featured === "true") filter.featured = true;

  const limit =
    query.homepage === "true"
      ? Math.min(query.limit || 8, 12)
      : query.limit || 12;

  const rows = await Testimonial.find(filter)
    .sort({ featured: -1, sortOrder: 1, submittedAt: -1 })
    .limit(limit)
    .lean();

  return rows.map(toPublicTestimonial);
}
