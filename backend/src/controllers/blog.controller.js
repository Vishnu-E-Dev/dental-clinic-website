import * as blogService from "../services/blog.service.js";
import { success, created, fail } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  blogBodySchema,
  blogFeaturedSchema,
  blogListQuerySchema,
  blogPublicListQuerySchema,
  blogStatusSchema,
  blogTrendingSchema,
  blogUpdateSchema,
} from "../validators/blog.validator.js";

function adminId(req) {
  return req.auth?.adminId || null;
}

export const list = asyncHandler(async (req, res) => {
  const parsed = blogListQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const result = await blogService.listBlogs(parsed.data);
  return success(res, result.items, result.meta);
});

export const stats = asyncHandler(async (_req, res) => {
  const data = await blogService.getBlogStats();
  return success(res, data);
});

export const getOne = asyncHandler(async (req, res) => {
  const data = await blogService.getBlogById(req.params.id);
  return success(res, data);
});

export const create = asyncHandler(async (req, res) => {
  const parsed = blogBodySchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await blogService.createBlog(parsed.data, adminId(req));
  return created(res, data);
});

export const update = asyncHandler(async (req, res) => {
  const parsed = blogUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await blogService.updateBlog(
    req.params.id,
    parsed.data,
    adminId(req),
  );
  return success(res, data);
});

export const remove = asyncHandler(async (req, res) => {
  await blogService.deleteBlog(req.params.id);
  return success(res, { deleted: true });
});

export const setStatus = asyncHandler(async (req, res) => {
  const parsed = blogStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await blogService.updateBlogStatus(
    req.params.id,
    parsed.data.status,
    adminId(req),
  );
  return success(res, data);
});

export const setFeatured = asyncHandler(async (req, res) => {
  const parsed = blogFeaturedSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await blogService.updateBlogFeatured(
    req.params.id,
    parsed.data.featured,
    adminId(req),
  );
  return success(res, data);
});

export const setTrending = asyncHandler(async (req, res) => {
  const parsed = blogTrendingSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await blogService.updateBlogTrending(
    req.params.id,
    parsed.data.trending,
    adminId(req),
  );
  return success(res, data);
});

export const uploadImage = asyncHandler(async (req, res) => {
  const data = await blogService.uploadBlogImage(req.file);
  return success(res, data);
});

export const publicList = asyncHandler(async (req, res) => {
  const parsed = blogPublicListQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const data = await blogService.listPublicBlogs(parsed.data);
  return success(res, data);
});

export const publicGetBySlug = asyncHandler(async (req, res) => {
  const data = await blogService.getPublicBlogBySlug(req.params.slug);
  return success(res, data);
});

export const publicRelated = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 3;
  const data = await blogService.getPublicRelatedBlogs(req.params.slug, limit);
  return success(res, data);
});

export const publicAdjacent = asyncHandler(async (req, res) => {
  const data = await blogService.getPublicAdjacentBlogs(req.params.slug);
  return success(res, data);
});
