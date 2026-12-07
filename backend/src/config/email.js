import nodemailer from "nodemailer";
import { env } from "./env.js";
import { logger } from "../utils/logger.js";

let transporter = null;

function smtpPassword() {
  // Gmail app passwords are often pasted with spaces; strip for auth.
  return String(env.SMTP_PASS || "").replace(/\s+/g, "");
}

export function isEmailConfigured() {
  return Boolean(
    env.EMAIL_ENABLED &&
      env.SMTP_HOST &&
      env.SMTP_USER &&
      env.SMTP_PASS &&
      env.EMAIL_FROM_ADDRESS,
  );
}

export function getMailTransporter() {
  if (!isEmailConfigured()) return null;
  if (transporter) return transporter;

  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT || 587,
    secure: Boolean(env.SMTP_SECURE),
    auth: {
      user: env.SMTP_USER,
      pass: smtpPassword(),
    },
  });

  return transporter;
}

export function getFromAddress() {
  const name = env.EMAIL_FROM_NAME || "Dental Clinic";
  const address = env.EMAIL_FROM_ADDRESS;
  return address ? `"${name}" <${address}>` : null;
}

export async function verifySmtpConnection() {
  const mailer = getMailTransporter();
  if (!mailer) {
    return { ok: false, message: "SMTP is not configured" };
  }
  try {
    await mailer.verify();
    return { ok: true, message: "SMTP ready" };
  } catch (error) {
    logger.error("SMTP verify failed", { message: error.message });
    return { ok: false, message: error.message || "SMTP verify failed" };
  }
}
