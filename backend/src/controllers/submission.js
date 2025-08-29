'use strict';

const submissionService = require('../services/submission');

class SubmissionController {
  // PUBLIC_INTERFACE
  /**
   * Handle contact/partnership form submission.
   * Validates payload and returns submission id and timestamp.
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   */
  async submit(req, res) {
    const payload = req.body || {};
    const { valid, errors } = submissionService.validate(payload);

    if (!valid) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors,
      });
    }

    try {
      const result = await submissionService.handleSubmission(payload);
      return res.status(201).json({
        status: 'success',
        message: 'Submission received',
        data: result,
      });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Submission error', err);
      return res.status(500).json({
        status: 'error',
        message: 'Failed to process submission',
      });
    }
  }
}

module.exports = new SubmissionController();
