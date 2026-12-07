import * as testimonialService from "../services/testimonial.service.js";
import { success, created, fail } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  testimonialBodySchema,
  testimonialFeaturedSchema,
  testimonialListQuerySchema,
  testimonialPublicListQuerySchema,
  testimonialStatusSchema,
  testimonialUpdateSchema,
} from "../validators/testimonial.validator.js";

function adminId(req) {
  return req.auth?.adminId || null;
}

export const list = asyncHandler(async (req, res) => {
  const parsed = testimonialListQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const result = await testimonialService.listTestimonials(parsed.data);
  return success(res, result.items, result.meta);
});

export const stats = asyncHandler(async (_req, res) => {
  const data = await testimonialService.getTestimonialStats();
  return success(res, data);
});

export const getOne = asyncHandler(async (req, res) => {
  const data = await testimonialService.getTestimonialById(req.params.id);
  return success(res, data);
});

export const create = asyncHandler(async (req, res) => {
  const parsed = testimonialBodySchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await testimonialService.createTestimonial(
    parsed.data,
    adminId(req),
  );
  return created(res, data);
});

export const update = asyncHandler(async (req, res) => {
  const parsed = testimonialUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await testimonialService.updateTestimonial(
    req.params.id,
    parsed.data,
    adminId(req),
  );
  return success(res, data);
});

export const remove = asyncHandler(async (req, res) => {
  await testimonialService.deleteTestimonial(req.params.id);
  return success(res, { deleted: true });
});

export const setStatus = asyncHandler(async (req, res) => {
  const parsed = testimonialStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await testimonialService.updateTestimonialStatus(
    req.params.id,
    parsed.data.status,
    adminId(req),
  );
  return success(res, data);
});

export const setFeatured = asyncHandler(async (req, res) => {
  const parsed = testimonialFeaturedSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await testimonialService.updateTestimonialFeatured(
    req.params.id,
    parsed.data.featured,
    adminId(req),
  );
  return success(res, data);
});

export const uploadImage = asyncHandler(async (req, res) => {
  const data = await testimonialService.uploadTestimonialImage(req.file);
  return success(res, data);
});

export const publicList = asyncHandler(async (req, res) => {
  const parsed = testimonialPublicListQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const data = await testimonialService.listPublicTestimonials(parsed.data);
  return success(res, data);
});
