import { verifyAccessToken } from "../services/token.service.js";
import { findActiveSession } from "../services/auth.service.js";
import { Admin } from "../models/admin.model.js";
import { fail } from "../utils/apiResponse.js";

export async function authenticateAdmin(req, res, next) {
  try {
    const header = req.get("authorization")?.trim();
    const token =
      header?.startsWith("Bearer ") ? header.slice(7).trim() : null;

    if (!token) {
      return fail(res, 401, "Unauthorized");
    }

    const payload = verifyAccessToken(token);
    const session = await findActiveSession(payload.sid);
    if (!session) {
      return fail(res, 401, "Session expired. Please sign in again.");
    }

    const admin = await Admin.findById(payload.sub).lean();
    if (!admin || !admin.isActive) {
      return fail(res, 403, "This administrator account is inactive.");
    }

    req.auth = {
      adminId: admin._id.toString(),
      sessionId: payload.sid,
      role: admin.role,
      admin,
    };

    return next();
  } catch {
    return fail(res, 401, "Unauthorized");
  }
}