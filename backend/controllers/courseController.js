const Course = require('../models/Course');

// 1. Get all courses & compute quick dashboard metrics
exports.getCoursesAndStats = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    
    // Calculate stats organically from the collection data
    const totalStudents = courses.reduce((acc, curr) => acc + curr.students, 0);
    const uniqueInstructors = new Set(courses.map(c => c.instructor)).size;

    res.status(200).json({
      courses,
      stats: {
        totalCourses: courses.length,
        totalStudents,
        activeInstructors: uniqueInstructors
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving dashboard data', error });
  }
};

// 2. Create a new course
exports.createCourse = async (req, res) => {
  try {
    const newCourse = new Course(req.body);
    const savedCourse = await newCourse.save();
    res.status(201).json(savedCourse);
  } catch (error) {
    res.status(400).json({ message: 'Error creating course', error });
  }
};

// 3. Update course details
exports.updateCourse = async (req, res) => {
  try {
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    res.status(200).json(updatedCourse);
  } catch (error) {
    res.status(400).json({ message: 'Error updating course data', error });
  }
};

// 4. Delete course record
exports.deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting course record', error });
  }
};