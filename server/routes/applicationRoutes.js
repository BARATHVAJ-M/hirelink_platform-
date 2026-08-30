const express = require('express');
const router = express.Router();
const {
  applyForJob,
  getJobApplications,
  updateApplicationStatus,
} = require('../controllers/applicationController');
const { protect, posterOnly, seekerOnly } = require('../middlewares/authMiddleware');

router.post('/:jobId', protect, seekerOnly, applyForJob);
router.get('/job/:jobId', protect, posterOnly, getJobApplications);
router.put('/:id/status', protect, posterOnly, updateApplicationStatus);

module.exports = router;
