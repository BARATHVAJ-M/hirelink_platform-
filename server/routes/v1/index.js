const express = require('express');
const router = express.Router();
const healthRoutes = require('./health');
// const authRoutes = require('./auth.routes'); // Phase 2

router.use('/health', healthRoutes);
// router.use('/auth', authRoutes); // Phase 2

module.exports = router;
