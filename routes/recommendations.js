const express = require('express');
const router = express.Router();

// Mock recommendation engine
const allPlaces = [
  { id: 1, name: 'Taj Mahal', category: 'heritage', rating: 5.0, location: 'Agra' },
  { id: 2, name: 'Gateway of India', category: 'heritage', rating: 4.8, location: 'Mumbai' },
  { id: 3, name: 'Hawa Mahal', category: 'heritage', rating: 4.7, location: 'Jaipur' }
];

// Get personalized recommendations for a user
router.get('/user/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 5 } = req.query;

    // Mock recommendations based on user profile
    const recommendations = [
      {
        id: 1,
        title: 'Taj Mahal Tour',
        reason: 'Based on your interest in heritage sites',
        type: 'place',
        score: 0.95,
        metadata: {
          category: 'heritage',
          rating: 5.0,
          estimatedTime: '4 hours',
          bestTime: 'Early morning'
        }
      },
      {
        id: 2,
        title: 'Luxury Stay in Agra',
        reason: 'Premium hotels near your saved places',
        type: 'hotel',
        score: 0.88,
        metadata: {
          rating: 4.9,
          price: '₹15,000/night',
          amenities: ['WiFi', 'Spa', 'Restaurant']
        }
      },
      {
        id: 3,
        title: 'Mughlai Cuisine Experience',
        reason: 'Popular restaurants in Agra',
        type: 'restaurant',
        score: 0.85,
        metadata: {
          cuisine: 'Mughlai',
          rating: 4.6,
          priceRange: '₹500-1500'
        }
      }
    ].slice(0, parseInt(limit));

    res.json({
      success: true,
      userId,
      count: recommendations.length,
      data: recommendations
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get trending recommendations
router.get('/trending', (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const trendingRecommendations = [
      {
        id: 1,
        title: 'North India Heritage Tour',
        description: 'Explore Delhi, Agra, and Jaipur',
        trending: 'up',
        popularity: 9.2,
        bookings: 1250,
        rating: 4.8
      },
      {
        id: 2,
        title: 'Beach Getaway - Goa',
        description: 'Relax on pristine beaches',
        trending: 'up',
        popularity: 8.9,
        bookings: 980,
        rating: 4.6
      },
      {
        id: 3,
        title: 'Kerala Backwaters',
        description: 'Houseboat experience',
        trending: 'stable',
        popularity: 8.5,
        bookings: 850,
        rating: 4.7
      },
      {
        id: 4,
        title: 'Himalayas Adventure',
        description: 'Trekking and mountain views',
        trending: 'down',
        popularity: 7.8,
        bookings: 650,
        rating: 4.5
      },
      {
        id: 5,
        title: 'Backpacker Special - Rajasthan',
        description: 'Budget-friendly tour',
        trending: 'up',
        popularity: 8.1,
        bookings: 720,
        rating: 4.4
      }
    ].slice(0, parseInt(limit));

    res.json({
      success: true,
      count: trendingRecommendations.length,
      data: trendingRecommendations
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get recommendations based on filters
router.post('/filtered', (req, res) => {
  try {
    const { userPreferences, budget, duration, interests } = req.body;

    if (!interests || interests.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Interests are required'
      });
    }

    // Mock filtered recommendations
    const filteredRecommendations = [
      {
        id: 1,
        title: 'Customized Travel Plan',
        description: `Based on your preferences: ${interests.join(', ')}`,
        budget: budget || 'Not specified',
        duration: duration || 'Flexible',
        matchScore: 0.92,
        packages: [
          {
            name: 'Budget Package',
            price: '₹25,000',
            duration: '3 days',
            includes: ['Hotel', 'Meals', 'Transport']
          },
          {
            name: 'Premium Package',
            price: '₹50,000',
            duration: '5 days',
            includes: ['5-star Hotel', 'Gourmet Meals', 'Private Transport', 'Guide']
          }
        ]
      }
    ];

    res.json({
      success: true,
      filters: { userPreferences, budget, duration, interests },
      count: filteredRecommendations.length,
      data: filteredRecommendations
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Similar experiences based on place
router.get('/similar/:placeId', (req, res) => {
  try {
    const { placeId } = req.params;

    const similarPlaces = [
      {
        id: 2,
        name: 'Gateway of India',
        similarity: 0.92,
        reason: 'Similar heritage site',
        location: 'Mumbai'
      },
      {
        id: 3,
        name: 'Hawa Mahal',
        similarity: 0.88,
        reason: 'Similar architectural beauty',
        location: 'Jaipur'
      }
    ];

    res.json({
      success: true,
      referencePlace: placeId,
      count: similarPlaces.length,
      data: similarPlaces
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
