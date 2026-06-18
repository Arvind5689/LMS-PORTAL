const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Course title is required'],
    trim: true 
  },
  instructor: { 
    type: String, 
    required: [true, 'Instructor name is required'],
    trim: true 
  },
  category: { 
    type: String, 
    required: [true, 'Category is required'],
    trim: true 
  },
  students: { 
    type: Number, 
    default: 0,
    min: [0, 'Students count cannot be negative']
  },
  status: { 
    type: String, 
    enum: ['Active', 'Draft'], 
    default: 'Active' 
  }
}, { timestamps: true });

// Check if model is already compiled to avoid OverwriteModelError
module.exports = mongoose.models.Course || mongoose.model('Course', CourseSchema);