import { Router } from "express";
import { getSummary } from "../controllers/dashboardController.js";
import { allowRoles, protect } from "../middlewares/authMiddleware.js";
import { validate } from "../middlewares/validate.js";
import { summaryFilterSchema } from "../utils/validators.js";

const router = Router();

router.get("/summary", protect, allowRoles("viewer", "analyst", "admin"), validate(summaryFilterSchema), getSummary);

export default router;
