
const express = require('express')
const { requireAuth } = require('../middleware/authMiddleware');
const { dashboard } = require('../controller/protectedController');

const router = express.Router();

/**
 * @swagger
 * /admin/dashboard:
 *  get:
 *    summary: Protected endpoint
 *    description: If admin is authenticated with JWT token then access other api otherwise gives error of not authorized.
 *    security:
 *      - bearerAuth: []
 *    responses:
 *      200:
 *        description: Authorized.
 *      401:
 *        description: Not authorized.
 */
router.get('/dashboard', requireAuth, dashboard);

module.exports = router;
