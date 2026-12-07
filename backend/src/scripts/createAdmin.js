import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { Admin } from "../models/admin.model.js";
import { createAdminSchema } from "../validators/auth.validator.js";

async function promptHidden(question) {
  readline.emitKeypressEvents(input);
  if (input.isTTY) input.setRawMode(true);

  output.write(question);
  let password = "";

  return new Promise((resolve, reject) => {
    const onData = (chunk) => {
      const char = chunk.toString();
      if (char === "\n" || char === "\r" || char === "\u0004") {
        input.off("data", onData);
        if (input.isTTY) input.setRawMode(false);
        output.write("\n");
        resolve(password);
        return;
      }
      if (char === "\u0003") {
        reject(new Error("Cancelled"));
        return;
      }
      if (char === "\u007f" || char === "\b") {
        password = password.slice(0, -1);
        return;
      }
      password += char;
    };
    input.on("data", onData);
  });
}

async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    const fullName = (await rl.question("Administrator full name: ")).trim();
    const email = (await rl.question("Administrator email: ")).trim();
    await rl.close();
    const password = await promptHidden("Password (hidden): ");
    const confirm = await promptHidden("Confirm password (hidden): ");

    if (password !== confirm) {
      console.error("Passwords do not match.");
      process.exit(1);
    }

    const roleAnswer = (await readline
      .createInterface({ input, output })
      .question("Role (admin | super_admin) [admin]: ")).trim();
    const role = roleAnswer === "super_admin" ? "super_admin" : "admin";

    const parsed = createAdminSchema.safeParse({
      fullName,
      email,
      password,
      role,
    });

    if (!parsed.success) {
      console.error("Validation failed:", parsed.error.flatten().fieldErrors);
      process.exit(1);
    }

    await mongoose.connect(env.MONGODB_URI);

    const exists = await Admin.findOne({ email: parsed.data.email });
    if (exists) {
      console.error("An administrator with this email already exists.");
      process.exit(1);
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const admin = await Admin.create({
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      passwordHash,
      role: parsed.data.role,
      lastPasswordChangeAt: new Date(),
    });

    console.log(`Created administrator ${admin.email} (${admin.role}).`);
  } finally {
    await mongoose.disconnect().catch(() => undefined);
  }
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});