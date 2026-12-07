import { Router } from "express";
import * as dashboardController from "../controllers/dashboard.controller.js";
import { authenticateAdmin } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = Router();

const protect = [authenticateAdmin, authorizeRoles("super_admin", "admin")];

router.use(...protect);
router.get("/", dashboardController.overview);
router.get("/overview", dashboardController.overview);

export { router as dashboardRoutes };
