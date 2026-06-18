const express = require('express');
const router = express.Router();
const { 
  registerUser, 
  loginUser, 
  registerAdmin, 
  adminLogin 
} = require('../controllers/authController');

// Student Paths
router.post('/register', registerUser);
router.post('/login', loginUser);

// Admin Paths
router.post('/admin-register', registerAdmin);
router.post('/admin-login', adminLogin);

module.exports = router;