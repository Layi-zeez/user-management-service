import { Router } from "express";
import {login, register, logOutController, refreshAccessTokenController, forgetPasswordController, resetPasswordController} from "../controllers/auth.controller"
import { authenticate } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { loginSchema, registerSchema, forgotPasswordSchema, resetPasswordSchema } from "../validations/auth.validation";
export const router = Router()
/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password, firstName, lastName]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 8
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Validation error or user already exists
 */
router.post("/register", validate(registerSchema), register);
/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Authenticate a user and issue tokens
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 8
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Validation error 
 *       401: 
 *         description: Invalid credentials
 */
router.post("/login", validate(loginSchema), login )
/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Invalidate the current session
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logged out successfully
 *       401:
 *         description: Unauthorized
 */
router.post("/logout",authenticate, logOutController)
/**
 * @swagger
 * /api/auth/refresh-token:
 *   post:
 *     summary: Issue a new access token using a refresh token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [refreshToken]
 *             properties:
 *               token:
 *                 type: string
 *     responses:
 *       200:
 *         description: New access token issued
 *       400:
 *         description: Refresh token required
 *       401: 
 *         description: Invalid or expired refresh token
 */
router.post("/refresh-token", refreshAccessTokenController)
/**
 * @swagger
 * /api/auth/forgot-password:
 *   post:
 *     summary: Initiate a password reset
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       200:
 *         description: Reset instructions sent if the account exists
 *       400:
 *         description: Validation error
 */
router.post("/forgot-password", validate(forgotPasswordSchema), forgetPasswordController);
/**
 * @swagger
 * /api/auth/reset-password:
 *   post:
 *     summary: reset a user passwod
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token, newPassword]
 *             properties:
 *               token:
 *                 type: string
 *               newPassword:
 *                 type: string
 *                 minLength: 8
 *     responses:
 *       200:
 *         description: Password reset successfully
 *       400:
 *         description: Invalid or expired token
 */
router.post("/reset-password", validate(resetPasswordSchema), resetPasswordController)

export default router;