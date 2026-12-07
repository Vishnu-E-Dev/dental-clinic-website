import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";
import { validateBody } from "../middlewares/validate.middleware.js";
import {
  changePasswordSchema,
  loginSchema,
  refreshSchema,
} from "../validators/auth.validator.js";
import { authenticateAdmin } from "../middlewares/auth.middleware.js";
import {
  authLoginLimiter,
  authRefreshLimiter,
} from "../middlewares/rateLimiter.middleware.js";

const router = Router();

router.post(
  "/login",
  authLoginLimiter,
  validateBody(loginSchema),
  authController.login,
);

router.post(
  "/refresh",
  authRefreshLimiter,
  validateBody(refreshSchema),
  authController.refresh,
);

router.post("/logout", authenticateAdmin, authController.logout);

router.post("/logout-all", authenticateAdmin, authController.logoutAll);

router.get("/me", authenticateAdmin, authController.me);

router.patch(
  "/change-password",
  authenticateAdmin,
  validateBody(changePasswordSchema),
  authController.changePassword,
);

export { router as authRoutes };