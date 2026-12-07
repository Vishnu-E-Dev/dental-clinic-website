import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as appointmentController from "../controllers/appointment.controller.js";
import { authenticateAdmin } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = Router();

const publicBookingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === "production" ? 30 : 200,
  standardHeaders: true,
  legacyHeaders: false,
});

const availabilityLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: process.env.NODE_ENV === "production" ? 120 : 600,
  standardHeaders: true,
  legacyHeaders: false,
});

// Public endpoints (website booking)
router.get(
  "/availability",
  availabilityLimiter,
  appointmentController.dayAvailability,
);
router.get(
  "/availability/month",
  availabilityLimiter,
  appointmentController.monthAvailability,
);
router.post(
  "/public",
  publicBookingLimiter,
  appointmentController.publicCreate,
);

const protect = [authenticateAdmin, authorizeRoles("super_admin", "admin")];

router.use(...protect);

router.get("/", appointmentController.list);
router.get("/stats", appointmentController.stats);
router.get("/dashboard", appointmentController.dashboard);
router.post("/", appointmentController.create);
router.post("/bulk-delete", appointmentController.bulkDelete);

router.get("/emails/failed", appointmentController.listFailedEmails);
router.post("/emails/:emailId/resend", appointmentController.resendEmail);

router.get("/:id", appointmentController.getOne);
router.get("/:id/emails", appointmentController.listAppointmentEmails);
router.patch("/:id", appointmentController.update);
router.patch("/:id/status", appointmentController.setStatus);
router.delete("/:id", appointmentController.remove);

export { router as appointmentRoutes };
