import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { Session } from "../models/session.model.js";
import { ApiError } from "../utils/apiError.js";

const refreshLocks = new Map();

function parseDurationToMs(duration) {
  const match = /^(\d+)([smhd])$/i.exec(duration.trim());
  if (!match) return 7 * 24 * 60 * 60 * 1000;
  const value = Number(match[1]);
  const unit = match[2].toLowerCase();
  const multipliers = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 };
  return value * multipliers[unit];
}

export function getRefreshExpiryMs(rememberMe) {
  return rememberMe
    ? parseDurationToMs(env.JWT_REMEMBER_ME_EXPIRES_IN)
    : parseDurationToMs(env.JWT_REFRESH_EXPIRES_IN);
}

export function signAccessToken({ adminId, sessionId, role }) {
  return jwt.sign(
    {
      typ: "access",
      role,
      sid: sessionId,
    },
    env.JWT_ACCESS_SECRET,
    {
      subject: String(adminId),
      expiresIn: env.JWT_ACCESS_EXPIRES_IN,
      issuer: env.JWT_ISSUER,
      audience: env.JWT_AUDIENCE,
      jwtid: crypto.randomUUID(),
    },
  );
}

export function signRefreshToken({ adminId, sessionId, familyId, expiresIn }) {
  return jwt.sign(
    {
      typ: "refresh",
      sid: sessionId,
      fid: familyId,
    },
    env.JWT_REFRESH_SECRET,
    {
      subject: String(adminId),
      expiresIn: expiresIn || env.JWT_REFRESH_EXPIRES_IN,
      issuer: env.JWT_ISSUER,
      audience: env.JWT_AUDIENCE,
      jwtid: crypto.randomUUID(),
    },
  );
}

export function verifyAccessToken(token) {
  const payload = jwt.verify(token, env.JWT_ACCESS_SECRET, {
    issuer: env.JWT_ISSUER,
    audience: env.JWT_AUDIENCE,
  });
  if (payload.typ !== "access") throw new ApiError(401, "Invalid token type");
  return payload;
}

export function verifyRefreshToken(token) {
  const payload = jwt.verify(token, env.JWT_REFRESH_SECRET, {
    issuer: env.JWT_ISSUER,
    audience: env.JWT_AUDIENCE,
  });
  if (payload.typ !== "refresh") throw new ApiError(401, "Invalid token type");
  return payload;
}

export async function withRefreshLock(sessionId, work) {
  const previous = refreshLocks.get(sessionId) || Promise.resolve();
  let release;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  const chained = previous.then(() => gate);
  refreshLocks.set(sessionId, chained);

  try {
    return await work();
  } finally {
    release();
    if (refreshLocks.get(sessionId) === chained) {
      refreshLocks.delete(sessionId);
    }
  }
}

export async function revokeSessionFamily(tokenFamilyId, reason) {
  await Session.updateMany(
    { tokenFamilyId, revokedAt: null },
    { $set: { revokedAt: new Date(), revokedReason: reason } },
  );
}

export function createSessionId() {
  return crypto.randomUUID();
}

export function createTokenFamilyId() {
  return crypto.randomUUID();
}