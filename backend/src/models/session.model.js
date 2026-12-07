import mongoose from "mongoose";
import crypto from "node:crypto";

const sessionSchema = new mongoose.Schema(
  {
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
      index: true,
    },
    sessionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    refreshTokenHash: {
      type: String,
      required: true,
    },
    previousRefreshTokenHash: {
      type: String,
      default: null,
      select: false,
    },
    tokenFamilyId: {
      type: String,
      required: true,
      index: true,
    },
    deviceInfo: {
      userAgent: { type: String, default: null },
      ip: { type: String, default: null },
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    lastActivityAt: {
      type: Date,
      default: Date.now,
    },
    revokedAt: {
      type: Date,
      default: null,
      index: true,
    },
    revokedReason: {
      type: String,
      default: null,
    },
    rememberMe: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

sessionSchema.methods.isRevoked = function isRevoked() {
  return Boolean(this.revokedAt);
};

sessionSchema.methods.isExpired = function isExpired() {
  return this.expiresAt.getTime() <= Date.now();
};

sessionSchema.statics.hashRefreshToken = function hashRefreshToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
};

export const Session =
  mongoose.models.Session || mongoose.model("Session", sessionSchema);