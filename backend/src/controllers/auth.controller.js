import * as authService from "../services/auth.service.js";
import { success, created } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";

function deviceInfoFromRequest(req) {
  return {
    ip: req.ip || req.socket?.remoteAddress || null,
    userAgent: req.get("user-agent") || null,
  };
}

function authPayload(result) {
  return {
    accessToken: result.accessToken,
    refreshToken: result.refreshToken,
    refreshExpiresAt: result.refreshExpiresAt,
    admin: result.admin,
  };
}

export const login = asyncHandler(async (req, res) => {
  const result = await authService.loginAdmin({
    email: req.body.email,
    password: req.body.password,
    rememberMe: req.body.rememberMe,
    deviceInfo: deviceInfoFromRequest(req),
  });
  return success(res, authPayload(result));
});

export const refresh = asyncHandler(async (req, res) => {
  const result = await authService.refreshSession({
    refreshToken: req.body.refreshToken,
    deviceInfo: deviceInfoFromRequest(req),
  });
  return success(res, authPayload(result));
});

export const logout = asyncHandler(async (req, res) => {
  const sessionId = req.auth?.sessionId;
  if (!sessionId) throw new ApiError(401, "Unauthorized");
  await authService.logoutSession(sessionId);
  return success(res, { loggedOut: true });
});

export const logoutAll = asyncHandler(async (req, res) => {
  await authService.logoutAllSessions(req.auth.adminId);
  return success(res, { loggedOutAll: true });
});

export const me = asyncHandler(async (req, res) => {
  const profile = await authService.getAdminProfile(req.auth.adminId);
  return success(res, { admin: profile });
});

export const changePassword = asyncHandler(async (req, res) => {
  const profile = await authService.changePassword(req.auth.adminId, req.auth.sessionId, {
    currentPassword: req.body.currentPassword,
    newPassword: req.body.newPassword,
  });
  return success(res, {
    admin: profile,
    message: "Password updated. Please sign in again on all devices.",
  });
});