import mongoose from "mongoose";
import { Doctor, toConsoleDoctor } from "../models/doctor.model.js";
import { ApiError } from "../utils/apiError.js";
import {
  safeDeleteIfUnreferenced,
  uploadDoctorImageBuffer,
} from "./cloudinary.service.js";

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/^dr\.?\s+/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

function initialsFromName(name) {
  const parts = name
    .replace(/^dr\.?\s+/i, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return "DR";
  return parts
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join("");
}

function experienceLabel(years) {
  return `${years} year${years === 1 ? "" : "s"}`;
}

function assertObjectId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid doctor id");
  }
}

async function ensureUniqueSlug(base, excludeId) {
  let slug = base || `doctor-${Date.now()}`;
  let i = 0;
  while (true) {
    const candidate = i === 0 ? slug : `${slug}-${i}`;
    const filter = { slug: candidate };
    if (excludeId) filter._id = { $ne: excludeId };
    const exists = await Doctor.exists(filter);
    if (!exists) return candidate;
    i += 1;
  }
}

function normalizePayload(input, { existing } = {}) {
  const name = (input.name ?? existing?.name ?? "").trim();
  const years = Number(input.yearsExperience ?? existing?.yearsExperience ?? 0) || 0;
  return {
    ...input,
    name,
    slug: undefined,
    specialty: (input.specialty ?? existing?.specialty ?? "").trim(),
    designation:
      (input.designation ?? existing?.designation ?? "").trim() ||
      (input.specialty
        ? `Consultant · ${String(input.specialty).trim()}`
        : "Consultant Dentist"),
    qualification:
      (input.qualification ?? existing?.qualification ?? "BDS").trim() || "BDS",
    yearsExperience: years,
    experienceLabel:
      (input.experienceLabel ?? "").trim() || experienceLabel(years),
    initials:
      (input.initials ?? existing?.initials ?? "").trim() ||
      initialsFromName(name),
    imageAlt:
      (input.imageAlt ?? existing?.imageAlt ?? "").trim() ||
      `Portrait of ${name || "dental specialist"}`,
    metaTitle:
      (input.metaTitle ?? "").trim() ||
      `${name} · ${input.specialty || existing?.specialty || "Dentist"}`,
    metaDescription:
      (input.metaDescription ?? "").trim() ||
      (input.shortBio ?? existing?.shortBio ?? ""),
    ogImageSrc:
      (input.ogImageSrc ?? "").trim() ||
      (input.portraitSrc ?? existing?.portraitSrc ?? "") ||
      (input.imageSrc ?? existing?.imageSrc ?? ""),
  };
}

function sortSpec(sort) {
  switch (sort) {
    case "name-asc":
      return { name: 1 };
    case "name-desc":
      return { name: -1 };
    case "experience-desc":
      return { yearsExperience: -1 };
    case "experience-asc":
      return { yearsExperience: 1 };
    case "order-desc":
      return { sortOrder: -1 };
    case "updated-desc":
      return { updatedAt: -1 };
    case "updated-asc":
      return { updatedAt: 1 };
    case "created-desc":
      return { createdAt: -1 };
    case "order-asc":
      return { sortOrder: 1, name: 1 };
    default:
      return { createdAt: -1 };
  }
}

export async function listDoctors(query) {
  const filter = {};
  if (query.search) {
    filter.$text = { $search: query.search };
  }
  if (query.specialty && query.specialty !== "all") {
    filter.specialty = query.specialty;
  }
  if (query.status === "active") filter.isActive = true;
  if (query.status === "inactive") filter.isActive = false;
  if (query.featured === "true") filter.isFeatured = true;
  if (query.featured === "false") filter.isFeatured = false;
  if (query.publishStatus === "draft" || query.publishStatus === "published") {
    filter.publishStatus = query.publishStatus;
  }

  const page = query.page;
  const pageSize = query.pageSize;
  const skip = (page - 1) * pageSize;

  const [total, rows] = await Promise.all([
    Doctor.countDocuments(filter),
    Doctor.find(filter)
      .sort(sortSpec(query.sort))
      .skip(skip)
      .limit(pageSize)
      .lean(),
  ]);

  return {
    items: rows.map(toConsoleDoctor),
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  };
}

export async function getDoctorStats() {
  const [total, active, inactive, specialties] = await Promise.all([
    Doctor.countDocuments(),
    Doctor.countDocuments({ isActive: true }),
    Doctor.countDocuments({ isActive: false }),
    Doctor.distinct("specialty"),
  ]);
  return {
    total,
    active,
    inactive,
    specializations: specialties.filter(Boolean).length,
  };
}

export async function getDoctorById(id) {
  assertObjectId(id);
  const doc = await Doctor.findById(id).lean();
  if (!doc) throw new ApiError(404, "Doctor not found");
  return toConsoleDoctor(doc);
}

export async function createDoctor(input, adminId) {
  const normalized = normalizePayload(input);
  if (!normalized.name || !normalized.specialty) {
    throw new ApiError(400, "Name and specialty are required");
  }
  const slugBase = (input.slug || "").trim() || slugify(normalized.name);
  const slug = await ensureUniqueSlug(slugBase);

  const created = await Doctor.create({
    ...normalized,
    slug,
    createdBy: adminId || null,
    updatedBy: adminId || null,
  });
  return toConsoleDoctor(created);
}

export async function updateDoctor(id, input, adminId) {
  assertObjectId(id);
  const existing = await Doctor.findById(id);
  if (!existing) throw new ApiError(404, "Doctor not found");

  const normalized = normalizePayload(input, { existing });
  let slug = existing.slug;
  if (input.slug && input.slug.trim() && input.slug.trim() !== existing.slug) {
    slug = await ensureUniqueSlug(input.slug.trim(), existing._id);
  }

  const previousImage = existing.imagePublicId;
  const previousPortrait = existing.portraitPublicId;
  const previousOg = existing.ogImagePublicId;

  Object.assign(existing, normalized, {
    slug,
    updatedBy: adminId || null,
  });
  await existing.save();

  if (previousImage && previousImage !== existing.imagePublicId) {
    await safeDeleteIfUnreferenced(previousImage, {
      Doctor,
      excludeId: existing._id,
    });
  }
  if (previousPortrait && previousPortrait !== existing.portraitPublicId) {
    await safeDeleteIfUnreferenced(previousPortrait, {
      Doctor,
      excludeId: existing._id,
    });
  }
  if (previousOg && previousOg !== existing.ogImagePublicId) {
    await safeDeleteIfUnreferenced(previousOg, {
      Doctor,
      excludeId: existing._id,
    });
  }

  return toConsoleDoctor(existing);
}

export async function deleteDoctor(id) {
  assertObjectId(id);
  const existing = await Doctor.findById(id);
  if (!existing) throw new ApiError(404, "Doctor not found");

  const ids = [
    existing.imagePublicId,
    existing.portraitPublicId,
    existing.ogImagePublicId,
  ].filter(Boolean);

  await existing.deleteOne();

  for (const publicId of ids) {
    await safeDeleteIfUnreferenced(publicId, { Doctor });
  }
  return { deleted: true };
}

export async function bulkDeleteDoctors(ids) {
  let deleted = 0;
  for (const id of ids) {
    try {
      await deleteDoctor(id);
      deleted += 1;
    } catch {
      // skip invalid
    }
  }
  return { deleted };
}

export async function updateStatus(id, isActive, adminId) {
  assertObjectId(id);
  const doc = await Doctor.findByIdAndUpdate(
    id,
    { $set: { isActive, updatedBy: adminId || null } },
    { new: true },
  ).lean();
  if (!doc) throw new ApiError(404, "Doctor not found");
  return toConsoleDoctor(doc);
}

export async function updatePublish(id, publishStatus, adminId) {
  assertObjectId(id);
  const doc = await Doctor.findByIdAndUpdate(
    id,
    { $set: { publishStatus, updatedBy: adminId || null } },
    { new: true },
  ).lean();
  if (!doc) throw new ApiError(404, "Doctor not found");
  return toConsoleDoctor(doc);
}

export async function updateFeatured(id, isFeatured, adminId) {
  assertObjectId(id);
  const doc = await Doctor.findByIdAndUpdate(
    id,
    { $set: { isFeatured, updatedBy: adminId || null } },
    { new: true },
  ).lean();
  if (!doc) throw new ApiError(404, "Doctor not found");
  return toConsoleDoctor(doc);
}

export async function bulkSetActive(ids, isActive, adminId) {
  const objectIds = ids.filter((id) => mongoose.Types.ObjectId.isValid(id));
  const result = await Doctor.updateMany(
    { _id: { $in: objectIds } },
    { $set: { isActive, updatedBy: adminId || null } },
  );
  return { updated: result.modifiedCount };
}

export async function reorderDoctors(orders, adminId) {
  const ops = orders
    .filter((row) => mongoose.Types.ObjectId.isValid(row.id))
    .map((row) => ({
      updateOne: {
        filter: { _id: row.id },
        update: {
          $set: { sortOrder: row.sortOrder, updatedBy: adminId || null },
        },
      },
    }));
  if (!ops.length) return { updated: 0 };
  const result = await Doctor.bulkWrite(ops);
  return { updated: result.modifiedCount || 0 };
}

export async function duplicateDoctor(id, adminId) {
  assertObjectId(id);
  const source = await Doctor.findById(id).lean();
  if (!source) throw new ApiError(404, "Doctor not found");

  const slug = await ensureUniqueSlug(`${source.slug}-copy`);
  const {
    _id: _ignored,
    createdAt: _c,
    updatedAt: _u,
    __v: _v,
    ...rest
  } = source;

  const created = await Doctor.create({
    ...rest,
    slug,
    name: `${source.name} (Copy)`,
    publishStatus: "draft",
    isFeatured: false,
    showOnHomepage: false,
    isActive: false,
    sortOrder: (source.sortOrder || 0) + 1,
    createdBy: adminId || null,
    updatedBy: adminId || null,
  });
  return toConsoleDoctor(created);
}

export async function uploadDoctorImage(file) {
  if (!file?.buffer) throw new ApiError(400, "Image file is required");
  const uploaded = await uploadDoctorImageBuffer(file.buffer, {
    filename: file.originalname,
  });
  return {
    url: uploaded.url,
    storageKey: uploaded.publicId,
    publicId: uploaded.publicId,
    width: uploaded.width,
    height: uploaded.height,
  };
}

export async function seedDoctorFromStatic(staticDoctor, index = 0) {
  const slug = staticDoctor.slug;
  const exists = await Doctor.findOne({ slug }).lean();
  if (exists) return { skipped: true, doctor: toConsoleDoctor(exists) };

  const created = await Doctor.create({
    slug,
    name: staticDoctor.name,
    designation: `Consultant · ${staticDoctor.specialty}`,
    qualification: staticDoctor.qualification,
    specialty: staticDoctor.specialty,
    experienceLabel: staticDoctor.experienceLabel,
    yearsExperience: staticDoctor.yearsExperience,
    initials: staticDoctor.initials,
    imageSrc: staticDoctor.imageSrc,
    imageAlt: staticDoctor.imageAlt,
    portraitSrc: staticDoctor.portraitSrc || "",
    shortBio: (staticDoctor.bio || "").split(/(?<=[.!?])\s+/)[0] || "",
    bio: staticDoctor.bio || "",
    philosophy: staticDoctor.philosophy || "",
    focusAreas: staticDoctor.focusAreas || [],
    education: staticDoctor.education || [],
    clinicalExpertise: staticDoctor.clinicalExpertise || [],
    languages: staticDoctor.languages || [],
    workingDays: [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
    ],
    consultationHours: "09:30 – 18:00",
    availabilityNote: "Accepting new consultations this week.",
    isAvailable: true,
    isFeatured: Boolean(staticDoctor.featured),
    showOnHomepage: index < 4,
    sortOrder: index + 1,
    isActive: true,
    publishStatus: "published",
    metaTitle: `${staticDoctor.name} · ${staticDoctor.specialty} | DentalCare`,
    metaDescription: (staticDoctor.bio || "").slice(0, 160),
    ogImageSrc: staticDoctor.portraitSrc || staticDoctor.imageSrc || "",
  });
  return { skipped: false, doctor: toConsoleDoctor(created) };
}
