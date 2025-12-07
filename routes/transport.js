const express = require('express');
const router = express.Router();

// Mock database for transport services
const transportServices = [
  {
    id: 1,
    name: "Air India",
    type: "Airline",
    status: "Daily Flights",
    location: "Pan-India",
    contact: "1800-180-1407",
    website: "www.airindia.com",
    image: "https://via.placeholder.com/400x300?text=Air+India",
    description: "National carrier with domestic and international flights.",
    rating: 4.2,
    routes: ["Delhi-Mumbai", "Mumbai-Bangalore", "Delhi-Goa"],
    priceRange: "3000-15000",
    bookingUrl: "www.airindia.com/book"
  },
  {
    id: 2,
    name: "Indian Railways",
    type: "Train",
    status: "Operational",
    location: "Pan-India",
    contact: "1323",
    website: "www.irctc.co.in",
    image: "https://via.placeholder.com/400x300?text=Indian+Railways",
    description: "Connect major cities across India with express trains.",
    rating: 4.0,
    routes: ["Delhi-Mumbai", "Mumbai-Goa", "Delhi-Agra"],
    priceRange: "500-5000",
    bookingUrl: "www.irctc.co.in/book"
  },
  {
    id: 3,
    name: "Ola Cabs",
    type: "Cab Service",
    status: "24/7 Available",
    location: "Major Cities",
    contact: "1800-419-4949",
    website: "www.olacabs.com",
    image: "https://via.placeholder.com/400x300?text=Ola+Cabs",
    description: "India's largest cab service with best fares.",
    rating: 4.5,
    routes: ["All cities", "Inter-city", "Airport pickup"],
    priceRange: "100-2000",
    bookingUrl: "www.olacabs.com/book"
  }
];

// Get all transport services
router.get('/', (req, res) => {
  try {
    const { type, location, rating, sort } = req.query;
    let filtered = [...transportServices];

    if (type) {
      filtered = filtered.filter(t => 
        t.type.toLowerCase().includes(type.toLowerCase())
      );
    }

    if (location) {
      filtered = filtered.filter(t => 
        t.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (rating) {
      filtered = filtered.filter(t => t.rating >= parseFloat(rating));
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

// Get single transport service
router.get('/:id', (req, res) => {
  try {
    const service = transportServices.find(t => t.id === parseInt(req.params.id));
    if (!service) {
      return res.status(404).json({ success: false, error: 'Transport service not found' });
    }
    res.json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get available routes
router.get('/:id/routes', (req, res) => {
  try {
    const service = transportServices.find(t => t.id === parseInt(req.params.id));
    if (!service) {
      return res.status(404).json({ success: false, error: 'Transport service not found' });
    }
    
    res.json({
      success: true,
      serviceName: service.name,
      routes: service.routes,
      priceRange: service.priceRange
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Search transport services
router.get('/search/:query', (req, res) => {
  try {
    const query = req.params.query.toLowerCase();
    const results = transportServices.filter(t => 
      t.name.toLowerCase().includes(query) ||
      t.type.toLowerCase().includes(query) ||
      t.location.toLowerCase().includes(query)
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
