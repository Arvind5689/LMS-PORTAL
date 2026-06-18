const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Will be stored as a hash
  name: { type: String, default: "Acharya Dev" }
});

module.exports = mongoose.model('Admin', AdminSchema);