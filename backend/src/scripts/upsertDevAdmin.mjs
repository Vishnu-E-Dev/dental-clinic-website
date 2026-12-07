import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { Admin } from "../models/admin.model.js";
import { createAdminSchema } from "../validators/auth.validator.js";

const email = process.env.DEV_ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.DEV_ADMIN_PASSWORD;
const fullName = process.env.DEV_ADMIN_NAME?.trim() || "Dev Admin";
const role = process.env.DEV_ADMIN_ROLE === "super_admin" ? "super_admin" : "admin";

if (!email || !password) {
  console.error(
    "Set DEV_ADMIN_EMAIL and DEV_ADMIN_PASSWORD in backend/.env, then rerun.",
  );
  process.exit(1);
}

const parsed = createAdminSchema.safeParse({
  fullName,
  email,
  password,
  role,
});

if (!parsed.success) {
  console.error("Password validation failed:", parsed.error.flatten().fieldErrors);
  process.exit(1);
}

await mongoose.connect(env.MONGODB_URI);
const passwordHash = await bcrypt.hash(parsed.data.password, 12);

const admin = await Admin.findOneAndUpdate(
  { email: parsed.data.email },
  {
    $set: {
      email: parsed.data.email,
      fullName: parsed.data.fullName,
      passwordHash,
      role: parsed.data.role,
      isActive: true,
      lastPasswordChangeAt: new Date(),
    },
  },
  { upsert: true, new: true, setDefaultsOnInsert: true },
);

console.log(`Admin ready: ${admin.email} (role: ${admin.role})`);
await mongoose.disconnect();