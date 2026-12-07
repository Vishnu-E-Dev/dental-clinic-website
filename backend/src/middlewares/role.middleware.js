import { fail } from "../utils/apiResponse.js";

export function authorizeRoles(...allowedRoles) {
  const allowed = new Set(allowedRoles);
  return (req, res, next) => {
    if (!req.auth?.role) {
      return fail(res, 401, "Unauthorized");
    }
    if (!allowed.has(req.auth.role)) {
      return fail(res, 403, "Forbidden");
    }
    return next();
  };
}