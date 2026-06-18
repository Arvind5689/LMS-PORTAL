const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const courseRoutes = require('./routes/courseRoutes'); // 1. Import Course Routes

const app = express();
const PORT = 5000;

// Database Connection
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get('/', (req, res) => {
  res.send("Backend is running 🚀");
});

// Routes
app.use('/', authRoutes);
app.use('/api', courseRoutes); // 2. Mount course routes at the /api prefix

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});