const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      enum: ['system', 'job', 'application', 'chat'],
      default: 'system',
    },
    relatedId: {
      type: mongoose.Schema.Types.ObjectId, // Could refer to a Job ID, Application ID, etc.
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', notificationSchema);
