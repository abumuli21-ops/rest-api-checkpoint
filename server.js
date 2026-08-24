/**
 * REST API Server Configuration
 * Express server handling CRUD routes for User resource with Mongoose
 */

// 1. Load environment variables from config/.env
require('dotenv').config({ path: './config/.env' });

const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');

// Initialize Express application
const app = express();

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// 2. Connect to MongoDB database
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/rest_api_checkpoint_db';

mongoose.connect(MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB database.'))
  .catch(err => console.log('MongoDB connection notice:', err.message));

/**
 * 3. REST API Routes
 */

/**
 * @route   GET /api/users
 * @desc    GET : RETURN ALL USERS
 */
app.get('/api/users', async (req, res) => {
  try {
    // Fetch all user documents from MongoDB using Mongoose User.find()
    const users = await User.find();
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Server Error: ' + err.message
    });
  }
});

/**
 * @route   POST /api/users
 * @desc    POST : ADD A NEW USER TO THE DATABASE
 */
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, age } = req.body;
    // Create and save new user document in MongoDB using Mongoose User.create()
    const newUser = await User.create({ name, email, age });
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: newUser
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
});

/**
 * @route   PUT /api/users/:id
 * @desc    PUT : EDIT A USER BY ID
 */
app.put('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // Find user by ID and update fields with Mongoose User.findByIdAndUpdate()
    const updatedUser = await User.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: updatedUser
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
});

/**
 * @route   DELETE /api/users/:id
 * @desc    DELETE : REMOVE A USER BY ID
 */
app.delete('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // Find user by ID and remove from MongoDB using Mongoose User.findByIdAndDelete()
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
      data: deletedUser
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

// 4. Launch Express Server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log('Server is running on port ' + PORT);
});

module.exports = { app, server };
