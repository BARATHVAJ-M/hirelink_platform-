const Application = require('../models/Application');
const Job = require('../models/Job');
const Notification = require('../models/Notification'); // Used for sending notifications
const User = require('../models/User');

// @desc    Apply for a job
// @route   POST /api/applications/:jobId
// @access  Private (Seeker only)
exports.applyForJob = async (req, res) => {
  try {
    const { peopleCount, members } = req.body;
    const jobId = req.params.jobId;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      jobId,
      workerId: req.user._id,
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    // Check if job needs this many workers
    const remainingWorkers = job.workersNeeded - job.workersApproved;
    if (peopleCount > remainingWorkers) {
      return res.status(400).json({ 
        message: `Only ${remainingWorkers} workers are needed for this job` 
      });
    }

    const application = await Application.create({
      jobId,
      workerId: req.user._id,
      peopleCount,
      members, // Array of { name, phone, userId }
      status: 'Applied',
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get applications for a job (Poster view)
// @route   GET /api/applications/job/:jobId
// @access  Private (Poster only)
exports.getJobApplications = async (req, res) => {
  try {
    const applications = await Application.find({ jobId: req.params.jobId })
      .populate('workerId', 'name rating completedJobs photo location');
    
    // Sort logic could be applied here (e.g., sort by rating)
    // The user requested sorting by rating, distance, etc. - usually done on frontend or via complex aggregation

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve/Reject Application
// @route   PUT /api/applications/:id/status
// @access  Private (Poster only)
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body; // 'Approved' or 'Rejected'
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    const job = await Job.findById(application.jobId);
    if (job.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to approve this application' });
    }

    application.status = status;
    await application.save();

    if (status === 'Approved') {
      // Update job workersApproved count
      job.workersApproved += application.peopleCount;
      await job.save();

      // Create Notification for the worker
      await Notification.create({
        userId: application.workerId,
        title: 'Application Approved',
        message: `Your application for ${job.title} has been approved! Chat is now unlocked.`,
      });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
