const express = require('express');
const router = express.Router();

// Mock analytics data
const analyticsData = {
  dailyBookings: [],
  userMetrics: {
    totalUsers: 5420,
    activeToday: 1240,
    newUsers: 180,
    userRetention: 72.5
  },
  populationMetrics: {
    topPlaces: [
      { name: 'Taj Mahal', visits: 4500, revenue: '₹22.5L' },
      { name: 'Gateway of India', visits: 3200, revenue: '₹16L' },
      { name: 'Hawa Mahal', visits: 2800, revenue: '₹14L' }
    ],
    topCities: [
      { city: 'Agra', bookings: 1200, rating: 4.9 },
      { city: 'Mumbai', bookings: 980, rating: 4.7 },
      { city: 'Jaipur', bookings: 850, rating: 4.6 }
    ]
  }
};

// Get overall dashboard metrics
router.get('/dashboard', (req, res) => {
  try {
    const dashboard = {
      timestamp: new Date().toISOString(),
      metrics: {
        totalBookings: 12450,
        totalRevenue: '₹62.5L',
        averageRating: 4.62,
        userSatisfaction: 94.3
      },
      userMetrics: analyticsData.userMetrics,
      popularContent: analyticsData.populationMetrics,
      conversionMetrics: {
        conversionRate: 3.2,
        abandonmentRate: 1.8,
        completionRate: 95.1
      }
    };

    res.json({
      success: true,
      data: dashboard
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get daily analytics
router.get('/daily/:days', (req, res) => {
  try {
    const { days } = req.params;
    const daysNum = Math.min(parseInt(days) || 7, 30);

    const dailyData = [];
    for (let i = daysNum - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      dailyData.push({
        date: date.toISOString().split('T')[0],
        bookings: Math.floor(Math.random() * 500 + 200),
        revenue: `₹${Math.floor(Math.random() * 100 + 50)}K`,
        users: Math.floor(Math.random() * 300 + 100),
        rating: (Math.random() * 0.5 + 4.2).toFixed(1)
      });
    }

    res.json({
      success: true,
      days: daysNum,
      data: dailyData
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get user behavior analytics
router.get('/user-behavior', (req, res) => {
  try {
    const behaviorAnalytics = {
      averageSessionDuration: '15.3 mins',
      pageViewsPerSession: 5.2,
      conversionFunnel: [
        { stage: 'Landing', users: 10000, percentage: 100 },
        { stage: 'Browse', users: 7500, percentage: 75 },
        { stage: 'Search', users: 5000, percentage: 50 },
        { stage: 'Details', users: 3200, percentage: 32 },
        { stage: 'Checkout', users: 2000, percentage: 20 },
        { stage: 'Purchase', users: 398, percentage: 3.98 }
      ],
      topSearchTerms: [
        { term: 'Beach', count: 2340 },
        { term: 'Hotels', count: 2100 },
        { term: 'North India', count: 1850 },
        { term: 'Budget Travel', count: 1650 },
        { term: 'Heritage', count: 1420 }
      ],
      deviceBreakdown: {
        mobile: 62.5,
        desktop: 32.1,
        tablet: 5.4
      }
    };

    res.json({
      success: true,
      data: behaviorAnalytics
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get revenue analytics
router.get('/revenue', (req, res) => {
  try {
    const revenueAnalytics = {
      totalRevenue: '₹62.5L',
      revenueByCategory: [
        { category: 'Hotels', revenue: '₹25L', percentage: 40 },
        { category: 'Transport', revenue: '₹18.75L', percentage: 30 },
        { category: 'Places', revenue: '₹12.5L', percentage: 20 },
        { category: 'Restaurants', revenue: '₹6.25L', percentage: 10 }
      ],
      revenueByCity: [
        { city: 'Agra', revenue: '₹18.75L' },
        { city: 'Mumbai', revenue: '₹15.6L' },
        { city: 'Jaipur', revenue: '₹12.5L' },
        { city: 'Goa', revenue: '₹10.6L' },
        { city: 'Delhi', revenue: '₹5L' }
      ],
      monthlyGrowth: 12.5,
      averageOrderValue: '₹2,450'
    };

    res.json({
      success: true,
      data: revenueAnalytics
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get service ratings
router.get('/ratings', (req, res) => {
  try {
    const ratingsAnalytics = {
      overallRating: 4.62,
      ratingDistribution: {
        '5': 52.3,
        '4': 32.1,
        '3': 10.2,
        '2': 3.8,
        '1': 1.6
      },
      serviceRatings: [
        { service: 'Hotels', rating: 4.7, reviews: 2340 },
        { service: 'Places', rating: 4.8, reviews: 1850 },
        { service: 'Restaurants', rating: 4.5, reviews: 1250 },
        { service: 'Transport', rating: 4.3, reviews: 1100 }
      ],
      categoryRating: [
        { category: 'Cleanliness', rating: 4.8 },
        { category: 'Service', rating: 4.6 },
        { category: 'Value', rating: 4.4 },
        { category: 'Location', rating: 4.7 },
        { category: 'Amenities', rating: 4.5 }
      ]
    };

    res.json({
      success: true,
      data: ratingsAnalytics
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
