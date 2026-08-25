import { Router } from "express";
import {login, register, logOutController, refreshAccessTokenController, forgetPasswordController, resetPasswordController} from "../controllers/auth.controller"
import { authenticate } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { loginSchema, registerSchema, forgetPasswordSchema, resetPasswordSchema } from "../validations/auth.validation";
export const router = Router()
router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login )
router.post("/logout",authenticate, logOutController)
router.post("/refresh-token", refreshAccessTokenController)
router.post("/forget-password", validate(forgetPasswordSchema), forgetPasswordController);
router.post("/reset-password", validate(resetPasswordSchema), resetPasswordController)
export default router;