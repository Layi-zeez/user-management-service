import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { deleteUserController, getAllUserController, getUserByIdController, updateUserController } from "../controllers/user.controller";


const router = Router();
/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Retrieve a list of all users (admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: A list of users
 *       401:
 *         description: Missing or invalid access token
 *       403:
 *         description: Admin access required
 */
router.get("/", authenticate, getAllUserController);
/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Retrieve a single user by ID (own record or admin)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The user ID
 *     responses:
 *       200:
 *         description: The requested user
 *       401:
 *         description: Missing or invalid access token
 *       403:
 *         description: You may only access your own record unless you are an admin
 *       404:
 *         description: User not found
 */
router.get("/:id", authenticate, getUserByIdController);
/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update user details (own record or admin)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The user ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 50
 *               lastName:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 50
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       200:
 *         description: The updated user
 *       400:
 *         description: Validation error
 *       401:
 *         description: Missing or invalid access token
 *       403:
 *         description: You may only update your own record unless you are an admin
 *       404:
 *         description: User not found
 */
router.put("/:id", authenticate, updateUserController);
/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete a user (admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The user ID
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       401:
 *         description: Missing or invalid access token
 *       403:
 *         description: Admin access required
 *       404:
 *         description: User not found
 */
router.delete("/:id", authenticate, deleteUserController);
export default router;