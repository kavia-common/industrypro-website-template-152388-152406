const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Company Website Template API',
      version: '1.0.0',
      description:
        'Express backend providing content endpoints for a professional company website template with a contact submission handler.',
    },
    servers: [
      { url: 'http://localhost:3000' },
    ],
  },
  // Include all route files for documentation
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);
module.exports = swaggerSpec;
