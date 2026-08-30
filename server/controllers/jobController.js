const Job = require('../models/Job');

// @desc    Create a new job
// @route   POST /api/jobs
// @access  Private (Poster only)
exports.createJob = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      salary,
      allowance,
      workersNeeded,
      gender,
      dressCode,
      date,
      time,
      longitude,
      latitude,
      formattedAddress,
    } = req.body;

    const job = await Job.create({
      title,
      description,
      category,
      salary,
      allowance,
      workersNeeded,
      gender,
      dressCode,
      date,
      time,
      location: {
        type: 'Point',
        coordinates: [longitude, latitude], // Note: GeoJSON is [longitude, latitude]
        formattedAddress,
      },
      createdBy: req.user._id,
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all jobs (with optional search and filters)
// @route   GET /api/jobs
// @access  Public
exports.getJobs = async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    
    let query = { status: 'open' };

    // Text Search
    if (search) {
      // Using Regex for partial match as requested by user
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    let sortOption = { createdAt: -1 }; // Newest by default
    if (sort === 'salary') {
      sortOption = { salary: -1 }; // Highest salary
    }

    const jobs = await Job.find(query).sort(sortOption).populate('createdBy', 'name companyName rating');
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get nearby jobs using Haversine calculation natively via MongoDB $nearSphere
// @route   GET /api/jobs/nearby
// @access  Public
exports.getNearbyJobs = async (req, res) => {
  try {
    const { longitude, latitude, maxDistance = 10000 } = req.query; // maxDistance in meters (10km default)

    if (!longitude || !latitude) {
      return res.status(400).json({ message: 'Please provide longitude and latitude' });
    }

    const jobs = await Job.find({
      status: 'open',
      location: {
        $nearSphere: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)],
          },
          $maxDistance: parseInt(maxDistance),
        },
      },
    }).populate('createdBy', 'name companyName rating');

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single job details
// @route   GET /api/jobs/:id
// @access  Public
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('createdBy', 'name companyName rating email');
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
