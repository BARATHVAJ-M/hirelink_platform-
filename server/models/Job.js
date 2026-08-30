const mongoose = require('mongoose');
const STATUS = require('../constants/status');

const jobSchema = new mongoose.Schema(
  {
    poster: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    salary: {
      type: Number,
      required: true,
    },
    workersNeeded: {
      type: Number,
      required: true,
      min: 1,
    },
    workersApproved: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: Object.values(STATUS),
      default: STATUS.PENDING,
    },
    date: {
      type: Date,
      required: true,
    },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true },
      formattedAddress: String,
    },
    genderPreference: {
      type: String,
      enum: ['male', 'female', 'any'],
      default: 'any',
    },
  },
  { timestamps: true }
);

// Indexes for Text search and Geospatial queries
jobSchema.index({ location: '2dsphere' });
jobSchema.index({ title: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Job', jobSchema);
