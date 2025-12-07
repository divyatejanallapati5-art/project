const express = require('express');
const router = express.Router();

// Mock database for places
const places = [
  {
    id: 1,
    name: "Taj Mahal",
    type: "UNESCO Heritage",
    location: "Agra, Uttar Pradesh",
    rating: 5.0,
    description: "Symbol of love and one of the 7 wonders of the world.",
    coordinates: { lat: 27.1751, lng: 78.0421 },
    visitingHours: "6:00 AM - 7:00 PM",
    entryFee: "250",
    contact: "+91-562-2331234",
    image: "https://via.placeholder.com/400x300?text=Taj+Mahal",
    live: true
  },
  {
    id: 2,
    name: "Gateway of India",
    type: "Monument",
    location: "Mumbai, Maharashtra",
    rating: 4.8,
    description: "Iconic monument overlooking Arabian Sea.",
    coordinates: { lat: 18.9220, lng: 72.8347 },
    visitingHours: "24 Hours",
    entryFee: "Free",
    contact: "+91-22-2285-0191",
    image: "https://via.placeholder.com/400x300?text=Gateway+of+India",
    live: true
  },
  {
    id: 3,
    name: "Hawa Mahal",
    type: "Historical Palace",
    location: "Jaipur, Rajasthan",
    rating: 4.7,
    description: "Pink City Palace of Winds with 953 small windows.",
    coordinates: { lat: 26.9245, lng: 75.8267 },
    visitingHours: "9:00 AM - 7:00 PM",
    entryFee: "200",
    contact: "+91-141-2368821",
    image: "https://via.placeholder.com/400x300?text=Hawa+Mahal",
    live: true
  }
];

// Get all places
router.get('/', (req, res) => {
  try {
    const { location, rating, sort } = req.query;
    let filtered = [...places];

    if (location) {
      filtered = filtered.filter(p => 
        p.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (rating) {
      filtered = filtered.filter(p => p.rating >= parseFloat(rating));
    }

    if (sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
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

// Get single place
router.get('/:id', (req, res) => {
  try {
    const place = places.find(p => p.id === parseInt(req.params.id));
    if (!place) {
      return res.status(404).json({ success: false, error: 'Place not found' });
    }
    res.json({ success: true, data: place });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Search places
router.get('/search/:query', (req, res) => {
  try {
    const query = req.params.query.toLowerCase();
    const results = places.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.location.toLowerCase().includes(query) ||
      p.type.toLowerCase().includes(query)
    );
    
    res.json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get places by location
router.get('/location/:location', (req, res) => {
  try {
    const location = req.params.location.toLowerCase();
    const results = places.filter(p => 
      p.location.toLowerCase().includes(location)
    );
    
    res.json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
