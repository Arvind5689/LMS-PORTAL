const User = require('../models/userModel');
const Admin = require('../models/adminModel');// Ensure you created this model in the previous step
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = "your_jwt_secret_key_here"; // Move to a .env file in production

// ==========================================
// 1. STUDENT / USER AUTHENTICATION
// ==========================================

// REGISTER USER
const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password, confirmPassword } = req.body;

    if (!name || !email || !phone || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Optional: Hash the student password here if using bcrypt for users too
    const newUser = new User({
      name,
      email,
      phone,
      password 
    });

    await newUser.save();
    return res.status(201).json({ message: "Registration successful ✅" });

  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

// LOGIN USER (Student)
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    return res.status(200).json({
      message: "Login successful ✅",
      user
    });

  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};


// ==========================================
// 2. ADMIN AUTHENTICATION
// ==========================================

// REGISTER ADMIN (Internal Seeding Route)
const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All admin fields are required" });
    }

    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      return res.status(400).json({ message: "Admin account already exists" });
    }

    // Securely hash the admin password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = new Admin({
      name,
      email,
      password: hashedPassword
    });

    await newAdmin.save();
    return res.status(201).json({ message: "Admin account provisioned successfully! 🔒" });

  } catch (error) {
    console.error("Admin Register Error:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};

// LOGIN ADMIN
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: "Invalid Admin Credentials." });
    }

    // Validate the encrypted hashed password
    const isPasswordCorrect = await bcrypt.compare(password, admin.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid Admin Credentials." });
    }

    // Sign a secure JWT session token for 24 hours
    const token = jwt.sign(
      { id: admin._id, role: 'admin' }, 
      JWT_SECRET, 
      { expiresIn: '1d' }
    );

    return res.status(200).json({
      message: `Welcome back, ${admin.name}! Accessing console...`,
      token,
      admin: { name: admin.name, email: admin.email }
    });

  } catch (error) {
    console.error("Admin Login Error:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};


module.exports = {
  registerUser,
  loginUser,
  registerAdmin,
  adminLogin
};