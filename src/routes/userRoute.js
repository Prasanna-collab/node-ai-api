const express = require("express");
const { createUser, loginUser } = require("../controllers/User");
const { authenticateToken } = require("../middleware/auth");
const router = express.Router();

/**
 * @swagger
 *  /user/createUsers:
 *   post:
 *     summary: Create a new user
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *                 example: raprasannaanbu@gmail.com
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *               id:
 *                 type: number
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Name and email are required
 *       500:
 *         description: Error creating user
 */
router.post("/createUsers", createUser);
/**
 * @swagger
 * /user/login:
 *   post:
 *     summary: Login a user
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: admin@gmail.com
 *               password:
 *                 type: string
 *                 example: admin
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Invalid email or password
 *       500:
 *         description: Error logging in
 */
router.post("/login", loginUser);

module.exports = router;
