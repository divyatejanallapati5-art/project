const express = require('express');
const router = express.Router();

// Mock database for bookings
let bookings = [];
let bookingCounter = 1;

// Create a new booking
router.post('/', (req, res) => {
  try {
    const { userId, serviceType, serviceId, dates, quantity, totalPrice, status } = req.body;

    if (!userId || !serviceType || !serviceId) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields' 
      });
    }

    const booking = {
      bookingId: `BK${Date.now()}`,
      userId,
      serviceType,
      serviceId,
      dates,
      quantity,
      totalPrice,
      status: status || 'confirmed',
      createdAt: new Date(),
      lastModified: new Date()
    };

    bookings.push(booking);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: booking
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all bookings
router.get('/', (req, res) => {
  try {
    const { userId, status } = req.query;
    let filtered = [...bookings];

    if (userId) {
      filtered = filtered.filter(b => b.userId === userId);
    }

    if (status) {
      filtered = filtered.filter(b => b.status === status);
    }

    res.json({
      success: true,
      count: filtered.length,
      data: filtered
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get single booking
router.get('/:bookingId', (req, res) => {
  try {
    const booking = bookings.find(b => b.bookingId === req.params.bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, error: 'Booking not found' });
    }
    res.json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update booking status
router.put('/:bookingId', (req, res) => {
  try {
    const booking = bookings.find(b => b.bookingId === req.params.bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, error: 'Booking not found' });
    }

    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, error: 'Status is required' });
    }

    booking.status = status;
    booking.lastModified = new Date();

    res.json({
      success: true,
      message: 'Booking updated successfully',
      data: booking
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Cancel booking
router.delete('/:bookingId', (req, res) => {
  try {
    const index = bookings.findIndex(b => b.bookingId === req.params.bookingId);
    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Booking not found' });
    }

    const cancelledBooking = bookings.splice(index, 1);

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: cancelledBooking[0]
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get booking statistics
router.get('/stats/summary', (req, res) => {
  try {
    const totalBookings = bookings.length;
    const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length;
    const cancelledBookings = bookings.filter(b => b.status === 'cancelled').length;
    const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);

    res.json({
      success: true,
      data: {
        totalBookings,
        confirmedBookings,
        cancelledBookings,
        totalRevenue,
        serviceBreakdown: bookings.reduce((acc, b) => {
          acc[b.serviceType] = (acc[b.serviceType] || 0) + 1;
          return acc;
        }, {})
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
