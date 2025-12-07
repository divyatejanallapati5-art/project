const express = require('express');
const router = express.Router();

// In-memory notifications storage
const notifications = [];

// Get all notifications for a user
router.get('/user/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const userNotifications = notifications.filter(n => n.userId === userId);

    res.json({
      success: true,
      count: userNotifications.length,
      data: userNotifications
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create a new notification
router.post('/', (req, res) => {
  try {
    const { userId, type, title, message, metadata } = req.body;

    if (!userId || !type || !title || !message) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: userId, type, title, message'
      });
    }

    const notification = {
      id: `NOTIF${Date.now()}`,
      userId,
      type, // 'booking', 'alert', 'offer', 'reminder'
      title,
      message,
      metadata: metadata || {},
      read: false,
      createdAt: new Date().toISOString()
    };

    notifications.push(notification);

    res.status(201).json({
      success: true,
      data: notification
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Mark notification as read
router.put('/:notificationId/read', (req, res) => {
  try {
    const { notificationId } = req.params;
    const notification = notifications.find(n => n.id === notificationId);

    if (!notification) {
      return res.status(404).json({
        success: false,
        error: 'Notification not found'
      });
    }

    notification.read = true;

    res.json({
      success: true,
      data: notification
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get unread notifications count
router.get('/user/:userId/unread', (req, res) => {
  try {
    const { userId } = req.params;
    const unreadCount = notifications.filter(
      n => n.userId === userId && !n.read
    ).length;

    res.json({
      success: true,
      userId,
      unreadCount
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete notification
router.delete('/:notificationId', (req, res) => {
  try {
    const { notificationId } = req.params;
    const index = notifications.findIndex(n => n.id === notificationId);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        error: 'Notification not found'
      });
    }

    const deletedNotification = notifications.splice(index, 1);

    res.json({
      success: true,
      message: 'Notification deleted',
      data: deletedNotification[0]
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Clear all notifications for a user
router.delete('/user/:userId/clear-all', (req, res) => {
  try {
    const { userId } = req.params;
    const initialCount = notifications.length;

    const remaining = notifications.filter(n => n.userId !== userId);
    const cleared = initialCount - remaining.length;

    notifications.length = 0;
    notifications.push(...remaining);

    res.json({
      success: true,
      message: `Cleared ${cleared} notifications`,
      remaining: notifications.filter(n => n.userId === userId).length
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
