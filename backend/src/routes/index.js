import { Router } from "express";
import mongoose from "mongoose";
import { authRoutes } from "./auth.routes.js";
import { appointmentRoutes } from "./appointment.routes.js";
import { blogRoutes } from "./blog.routes.js";
import { dashboardRoutes } from "./dashboard.routes.js";
import { doctorRoutes } from "./doctor.routes.js";
import { enquiryRoutes } from "./enquiry.routes.js";
import { patientRoutes } from "./patient.routes.js";
import { testimonialRoutes } from "./testimonial.routes.js";
import { checkCloudinaryStatus } from "../services/cloudinary.service.js";
import { isEmailConfigured, verifySmtpConnection } from "../config/email.js";
import { fail, success } from "../utils/apiResponse.js";

const router = Router();

router.get("/health", async (_req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbOk = dbState === 1;
  const cloudinary = await checkCloudinaryStatus();
  const emailConfigured = isEmailConfigured();
  const status = dbOk && cloudinary.ok ? "ok" : "degraded";
  return success(res, {
    status,
    db: dbOk ? "connected" : "disconnected",
    cloudinary,
    email: {
      configured: emailConfigured,
    },
    timestamp: new Date().toISOString(),
  });
});

router.get("/health/smtp", async (_req, res) => {
  const result = await verifySmtpConnection();
  if (!result.ok) {
    return fail(res, 503, result.message, result);
  }
  return success(res, result);
});

router.get("/health/cloudinary", async (_req, res) => {
  const cloudinary = await checkCloudinaryStatus();
  if (!cloudinary.ok) {
    return fail(res, 503, cloudinary.message, cloudinary);
  }
  return success(res, cloudinary);
});

router.use("/auth", authRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/doctors", doctorRoutes);
router.use("/patients", patientRoutes);
router.use("/appointments", appointmentRoutes);
router.use("/enquiries", enquiryRoutes);
router.use("/blogs", blogRoutes);
router.use("/testimonials", testimonialRoutes);

export { router as apiRoutes };