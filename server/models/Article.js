const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Article title is required'],
    trim: true,
    maxlength: 150,
  },
  category: {
    type: String,
    required: [true, 'Article category is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Short description is required'],
    trim: true,
    maxlength: 300,
  },
  content: {
    type: String,
    required: [true, 'Article content is required'],
  },
  tips: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Article', articleSchema);
