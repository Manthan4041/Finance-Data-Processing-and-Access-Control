import { Router } from "express";
import {
  createRecord,
  deleteRecord,
  getRecordById,
  getRecords,
  updateRecord
} from "../controllers/recordController.js";
import { allowRoles, protect } from "../middlewares/authMiddleware.js";
import { validate } from "../middlewares/validate.js";
import { createRecordSchema, recordFilterSchema, updateRecordSchema } from "../utils/validators.js";

const router = Router();

router.use(protect);

router.get("/", allowRoles("analyst", "admin"), validate(recordFilterSchema), getRecords);
router.get("/:id", allowRoles("analyst", "admin"), getRecordById);

router.post("/", allowRoles("admin"), validate(createRecordSchema), createRecord);
router.patch("/:id", allowRoles("admin"), validate(updateRecordSchema), updateRecord);
router.delete("/:id", allowRoles("admin"), deleteRecord);

export default router;
