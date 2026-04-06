import { Router } from "express";
import {
  createUserByAdmin,
  getUserById,
  getUsers,
  updateUserById
} from "../controllers/userController.js";
import { allowRoles, protect } from "../middlewares/authMiddleware.js";
import { validate } from "../middlewares/validate.js";
import { createUserByAdminSchema, updateUserSchema } from "../utils/validators.js";

const router = Router();

router.use(protect, allowRoles("admin"));

router.post("/", validate(createUserByAdminSchema), createUserByAdmin);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.patch("/:id", validate(updateUserSchema), updateUserById);

export default router;
