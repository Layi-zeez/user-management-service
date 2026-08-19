import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { deleteUserController, getAllUserController, getUserByIdController, updateUserController } from "../controllers/user.controller";


const router = Router();
router.get("/", authenticate, getAllUserController);
router.get("/:id", authenticate, getUserByIdController);
router.put("/:id", authenticate, updateUserController);
router.delete("/:id", authenticate, deleteUserController);
export default router;