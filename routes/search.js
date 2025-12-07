const express = require('express');
const router = express.Router();

// Combined search across all services
router.get('/:query', (req, res) => {
  try {
    const query = req.params.query.toLowerCase();

    // Mock search results from all categories
    const results = {
      places: [
        {
          type: 'place',
          name: 'Taj Mahal',
          location: 'Agra, Uttar Pradesh',
          rating: 5.0
        },
        {
          type: 'place',
          name: 'Gateway of India',
          location: 'Mumbai, Maharashtra',
          rating: 4.8
        }
      ],
      hotels: [
        {
          type: 'hotel',
          name: 'Taj Hotel Mumbai',
          location: 'Mumbai, Maharashtra',
          price: 300,
          rating: 4.9
        }
      ],
      restaurants: [
        {
          type: 'restaurant',
          name: 'Sea Inn Restaurant',
          location: 'Visakhapatnam, Andhra Pradesh',
          rating: 4.6
        }
      ],
      transport: [
        {
          type: 'transport',
          name: 'Air India',
          type: 'Airline',
          rating: 4.2
        }
      ]
    };

    // Filter results based on query
    const filteredResults = Object.keys(results).reduce((acc, key) => {
      acc[key] = results[key].filter(item => 
        JSON.stringify(item).toLowerCase().includes(query)
      );
      return acc;
    }, {});

    const totalResults = Object.values(filteredResults).flat().length;

    res.json({
      success: true,
      query,
      totalResults,
      data: filteredResults
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Advanced search with filters
router.post('/advanced', (req, res) => {
  try {
    const { query, category, filters } = req.body;

    if (!query) {
      return res.status(400).json({ 
        success: false, 
        error: 'Query is required' 
      });
    }

    // Mock advanced search implementation
    const results = {
      query,
      category: category || 'all',
      filters: filters || {},
      results: [
        {
          id: 1,
          title: 'Search Result 1',
          description: 'Matches your query',
          relevance: 0.95
        }
      ],
      totalResults: 1
    };

    res.json({
      success: true,
      data: results
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get trending searches
router.get('/trending', (req, res) => {
  try {
    const trendingSearches = [
      { keyword: 'Taj Mahal', count: 1250, trend: 'up' },
      { keyword: 'Beach Hotels', count: 980, trend: 'up' },
      { keyword: 'Goa Tourism', count: 850, trend: 'down' },
      { keyword: 'North India Tours', count: 720, trend: 'up' },
      { keyword: 'Kerala Backwaters', count: 650, trend: 'stable' }
    ];

    res.json({
      success: true,
      data: trendingSearches
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
