const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');

// Course CRUD mappings
router.get('/courses', courseController.getCoursesAndStats);
router.post('/courses', courseController.createCourse);
router.put('/courses/:id', courseController.updateCourse);
router.delete('/courses/:id', courseController.deleteCourse);

module.exports = router;