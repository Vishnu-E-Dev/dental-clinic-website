import * as enquiryService from "../services/enquiry.service.js";
import { success, created, fail } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  enquiryListQuerySchema,
  enquiryReplySchema,
  enquiryStatusSchema,
  enquiryUpdateSchema,
  publicEnquirySchema,
} from "../validators/enquiry.validator.js";
import { z } from "zod";

function adminId(req) {
  return req.auth?.adminId || null;
}

function adminRecord(req) {
  return req.auth?.admin || null;
}

function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length) {
    return forwarded.split(",")[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || "";
}

export const publicCreate = asyncHandler(async (req, res) => {
  // Honeypot — pretend success for bots
  if (typeof req.body?.website === "string" && req.body.website.trim()) {
    return created(res, { ok: true, id: "accepted", reference: "accepted" });
  }

  const parsed = publicEnquirySchema.safeParse({
    ...req.body,
    website: typeof req.body?.website === "string" ? req.body.website : "",
  });

  if (!parsed.success) {
    return fail(
      res,
      400,
      "Please correct the highlighted fields and try again.",
      parsed.error.flatten().fieldErrors,
    );
  }

  const { enquiry, duplicate } = await enquiryService.createPublicEnquiry(
    parsed.data,
    {
      ip: clientIp(req),
      userAgent: req.get("user-agent") || "",
    },
  );

  return created(res, {
    ok: true,
    id: enquiry.id,
    reference: enquiry.referenceId,
    duplicate: Boolean(duplicate),
    enquiry,
  });
});

export const list = asyncHandler(async (req, res) => {
  const parsed = enquiryListQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const result = await enquiryService.listEnquiries(parsed.data);
  return success(res, result.items, result.meta);
});

export const stats = asyncHandler(async (_req, res) => {
  const data = await enquiryService.getEnquiryStats();
  return success(res, data);
});

export const getOne = asyncHandler(async (req, res) => {
  const data = await enquiryService.getEnquiryById(req.params.id);
  return success(res, data);
});

export const update = asyncHandler(async (req, res) => {
  const parsed = enquiryUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Invalid update", parsed.error.flatten().fieldErrors);
  }
  const data = await enquiryService.updateEnquiry(
    req.params.id,
    parsed.data,
    adminId(req),
  );
  return success(res, data);
});

export const setStatus = asyncHandler(async (req, res) => {
  const parsed = enquiryStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Invalid status", parsed.error.flatten().fieldErrors);
  }
  const data = await enquiryService.setEnquiryStatus(
    req.params.id,
    parsed.data.status,
    parsed.data.note || "",
    adminId(req),
  );
  return success(res, data);
});

export const reply = asyncHandler(async (req, res) => {
  const parsed = enquiryReplySchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Invalid reply", parsed.error.flatten().fieldErrors);
  }
  const data = await enquiryService.replyToEnquiry(
    req.params.id,
    parsed.data,
    adminRecord(req),
  );
  return success(res, data);
});

export const remove = asyncHandler(async (req, res) => {
  const data = await enquiryService.deleteEnquiry(req.params.id);
  return success(res, data);
});

const bulkIdsSchema = z.object({
  ids: z.array(z.string().trim().min(1)).min(1).max(100),
});

export const bulkDelete = asyncHandler(async (req, res) => {
  const parsed = bulkIdsSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Invalid ids", parsed.error.flatten().fieldErrors);
  }
  const data = await enquiryService.deleteEnquiries(parsed.data.ids);
  return success(res, data);
});
