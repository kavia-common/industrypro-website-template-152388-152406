'use strict';

/**
 * Service providing content for various sections of the website.
 * In a real-world scenario, this could fetch from a CMS or database.
 */
class ContentService {
  /**
   * Get content for the Home section.
   * @returns {object} Content data for the Home section.
   */
  // PUBLIC_INTERFACE
  getHome() {
    /** This returns the landing headline, subheadline and primary call-to-action. */
    return {
      headline: 'Build, Scale, and Succeed with Confidence',
      subheadline:
        'We partner with you to design, engineer, and deliver world-class products and services.',
      cta: {
        label: 'Talk to Us',
        href: '/contact',
      },
      highlights: [
        { label: 'Global Delivery', value: '24/7' },
        { label: 'Satisfied Clients', value: '500+' },
        { label: 'Successful Launches', value: '1,200+' },
      ],
    };
  }

  /**
   * Get content for the About Us section.
   * @returns {object} About section data.
   */
  // PUBLIC_INTERFACE
  getAbout() {
    /** This returns a brief company introduction and values. */
    return {
      title: 'About Us',
      intro:
        'We are a technology-first company focused on delivering transformative business outcomes through product engineering, cloud, data, and design.',
      values: [
        { title: 'Customer Obsession', description: 'We put users first in every decision.' },
        { title: 'Engineering Excellence', description: 'Quality, performance, and reliability at the core.' },
        { title: 'Ownership', description: 'We deliver with accountability and transparency.' },
      ],
    };
  }

  /**
   * Get content for the Services section.
   * @returns {object} Services section data.
   */
  // PUBLIC_INTERFACE
  getServices() {
    /** This returns the list of verticals/services. */
    return {
      title: 'Services',
      categories: [
        {
          name: 'Education',
          items: [
            'Student management platforms',
            'Learning analytics',
            'LMS integrations',
          ],
        },
        {
          name: 'Field Services',
          items: [
            'Workforce management',
            'Route optimization',
            'Mobile work order apps',
          ],
        },
        {
          name: 'Fitness & Wellbeing',
          items: [
            'Member engagement platforms',
            'Wearable integrations',
            'Booking and scheduling',
          ],
        },
        {
          name: 'Personal Services',
          items: [
            'Marketplace platforms',
            'Scheduling & payments',
            'Customer experience apps',
          ],
        },
        {
          name: 'Payments & Technology',
          items: [
            'Payment orchestration',
            'Fraud detection',
            'PCI-compliant integrations',
          ],
        },
        {
          name: 'Product Engineering & Design',
          items: [
            'Full-stack product development',
            'UX/UI & Design systems',
            'Cloud & DevOps',
          ],
        },
      ],
    };
  }

  /**
   * Get content for the Why Choose Us section.
   * @returns {object} Trust signals and advantages.
   */
  // PUBLIC_INTERFACE
  getWhyChooseUs() {
    /** This returns trust signals and differentiators. */
    return {
      title: 'Why Choose Us',
      trustSignals: [
        { label: '95% On-time Delivery', icon: 'clock' },
        { label: 'ISO 27001 Security', icon: 'shield' },
        { label: 'Cloud Native Experts', icon: 'cloud' },
        { label: 'Design-led Engineering', icon: 'design' },
      ],
      advantages: [
        {
          heading: 'End-to-End Ownership',
          detail:
            'From discovery to launch and beyond, we partner across product, engineering, and operations.',
        },
        {
          heading: 'Scalable Architecture',
          detail:
            'Modern, secure, and resilient by design to support your growth trajectory.',
        },
        {
          heading: 'Measurable Outcomes',
          detail:
            'We align on KPIs and deliver quantifiable business impact.',
        },
      ],
    };
  }

  /**
   * Get content for the Contact section.
   * @returns {object} Contact details and form schema.
   */
  // PUBLIC_INTERFACE
  getContact() {
    /** This returns contact info and a suggested form schema for the frontend to render. */
    return {
      title: 'Contact Us',
      description:
        'Have a project in mind or exploring a partnership? We would love to hear from you.',
      contacts: {
        email: 'contact@example.com',
        phone: '+1 (555) 010-1234',
        address: '123 Innovation Drive, Suite 400, San Francisco, CA 94105',
      },
      form: {
        fields: [
          { name: 'name', label: 'Full Name', type: 'text', required: true },
          { name: 'email', label: 'Work Email', type: 'email', required: true },
          { name: 'company', label: 'Company', type: 'text', required: false },
          {
            name: 'topic',
            label: 'Topic',
            type: 'select',
            options: [
              'General Inquiry',
              'Partnership',
              'Project Discussion',
              'Support',
            ],
            required: true,
          },
          { name: 'message', label: 'Message', type: 'textarea', required: true, minLength: 10 },
        ],
        submitLabel: 'Submit',
      },
    };
  }
}

module.exports = new ContentService();
