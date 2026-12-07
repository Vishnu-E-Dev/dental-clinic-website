import * as doctorService from "../services/doctor.service.js";
import { success, created, fail } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  bulkDeleteSchema,
  bulkStatusSchema,
  doctorBodySchema,
  doctorListQuerySchema,
  doctorUpdateSchema,
  featuredSchema,
  publishSchema,
  reorderSchema,
  statusSchema,
} from "../validators/doctor.validator.js";

function adminId(req) {
  return req.auth?.adminId || null;
}

export const list = asyncHandler(async (req, res) => {
  const parsed = doctorListQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const result = await doctorService.listDoctors(parsed.data);
  return success(res, result.items, result.meta);
});

export const stats = asyncHandler(async (_req, res) => {
  const data = await doctorService.getDoctorStats();
  return success(res, data);
});

export const getOne = asyncHandler(async (req, res) => {
  const data = await doctorService.getDoctorById(req.params.id);
  return success(res, data);
});

export const create = asyncHandler(async (req, res) => {
  const parsed = doctorBodySchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await doctorService.createDoctor(parsed.data, adminId(req));
  return created(res, data);
});

export const update = asyncHandler(async (req, res) => {
  const parsed = doctorUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await doctorService.updateDoctor(
    req.params.id,
    parsed.data,
    adminId(req),
  );
  return success(res, data);
});

export const remove = asyncHandler(async (req, res) => {
  await doctorService.deleteDoctor(req.params.id);
  return success(res, { deleted: true });
});

export const setStatus = asyncHandler(async (req, res) => {
  const parsed = statusSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await doctorService.updateStatus(
    req.params.id,
    parsed.data.isActive,
    adminId(req),
  );
  return success(res, data);
});

export const setPublish = asyncHandler(async (req, res) => {
  const parsed = publishSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await doctorService.updatePublish(
    req.params.id,
    parsed.data.publishStatus,
    adminId(req),
  );
  return success(res, data);
});

export const setFeatured = asyncHandler(async (req, res) => {
  const parsed = featuredSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await doctorService.updateFeatured(
    req.params.id,
    parsed.data.isFeatured,
    adminId(req),
  );
  return success(res, data);
});

export const duplicate = asyncHandler(async (req, res) => {
  const data = await doctorService.duplicateDoctor(req.params.id, adminId(req));
  return created(res, data);
});

export const reorder = asyncHandler(async (req, res) => {
  const parsed = reorderSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await doctorService.reorderDoctors(parsed.data.orders, adminId(req));
  return success(res, data);
});

export const bulkDelete = asyncHandler(async (req, res) => {
  const parsed = bulkDeleteSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await doctorService.bulkDeleteDoctors(parsed.data.ids);
  return success(res, data);
});

export const bulkStatus = asyncHandler(async (req, res) => {
  const parsed = bulkStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await doctorService.bulkSetActive(
    parsed.data.ids,
    parsed.data.isActive,
    adminId(req),
  );
  return success(res, data);
});

export const uploadImage = asyncHandler(async (req, res) => {
  const data = await doctorService.uploadDoctorImage(req.file);
  return success(res, data);
});