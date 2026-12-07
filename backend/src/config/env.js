import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const boolFromEnv = z
  .union([z.boolean(), z.string()])
  .optional()
  .transform((value) => {
    if (typeof value === "boolean") return value;
    if (value == null || value === "") return undefined;
    return ["1", "true", "yes", "on"].includes(String(value).toLowerCase());
  });

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(5000),
  MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
  JWT_ACCESS_SECRET: z.string().min(32, "JWT_ACCESS_SECRET must be at least 32 characters"),
  JWT_REFRESH_SECRET: z.string().min(32, "JWT_REFRESH_SECRET must be at least 32 characters"),
  JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),
  JWT_REMEMBER_ME_EXPIRES_IN: z.string().default("30d"),
  JWT_ISSUER: z.string().default("dental-clinic-api"),
  JWT_AUDIENCE: z.string().default("dental-clinic-admin"),
  CLIENT_URL: z.string().url().default("http://localhost:3000"),

  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
  BFF_SHARED_SECRET: z.string().optional(),

  /** Email / SMTP (Gmail). Optional — when incomplete, email sending is disabled. */
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_SECURE: boolFromEnv,
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  EMAIL_FROM_NAME: z.string().default("Dental Clinic"),
  EMAIL_FROM_ADDRESS: z.preprocess(
    (value) => (value === "" || value == null ? undefined : value),
    z.string().email().optional(),
  ),
  EMAIL_ENABLED: boolFromEnv,
  EMAIL_MAX_RETRIES: z.coerce.number().int().min(0).max(10).default(3),
  EMAIL_RETRY_INTERVAL_MS: z.coerce.number().int().positive().default(60_000),
  REMINDER_CRON: z.string().default("*/15 * * * *"),
  REMINDER_HOURS_BEFORE: z.coerce.number().positive().default(24),
  REMINDER_WINDOW_MINUTES: z.coerce.number().int().positive().default(30),

  CLINIC_NAME: z.string().optional(),
  CLINIC_PHONE: z.string().optional(),
  CLINIC_ADDRESS: z.string().optional(),
  CLINIC_HOURS: z.string().optional(),
  EMAIL_LOGO_URL: z.preprocess(
    (value) => (value === "" || value == null ? undefined : value),
    z.string().url().optional(),
  ),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const details = parsed.error.flatten().fieldErrors;
  console.error("[env] Invalid configuration:", JSON.stringify(details, null, 2));
  process.exit(1);
}

const data = parsed.data;

export const env = {
  ...data,
  SMTP_SECURE: data.SMTP_SECURE ?? false,
  EMAIL_ENABLED:
    data.EMAIL_ENABLED ??
    Boolean(data.SMTP_HOST && data.SMTP_USER && data.SMTP_PASS && data.EMAIL_FROM_ADDRESS),
};

export const isProduction = env.NODE_ENV === "production";
