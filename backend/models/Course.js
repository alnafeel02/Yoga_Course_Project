const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a course title'],
    trim: true
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels'],
    default: 'Beginner'
  },
  price: {
    type: String,
    required: [true, 'Please provide a price'],
    trim: true
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop'
  },
  duration: {
    type: String,
    required: [true, 'Please provide duration'],
    trim: true
  },
  students: {
    type: String,
    default: '0',
    trim: true
  },
  rating: {
    type: String,
    default: '5',
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    trim: true
  },
  fullDescription: {
    type: String,
    trim: true
  },
  whatYouLearn: {
    type: [String],
    default: []
  },
  instructor: {
    type: String,
    default: 'Expert Instructor',
    trim: true
  },
  instructorBio: {
    type: String,
    trim: true
  },
  schedule: {
    type: String,
    trim: true
  },
  includes: {
    type: [String],
    default: []
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Pending'],
    default: 'Active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Course', courseSchema);
