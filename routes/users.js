const express = require('express');
const router = express.Router();

// Mock database for users
let users = [];
let userCounter = 1;

// Register user
router.post('/register', (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields' 
      });
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        error: 'User already exists' 
      });
    }

    const user = {
      userId: `USR${userCounter++}`,
      name,
      email,
      phone,
      password: require('crypto').createHash('sha256').update(password).digest('hex'),
      createdAt: new Date(),
      preferences: {
        notifications: true,
        newsletter: false
      },
      bookingHistory: []
    };

    users.push(user);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        userId: user.userId,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Login user
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        error: 'Email and password required' 
      });
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        error: 'Invalid credentials' 
      });
    }

    const hashedPassword = require('crypto').createHash('sha256').update(password).digest('hex');
    if (user.password !== hashedPassword) {
      return res.status(401).json({ 
        success: false, 
        error: 'Invalid credentials' 
      });
    }

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        userId: user.userId,
        name: user.name,
        email: user.email,
        token: 'mock-jwt-token-' + user.userId
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get user profile
router.get('/:userId', (req, res) => {
  try {
    const user = users.find(u => u.userId === req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.json({
      success: true,
      data: {
        userId: user.userId,
        name: user.name,
        email: user.email,
        phone: user.phone,
        createdAt: user.createdAt,
        preferences: user.preferences,
        bookingCount: user.bookingHistory.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update user profile
router.put('/:userId', (req, res) => {
  try {
    const user = users.find(u => u.userId === req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    const { name, phone, preferences } = req.body;

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (preferences) user.preferences = { ...user.preferences, ...preferences };

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get user booking history
router.get('/:userId/bookings', (req, res) => {
  try {
    const user = users.find(u => u.userId === req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.json({
      success: true,
      data: user.bookingHistory
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all users (admin only)
router.get('/', (req, res) => {
  try {
    const userList = users.map(u => ({
      userId: u.userId,
      name: u.name,
      email: u.email,
      createdAt: u.createdAt
    }));

    res.json({
      success: true,
      count: users.length,
      data: userList
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
