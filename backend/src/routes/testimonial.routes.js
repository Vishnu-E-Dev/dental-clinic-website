import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as testimonialController from "../controllers/testimonial.controller.js";
import { authenticateAdmin } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";
import {
  handleMulterError,
  testimonialImageUpload,
} from "../middlewares/upload.middleware.js";

const router = Router();

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === "production" ? 40 : 200,
  standardHeaders: true,
  legacyHeaders: false,
});

const publicLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === "production" ? 300 : 1000,
  standardHeaders: true,
  legacyHeaders: false,
});

const protect = [authenticateAdmin, authorizeRoles("super_admin", "admin")];

router.get("/public", publicLimiter, testimonialController.publicList);

router.use(...protect);

router.get("/", testimonialController.list);
router.get("/stats", testimonialController.stats);
router.post("/", testimonialController.create);
router.post(
  "/upload-image",
  uploadLimiter,
  (req, res, next) => {
    testimonialImageUpload(req, res, (err) => {
      if (err) return handleMulterError(err, req, res, next);
      next();
    });
  },
  testimonialController.uploadImage,
);

router.get("/:id", testimonialController.getOne);
router.patch("/:id", testimonialController.update);
router.delete("/:id", testimonialController.remove);
router.patch("/:id/status", testimonialController.setStatus);
router.patch("/:id/featured", testimonialController.setFeatured);

export { router as testimonialRoutes };
