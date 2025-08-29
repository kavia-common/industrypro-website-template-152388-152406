'use strict';

const express = require('express');
const contentController = require('../controllers/content');
const submissionController = require('../controllers/submission');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Content
 *     description: Public content endpoints for website sections
 *   - name: Contact
 *     description: Contact details and submission endpoints
 */

/**
 * @swagger
 * /api/home:
 *   get:
 *     tags: [Content]
 *     summary: Get Home section content
 *     description: Returns headline, subheadline, CTAs and highlights for the Home section.
 *     responses:
 *       200:
 *         description: Home content
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */
router.get('/home', contentController.getHome.bind(contentController));

/**
 * @swagger
 * /api/about:
 *   get:
 *     tags: [Content]
 *     summary: Get About Us content
 *     description: Returns introduction and company values.
 *     responses:
 *       200:
 *         description: About content
 */
router.get('/about', contentController.getAbout.bind(contentController));

/**
 * @swagger
 * /api/services:
 *   get:
 *     tags: [Content]
 *     summary: Get Services content
 *     description: Returns list of service categories and items.
 *     responses:
 *       200:
 *         description: Services content
 */
router.get('/services', contentController.getServices.bind(contentController));

/**
 * @swagger
 * /api/why-choose-us:
 *   get:
 *     tags: [Content]
 *     summary: Get Why Choose Us content
 *     description: Returns trust signals and key advantages.
 *     responses:
 *       200:
 *         description: Why Choose Us content
 */
router.get('/why-choose-us', contentController.getWhyChooseUs.bind(contentController));

/**
 * @swagger
 * /api/contact:
 *   get:
 *     tags: [Contact]
 *     summary: Get Contact Us content
 *     description: Returns contact details and contact form schema.
 *     responses:
 *       200:
 *         description: Contact content and form schema
 */
router.get('/contact', contentController.getContact.bind(contentController));

/**
 * @swagger
 * /api/contact/submit:
 *   post:
 *     tags: [Contact]
 *     summary: Submit contact or partnership form
 *     description: Validates and processes a contact/partnership form submission.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, topic, message]
 *             properties:
 *               name:
 *                 type: string
 *                 description: Full name of the submitter
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Work email of the submitter
 *               company:
 *                 type: string
 *                 description: Company name (optional)
 *               topic:
 *                 type: string
 *                 description: Inquiry topic
 *               message:
 *                 type: string
 *                 description: Message body
 *     responses:
 *       201:
 *         description: Submission received
 *       400:
 *         description: Validation failed
 *       500:
 *         description: Server error while processing submission
 */
router.post('/contact/submit', submissionController.submit.bind(submissionController));

module.exports = router;
