import mongoose from "mongoose";
import bcrypt from "bcryptjs";

export const ADMIN_ROLES = ["super_admin", "admin"];

const adminSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ADMIN_ROLES,
      default: "admin",
      index: true,
    },
    profileImage: {
      type: String,
      default: null,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
    lastPasswordChangeAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        return ret;
      },
    },
    toObject: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        return ret;
      },
    },
  },
);

adminSchema.methods.comparePassword = function comparePassword(plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

export function sanitizeAdmin(admin) {
  if (!admin) return null;
  const doc = typeof admin.toObject === "function" ? admin.toObject() : admin;
  const { passwordHash: _ignored, ...safe } = doc;
  return safe;
}

export const Admin = mongoose.models.Admin || mongoose.model("Admin", adminSchema);