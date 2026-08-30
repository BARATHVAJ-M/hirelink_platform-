const express = require('express');
const router = express.Router();
const { successResponse } = require('../../helpers/response');

// Health check endpoint
router.get('/', (req, res) => {
  return successResponse(req, res, 200, 'Health check passed', { status: 'UP' });
});

module.exports = router;
