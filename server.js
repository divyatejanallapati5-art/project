const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIO = require('socket.io');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/places', require('./routes/places'));
app.use('/api/hotels', require('./routes/hotels'));
app.use('/api/restaurants', require('./routes/restaurants'));
app.use('/api/transport', require('./routes/transport'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/users', require('./routes/users'));
app.use('/api/search', require('./routes/search'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/recommendations', require('./routes/recommendations'));
app.use('/api/analytics', require('./routes/analytics'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Real-time updates via WebSocket
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Listen for location updates
  socket.on('location-update', (data) => {
    console.log('Location update:', data);
    io.emit('location-updated', data);
  });

  // Listen for availability changes
  socket.on('availability-change', (data) => {
    console.log('Availability changed:', data);
    io.emit('availability-updated', data);
  });

  // Listen for booking updates
  socket.on('booking-update', (data) => {
    console.log('Booking update:', data);
    io.emit('booking-updated', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Smarters Tourism Hub API running on http://localhost:${PORT}`);
  console.log(`📡 Real-time socket.io server active`);
});

module.exports = server;
