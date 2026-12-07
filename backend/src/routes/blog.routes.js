import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as blogController from "../controllers/blog.controller.js";
import { authenticateAdmin } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";
import {
  blogImageUpload,
  handleMulterError,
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

router.get("/public", publicLimiter, blogController.publicList);
router.get("/public/:slug/related", publicLimiter, blogController.publicRelated);
router.get("/public/:slug/adjacent", publicLimiter, blogController.publicAdjacent);
router.get("/public/:slug", publicLimiter, blogController.publicGetBySlug);

router.use(...protect);

router.get("/", blogController.list);
router.get("/stats", blogController.stats);
router.post("/", blogController.create);
router.post(
  "/upload-image",
  uploadLimiter,
  (req, res, next) => {
    blogImageUpload(req, res, (err) => {
      if (err) return handleMulterError(err, req, res, next);
      next();
    });
  },
  blogController.uploadImage,
);

router.get("/:id", blogController.getOne);
router.patch("/:id", blogController.update);
router.delete("/:id", blogController.remove);
router.patch("/:id/status", blogController.setStatus);
router.patch("/:id/featured", blogController.setFeatured);
router.patch("/:id/trending", blogController.setTrending);

export { router as blogRoutes };
