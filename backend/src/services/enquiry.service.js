import crypto from "crypto";
import mongoose from "mongoose";
import {
  Enquiry,
  ENQUIRY_SOURCE_LABELS,
  toConsoleEnquiry,
} from "../models/enquiry.model.js";
import { nextSequence } from "../models/counter.model.js";
import { ApiError } from "../utils/apiError.js";
import { env } from "../config/env.js";
import { safeQueueEmail, sendTransactionalEmail } from "./email.service.js";
import {
  buildEnquiryReceivedStaffEmail,
  buildEnquiryReplyPatientEmail,
} from "../emails/templates/enquiryEmails.js";
import { logger } from "../utils/logger.js";

const DUPLICATE_WINDOW_MS = 15 * 60 * 1000;

function assertObjectId(id, label = "id") {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, `Invalid ${label}`);
  }
}

function formatReference(seq) {
  return `ENQ-${String(seq).padStart(5, "0")}`;
}

function makeFingerprint(email, message) {
  const raw = `${String(email).toLowerCase().trim()}|${String(message)
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()}`;
  return crypto.createHash("sha256").update(raw).digest("hex").slice(0, 40);
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function sortStage(sort) {
  switch (sort) {
    case "oldest":
      return { createdAt: 1 };
    case "name-asc":
      return { fullName: 1 };
    case "status-asc":
      return { status: 1, createdAt: -1 };
    case "type-asc":
      return { inquiryType: 1, createdAt: -1 };
    case "newest":
    default:
      return { createdAt: -1 };
  }
}

async function notifyStaffNewEnquiry(dto) {
  const content = buildEnquiryReceivedStaffEmail(dto);
  const staffTo = env.EMAIL_FROM_ADDRESS;
  if (!staffTo) return;
  await sendTransactionalEmail({
    to: staffTo,
    toName: env.EMAIL_FROM_NAME || "Clinic",
    subject: content.subject,
    html: content.html,
    text: content.text,
    replyTo: dto.email,
    headers: {
      "X-DentalCare-Enquiry": dto.referenceId,
      "X-DentalCare-Notification": "enquiry_received",
    },
  });
}

export async function createPublicEnquiry(input, meta = {}) {
  const fingerprint = makeFingerprint(
    input.email,
    `${input.inquiryType || ""}|${input.subject || ""}|${input.message || ""}|${input.phone || ""}`,
  );
  const recent = await Enquiry.findOne({
    fingerprint,
    createdAt: { $gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) },
  })
    .select("_id referenceId")
    .lean();

  if (recent) {
    // Idempotent-ish: return existing rather than creating a duplicate spam burst.
    const existing = await Enquiry.findById(recent._id);
    return {
      enquiry: toConsoleEnquiry(existing),
      duplicate: true,
    };
  }

  const source = input.source || "contact_page";
  const seq = await nextSequence("enquiryReference");
  const referenceId = formatReference(seq);

  const created = await Enquiry.create({
    referenceId,
    referenceSeq: seq,
    fullName: input.fullName.trim(),
    email: String(input.email).trim().toLowerCase(),
    phone: input.phone.trim(),
    subject: String(input.subject || "").trim(),
    inquiryType: input.inquiryType,
    message: String(input.message || "").trim(),
    privacyConsent: Boolean(input.privacyConsent),
    status: "new",
    source,
    sourceLabel: ENQUIRY_SOURCE_LABELS[source] || "Contact form",
    treatmentInterest: input.treatmentInterest?.trim() || "",
    fingerprint,
    ip: meta.ip || "",
    userAgent: meta.userAgent || "",
    replies: [],
  });

  const dto = toConsoleEnquiry(created);
  safeQueueEmail(notifyStaffNewEnquiry(dto));
  return { enquiry: dto, duplicate: false };
}

export async function listEnquiries(query) {
  const {
    search = "",
    status = "all",
    inquiryType = "all",
    source = "all",
    sort = "newest",
    page = 1,
    pageSize = 8,
  } = query;

  const filter = {};
  if (status !== "all") filter.status = status;
  if (inquiryType !== "all") filter.inquiryType = inquiryType;
  if (source !== "all") filter.source = source;

  const q = search.trim();
  if (q) {
    const rx = new RegExp(escapeRegex(q), "i");
    filter.$or = [
      { referenceId: rx },
      { fullName: rx },
      { email: rx },
      { phone: rx },
      { subject: rx },
      { message: rx },
      { treatmentInterest: rx },
      { sourceLabel: rx },
    ];
  }

  const total = await Enquiry.countDocuments(filter);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);

  const docs = await Enquiry.find(filter)
    .sort(sortStage(sort))
    .skip((safePage - 1) * pageSize)
    .limit(pageSize)
    .lean();

  return {
    items: docs.map((d) => toConsoleEnquiry(d)),
    meta: {
      page: safePage,
      pageSize,
      total,
      totalPages,
    },
  };
}

export async function getEnquiryStats() {
  const [total, grouped] = await Promise.all([
    Enquiry.countDocuments(),
    Enquiry.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
  ]);
  const byStatus = Object.fromEntries(grouped.map((g) => [g._id, g.count]));
  return {
    total,
    newCount: byStatus.new || 0,
    pending: byStatus.pending || 0,
    contacted: byStatus.contacted || 0,
    resolved: byStatus.resolved || 0,
    closed: byStatus.closed || 0,
  };
}

export async function getEnquiryById(id) {
  assertObjectId(id);
  const doc = await Enquiry.findById(id);
  if (!doc) throw new ApiError(404, "Enquiry not found");
  return toConsoleEnquiry(doc);
}

export async function updateEnquiry(id, input, adminId = null) {
  assertObjectId(id);
  const doc = await Enquiry.findById(id);
  if (!doc) throw new ApiError(404, "Enquiry not found");

  if (input.status && input.status !== doc.status) {
    doc.status = input.status;
  }
  if (input.internalNotes !== undefined) {
    doc.internalNotes = input.internalNotes;
  }
  if (input.treatmentInterest !== undefined) {
    doc.treatmentInterest = input.treatmentInterest;
  }
  doc.updatedBy = adminId || null;
  await doc.save();
  return toConsoleEnquiry(doc);
}

export async function setEnquiryStatus(id, status, note = "", adminId = null) {
  assertObjectId(id);
  const doc = await Enquiry.findById(id);
  if (!doc) throw new ApiError(404, "Enquiry not found");

  doc.status = status;
  if (note?.trim()) {
    const stamp = new Date().toISOString().slice(0, 16).replace("T", " ");
    const line = `[${stamp}] Status → ${status}: ${note.trim()}`;
    doc.internalNotes = doc.internalNotes
      ? `${doc.internalNotes}\n${line}`
      : line;
  }
  doc.updatedBy = adminId || null;
  await doc.save();
  return toConsoleEnquiry(doc);
}

export async function replyToEnquiry(
  id,
  { body, sendEmail = true },
  admin = null,
) {
  assertObjectId(id);
  const doc = await Enquiry.findById(id);
  if (!doc) throw new ApiError(404, "Enquiry not found");

  const authorName =
    admin?.fullName || admin?.name || admin?.email || "Clinic admin";
  const reply = {
    id: `rep_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    body: body.trim(),
    createdAt: new Date(),
    authorName,
    authorId: admin?._id || admin?.id || null,
    emailSent: false,
    emailError: "",
  };

  if (sendEmail) {
    const recipient = String(doc.email || "").trim().toLowerCase();
    if (!recipient) {
      reply.emailSent = false;
      reply.emailError = "Enquiry has no email address";
    } else {
      const dto = toConsoleEnquiry(doc);
      const content = buildEnquiryReplyPatientEmail(dto, reply.body, authorName);
      const result = await sendTransactionalEmail({
        to: recipient,
        toName: doc.fullName || "",
        subject: content.subject,
        html: content.html,
        text: content.text,
        replyTo: env.EMAIL_FROM_ADDRESS || undefined,
        headers: {
          "X-DentalCare-Enquiry": doc.referenceId,
          "X-DentalCare-Notification": "enquiry_reply",
        },
      });
      reply.emailSent = Boolean(result.sent);
      reply.emailError = result.sent ? "" : result.reason || "Send failed";
      if (!result.sent) {
        logger.warn("Enquiry reply email failed", {
          referenceId: doc.referenceId,
          to: recipient,
          reason: result.reason,
        });
      } else {
        logger.info("Enquiry reply emailed to patient", {
          referenceId: doc.referenceId,
          to: recipient,
        });
      }
    }
  }

  doc.replies.unshift(reply);
  if (doc.status === "new" || doc.status === "pending") {
    doc.status = "contacted";
  }
  doc.updatedBy = admin?._id || admin?.id || null;
  await doc.save();
  return toConsoleEnquiry(doc);
}

export async function deleteEnquiry(id) {
  assertObjectId(id);
  const doc = await Enquiry.findById(id);
  if (!doc) throw new ApiError(404, "Enquiry not found");
  await doc.deleteOne();
  return { id };
}

export async function deleteEnquiries(ids) {
  const deleted = [];
  for (const id of ids) {
    try {
      await deleteEnquiry(id);
      deleted.push(id);
    } catch {
      /* skip invalid */
    }
  }
  return { deleted };
}
