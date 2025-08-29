'use strict';

const contentService = require('../services/content');

class ContentController {
  // PUBLIC_INTERFACE
  /**
   * Get Home section content.
   * @param {import('express').Request} _req
   * @param {import('express').Response} res
   */
  getHome(_req, res) {
    /** Returns JSON content for the Home section. */
    return res.status(200).json(contentService.getHome());
  }

  // PUBLIC_INTERFACE
  /**
   * Get About section content.
   * @param {import('express').Request} _req
   * @param {import('express').Response} res
   */
  getAbout(_req, res) {
    /** Returns JSON content for the About section. */
    return res.status(200).json(contentService.getAbout());
  }

  // PUBLIC_INTERFACE
  /**
   * Get Services section content.
   * @param {import('express').Request} _req
   * @param {import('express').Response} res
   */
  getServices(_req, res) {
    /** Returns JSON content for the Services section. */
    return res.status(200).json(contentService.getServices());
  }

  // PUBLIC_INTERFACE
  /**
   * Get Why Choose Us section content.
   * @param {import('express').Request} _req
   * @param {import('express').Response} res
   */
  getWhyChooseUs(_req, res) {
    /** Returns JSON content for the Why Choose Us section. */
    return res.status(200).json(contentService.getWhyChooseUs());
  }

  // PUBLIC_INTERFACE
  /**
   * Get Contact section content including form schema.
   * @param {import('express').Request} _req
   * @param {import('express').Response} res
   */
  getContact(_req, res) {
    /** Returns JSON content for the Contact section. */
    return res.status(200).json(contentService.getContact());
  }
}

module.exports = new ContentController();
