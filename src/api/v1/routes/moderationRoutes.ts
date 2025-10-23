import { Router } from "express";
import {
    moderatePost,
    flagUser,
    getPostById,
    getUserProfile,
    getFlaggedContentStats,
} from "../controllers/moderationController";

const router: Router = Router();

/**
 * @openapi
 * /post/{id}:
 *   get:
 *     summary: Get a post by ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Post retrieved successfully
 */
router.get("/post/:id", getPostById);
 
/* @openapi
 * /post/{id}/moderate:
 *   post:
 *     summary: Moderate a post
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Post moderated successfully
 */
router.post("/post/:id/moderate", moderatePost);

/* @openapi
 * /user/{id}/profile:
 *   get:
 *     summary: Get user profile by ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 */
router.get("/user/:id/profile", getUserProfile);

/**
 * @openapi
 * /user/{id}/flag:
 *   post:
 *     summary: Flag a user
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason:
 *                 type: string
 *     responses:
 *       200:
 *         description: User flagged successfully
 */
router.post("/user/:id/flag", flagUser);

/**
 * @openapi
 * /content/flag/stats:
 *   get:
 *     summary: Get flagged content
 *     responses:
 *       200:
 *         description: Stats retrieved successfully
 */
router.get("/content/flags/stats", getFlaggedContentStats);

export default router;