const express = require('express');
const healthController = require('../controllers/health');
const contentRoutes = require('./content');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Health
 *     description: Health and monitoring endpoints
 */

/**
 * @swagger
 * /:
 *   get:
 *     tags: [Health]
 *     summary: Health endpoint
 *     responses:
 *       200:
 *         description: Service health check passed
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 *                 message:
 *                   type: string
 *                   example: Service is healthy
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 environment:
 *                   type: string
 *                   example: development
 */
router.get('/', healthController.check.bind(healthController));

// Mount content endpoints under /api
router.use('/api', contentRoutes);

module.exports = router;
