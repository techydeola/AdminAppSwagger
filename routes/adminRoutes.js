
const express = require('express')
const { register, login } = require('../controller/authController');

const router = express.Router();

/**
 * @swagger
 *    components:
 *        securitySchemes:
 *            bearerAuth:
 *                type: http
 *                scheme: bearer
 *                bearerFormat: JWT
 *        schemas:
 *            AdminRegister:
 *                type: object
 *                properties:
 *                    email:
 *                        type: string
 *                    password:
 *                        type: string
 *                        format: password
 *                    rePassword:
 *                        type: string
 *                        format: password
 *            AdminLogin:
 *                type: object
 *                properties:
 *                    email:
 *                        type: string
 *                    password:
 *                        type: string
 *                        format: password
 */

/**
 * @swagger
 * /admin/register:
 *  post:
 *    summary: Admin registration
 *    description: This endpoint registers an admin and saves to MongoDB.
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: "#/components/schemas/AdminRegister"
 *    responses:
 *      201:
 *        description: Admin successfully registered.
 *      400:
 *        description: Validation error or duplicate email.
 */
router.post('/register', register);

/**
 * @swagger
 * /admin/login:
 *  post:
 *    summary: Admin login
 *    description: This endpoint logs in admin and returns JWT token. Use it in Authorization header as Bearer token.
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: "#/components/schemas/AdminLogin"
 *    responses:
 *      200:
 *        description: Login successful.
 *      400:
 *        description: Invalid login details.
 */
router.post('/login', login);

module.exports = router;
