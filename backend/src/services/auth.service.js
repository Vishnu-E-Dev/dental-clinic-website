import bcrypt from "bcryptjs";
import { Admin, sanitizeAdmin } from "../models/admin.model.js";
import { Session } from "../models/session.model.js";
import { env } from "../config/env.js";
import {
  createSessionId,
  createTokenFamilyId,
  getRefreshExpiryMs,
  revokeSessionFamily,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  withRefreshLock,
} from "./token.service.js";
import { ApiError } from "../utils/apiError.js";

const GENERIC_AUTH_ERROR = "Invalid email or password";

function toPublicAdmin(admin) {
  const safe = sanitizeAdmin(admin);
  return {
    id: safe._id.toString(),
    fullName: safe.fullName,
    email: safe.email,
    role: safe.role,
    profileImage: safe.profileImage,
    isActive: safe.isActive,
    lastLoginAt: safe.lastLoginAt,
    createdAt: safe.createdAt,
    updatedAt: safe.updatedAt,
  };
}

export async function loginAdmin({ email, password, rememberMe, deviceInfo }) {
  const normalizedEmail = email.trim().toLowerCase();
  const admin = await Admin.findOne({ email: normalizedEmail }).select(
    "+passwordHash",
  );

  if (!admin || !admin.isActive) {
    throw new ApiError(401, GENERIC_AUTH_ERROR);
  }

  const passwordOk = await admin.comparePassword(password);
  if (!passwordOk) {
    throw new ApiError(401, GENERIC_AUTH_ERROR);
  }

  const sessionId = createSessionId();
  const tokenFamilyId = createTokenFamilyId();
  const refreshJwtExpires = rememberMe
    ? env.JWT_REMEMBER_ME_EXPIRES_IN
    : env.JWT_REFRESH_EXPIRES_IN;
  const refreshToken = signRefreshToken({
    adminId: admin._id,
    sessionId,
    familyId: tokenFamilyId,
    expiresIn: refreshJwtExpires,
  });

  const refreshTokenHash = Session.hashRefreshToken(refreshToken);
  const expiresAt = new Date(Date.now() + getRefreshExpiryMs(rememberMe));

  await Session.create({
    adminId: admin._id,
    sessionId,
    refreshTokenHash,
    tokenFamilyId,
    deviceInfo,
    expiresAt,
    rememberMe: Boolean(rememberMe),
    lastActivityAt: new Date(),
  });

  admin.lastLoginAt = new Date();
  await admin.save();

  const accessToken = signAccessToken({
    adminId: admin._id,
    sessionId,
    role: admin.role,
  });

  return {
    accessToken,
    refreshToken,
    refreshExpiresAt: expiresAt,
    admin: toPublicAdmin(admin),
  };
}

export async function refreshSession({ refreshToken, deviceInfo }) {
  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw new ApiError(401, "Session expired. Please sign in again.");
  }

  const sessionId = payload.sid;
  const adminId = payload.sub;

  return withRefreshLock(sessionId, async () => {
    const session = await Session.findOne({ sessionId }).select(
      "+previousRefreshTokenHash",
    );

    if (!session || session.isRevoked() || session.isExpired()) {
      throw new ApiError(401, "Session expired. Please sign in again.");
    }

    if (String(session.adminId) !== String(adminId)) {
      throw new ApiError(401, "Session expired. Please sign in again.");
    }

    const presentedHash = Session.hashRefreshToken(refreshToken);

    const isCurrent = presentedHash === session.refreshTokenHash;
    const isPrevious =
      session.previousRefreshTokenHash &&
      presentedHash === session.previousRefreshTokenHash;

    if (!isCurrent && !isPrevious) {
      await revokeSessionFamily(session.tokenFamilyId, "refresh_reuse_detected");
      throw new ApiError(401, "Session revoked. Please sign in again.");
    }

    if (isPrevious) {
      await revokeSessionFamily(session.tokenFamilyId, "refresh_reuse_detected");
      throw new ApiError(401, "Session revoked. Please sign in again.");
    }

    const admin = await Admin.findById(adminId).lean();
    if (!admin || !admin.isActive) {
      session.revokedAt = new Date();
      session.revokedReason = "admin_inactive";
      await session.save();
      throw new ApiError(403, "This administrator account is inactive.");
    }

    const refreshJwtExpires = session.rememberMe
      ? env.JWT_REMEMBER_ME_EXPIRES_IN
      : env.JWT_REFRESH_EXPIRES_IN;
    const newRefreshToken = signRefreshToken({
      adminId: admin._id,
      sessionId: session.sessionId,
      familyId: session.tokenFamilyId,
      expiresIn: refreshJwtExpires,
    });

    session.previousRefreshTokenHash = session.refreshTokenHash;
    session.refreshTokenHash = Session.hashRefreshToken(newRefreshToken);
    session.lastActivityAt = new Date();
    if (deviceInfo?.ip) session.deviceInfo.ip = deviceInfo.ip;
    if (deviceInfo?.userAgent) session.deviceInfo.userAgent = deviceInfo.userAgent;
    await session.save();

    const accessToken = signAccessToken({
      adminId: admin._id,
      sessionId: session.sessionId,
      role: admin.role,
    });

    return {
      accessToken,
      refreshToken: newRefreshToken,
      refreshExpiresAt: session.expiresAt,
      admin: {
        id: admin._id.toString(),
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
        profileImage: admin.profileImage,
        isActive: admin.isActive,
        lastLoginAt: admin.lastLoginAt,
        createdAt: admin.createdAt,
        updatedAt: admin.updatedAt,
      },
    };
  });
}

export async function logoutSession(sessionId) {
  await Session.findOneAndUpdate(
    { sessionId, revokedAt: null },
    { $set: { revokedAt: new Date(), revokedReason: "logout" } },
  );
}

export async function logoutAllSessions(adminId) {
  await Session.updateMany(
    { adminId, revokedAt: null },
    { $set: { revokedAt: new Date(), revokedReason: "logout_all" } },
  );
}

export async function getAdminProfile(adminId) {
  const admin = await Admin.findById(adminId).lean();
  if (!admin || !admin.isActive) {
    throw new ApiError(403, "This administrator account is inactive.");
  }
  return {
    id: admin._id.toString(),
    fullName: admin.fullName,
    email: admin.email,
    role: admin.role,
    profileImage: admin.profileImage,
    isActive: admin.isActive,
    lastLoginAt: admin.lastLoginAt,
    lastPasswordChangeAt: admin.lastPasswordChangeAt,
    createdAt: admin.createdAt,
    updatedAt: admin.updatedAt,
  };
}

export async function changePassword(adminId, sessionId, { currentPassword, newPassword }) {
  const admin = await Admin.findById(adminId).select("+passwordHash");
  if (!admin || !admin.isActive) {
    throw new ApiError(403, "This administrator account is inactive.");
  }

  const matches = await admin.comparePassword(currentPassword);
  if (!matches) {
    throw new ApiError(401, "Current password is incorrect.");
  }

  admin.passwordHash = await bcrypt.hash(newPassword, 12);
  admin.lastPasswordChangeAt = new Date();
  await admin.save();

  await logoutAllSessions(adminId);

  return getAdminProfile(admin._id);
}

export async function findActiveSession(sessionId) {
  const session = await Session.findOne({ sessionId }).lean();
  if (!session || session.revokedAt || new Date(session.expiresAt) <= new Date()) {
    return null;
  }
  return session;
}