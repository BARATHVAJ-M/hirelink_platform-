const express = require('express');
const router = express.Router();
const {
  createJob,
  getJobs,
  getNearbyJobs,
  getJobById,
} = require('../controllers/jobController');
const { protect, posterOnly } = require('../middlewares/authMiddleware');

router.route('/').get(getJobs).post(protect, posterOnly, createJob);
router.route('/nearby').get(getNearbyJobs);
router.route('/:id').get(getJobById);

module.exports = router;
