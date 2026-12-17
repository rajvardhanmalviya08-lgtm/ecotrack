const mongoose = require('mongoose');
const { ACTIVITY_CATEGORIES } = require('../utils/constants');

const activitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  category: {
    type: String,
    required: [true, 'Activity category is required'],
    enum: Object.keys(ACTIVITY_CATEGORIES),
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [0.1, 'Quantity must be greater than 0'],
  },
  unit: {
    type: String,
    trim: true,
    default: '',
    maxlength: 30,
  },
  description: {
    type: String,
    trim: true,
    maxlength: [300, 'Description cannot exceed 300 characters'],
    default: '',
  },
  date: {
    type: Date,
    required: [true, 'Activity date is required'],
    default: Date.now,
  },
  points: {
    type: Number,
    required: true,
    min: 0,
  },
  verificationStatus: {
    type: String,
    enum: ['SELF_REPORTED'],
    default: 'SELF_REPORTED',
  },
  photoPath: {
    type: String,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Activity', activitySchema);
