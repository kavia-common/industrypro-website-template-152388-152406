'use strict';

/**
 * Service handling contact/partnership form submissions.
 * Replace the placeholder handlers with real integrations (email, CRM, ticketing) as needed.
 */
class SubmissionService {
  /**
   * Validate the payload for contact/partnership.
   * @param {object} payload
   * @returns {{valid: boolean, errors: string[]}}
   */
  validate(payload) {
    const errors = [];
    if (!payload || typeof payload !== 'object') {
      return { valid: false, errors: ['Invalid payload'] };
    }
    const { name, email, message, topic } = payload;

    if (!name || String(name).trim().length < 2) {
      errors.push('Name is required and must be at least 2 characters.');
    }

    if (!email || !/^\S+@\S+\.\S+$/.test(String(email))) {
      errors.push('A valid email is required.');
    }

    if (!topic || String(topic).trim().length < 3) {
      errors.push('Topic is required.');
    }

    if (!message || String(message).trim().length < 10) {
      errors.push('Message must be at least 10 characters.');
    }

    return { valid: errors.length === 0, errors };
  }

  /**
   * Persist or forward a submission. Currently logs to stdout.
   * Replace with email/CRM integration.
   * @param {object} payload
   * @returns {Promise<{id: string, receivedAt: string}>}
   */
  async handleSubmission(payload) {
    const id = `sub_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    const receivedAt = new Date().toISOString();

    // Placeholder: Log to output. Replace with an email or CRM integration.
    // eslint-disable-next-line no-console
    console.log('[SubmissionService] Received submission', { id, receivedAt, payload });

    return { id, receivedAt };
  }
}

module.exports = new SubmissionService();
