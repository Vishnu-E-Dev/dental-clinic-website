import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as enquiryController from "../controllers/enquiry.controller.js";
import { authenticateAdmin } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = Router();

const publicEnquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === "production" ? 8 : 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many messages were sent recently. Please wait a few minutes and try again.",
  },
});

router.post("/public", publicEnquiryLimiter, enquiryController.publicCreate);

const protect = [authenticateAdmin, authorizeRoles("super_admin", "admin")];
router.use(...protect);

router.get("/", enquiryController.list);
router.get("/stats", enquiryController.stats);
router.post("/bulk-delete", enquiryController.bulkDelete);

router.get("/:id", enquiryController.getOne);
router.patch("/:id", enquiryController.update);
router.patch("/:id/status", enquiryController.setStatus);
router.post("/:id/reply", enquiryController.reply);
router.delete("/:id", enquiryController.remove);

export { router as enquiryRoutes };
