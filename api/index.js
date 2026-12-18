// Vercel serverless entry — reuses the same Express app as local dev.
require('dotenv').config();
module.exports = require('../server/src/app');
