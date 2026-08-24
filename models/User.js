/**
 * User Model Schema
 * Defines the User document structure for the Mongoose database
 */

const mongoose = require('mongoose');

// Define User Schema with field constraints and validations
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'User name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'User email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  age: {
    type: Number,
    min: [0, 'Age must be a positive number']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Export the User model for use in server.js
module.exports = mongoose.model('User', UserSchema);
