import { Router } from "express";
import * as patientController from "../controllers/patient.controller.js";
import { authenticateAdmin } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = Router();

const protect = [authenticateAdmin, authorizeRoles("super_admin", "admin")];

router.use(...protect);

router.get("/", patientController.list);
router.get("/stats", patientController.stats);
router.get("/check-duplicate", patientController.checkDuplicate);
router.post("/", patientController.create);
router.post("/bulk-archive", patientController.bulkArchive);
router.post("/bulk-restore", patientController.bulkRestore);

router.get("/:id", patientController.getOne);
router.get("/:id/appointments", patientController.listAppointments);
router.patch("/:id", patientController.update);
router.patch("/:id/archive", patientController.archive);
router.patch("/:id/restore", patientController.restore);
router.delete("/:id", patientController.remove);

export { router as patientRoutes };