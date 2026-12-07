import { Router } from "express";
import * as doctorController from "../controllers/doctor.controller.js";
import { authenticateAdmin } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";
import {
  doctorImageUpload,
  handleMulterError,
} from "../middlewares/upload.middleware.js";
import rateLimit from "express-rate-limit";

const router = Router();

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === "production" ? 40 : 200,
  standardHeaders: true,
  legacyHeaders: false,
});

const protect = [
  authenticateAdmin,
  authorizeRoles("super_admin", "admin"),
];

router.use(...protect);

router.get("/", doctorController.list);
router.get("/stats", doctorController.stats);
router.post("/", doctorController.create);
router.patch("/reorder", doctorController.reorder);
router.post("/bulk-delete", doctorController.bulkDelete);
router.post("/bulk-status", doctorController.bulkStatus);
router.post(
  "/upload-image",
  uploadLimiter,
  (req, res, next) => {
    doctorImageUpload(req, res, (err) => {
      if (err) return handleMulterError(err, req, res, next);
      next();
    });
  },
  doctorController.uploadImage,
);

router.get("/:id", doctorController.getOne);
router.patch("/:id", doctorController.update);
router.delete("/:id", doctorController.remove);
router.patch("/:id/status", doctorController.setStatus);
router.patch("/:id/publish", doctorController.setPublish);
router.patch("/:id/featured", doctorController.setFeatured);
router.post("/:id/duplicate", doctorController.duplicate);

export { router as doctorRoutes };