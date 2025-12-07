const express = require('express');
const router = express.Router();

// Mock database for restaurants
const restaurants = [
  {
    id: 1,
    name: "Sea Inn Restaurant",
    cuisine: "Local Seafood",
    location: "Visakhapatnam, Andhra Pradesh",
    rating: 4.6,
    cost: "$$",
    address: "Near RK Beach Rd",
    status: "Open",
    image: "https://via.placeholder.com/400x300?text=Sea+Inn",
    contact: "0891-2234567",
    website: "www.seainnrestaurant.com",
    specialty: "Prawn curry, Fish fry",
    averageDeliveryTime: "30-45 mins",
    isVegetarian: false,
    ratings: {
      food: 4.7,
      service: 4.5,
      ambiance: 4.4
    }
  },
  {
    id: 2,
    name: "Chennai Dosa House",
    cuisine: "South Indian",
    location: "Chennai, Tamil Nadu",
    rating: 4.8,
    cost: "$",
    address: "Mylapore",
    status: "Open",
    image: "https://via.placeholder.com/400x300?text=Dosa+House",
    contact: "044-2847-1234",
    website: "www.dosahousecmh.com",
    specialty: "Dosa, Idli, Sambar",
    averageDeliveryTime: "20-30 mins",
    isVegetarian: true,
    ratings: {
      food: 4.9,
      service: 4.8,
      ambiance: 4.7
    }
  },
  {
    id: 3,
    name: "Agra Petha Sweets",
    cuisine: "Traditional Sweets",
    location: "Agra, Uttar Pradesh",
    rating: 4.9,
    cost: "$",
    address: "Taj Road",
    status: "Open",
    image: "https://via.placeholder.com/400x300?text=Petha+Sweets",
    contact: "0562-2234567",
    website: "www.agrapetha.com",
    specialty: "Petha, Sweets",
    averageDeliveryTime: "15-25 mins",
    isVegetarian: true,
    ratings: {
      food: 5.0,
      service: 4.8,
      ambiance: 4.5
    }
  }
];

// Get all restaurants
router.get('/', (req, res) => {
  try {
    const { location, cuisine, minRating, vegetarian, sort } = req.query;
    let filtered = [...restaurants];

    if (location) {
      filtered = filtered.filter(r => 
        r.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (cuisine) {
      filtered = filtered.filter(r => 
        r.cuisine.toLowerCase().includes(cuisine.toLowerCase())
      );
    }

    if (minRating) {
      filtered = filtered.filter(r => r.rating >= parseFloat(minRating));
    }

    if (vegetarian === 'true') {
      filtered = filtered.filter(r => r.isVegetarian);
    }

    if (sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'cost') {
      filtered.sort((a, b) => a.cost.length - b.cost.length);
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

// Get single restaurant
router.get('/:id', (req, res) => {
  try {
    const restaurant = restaurants.find(r => r.id === parseInt(req.params.id));
    if (!restaurant) {
      return res.status(404).json({ success: false, error: 'Restaurant not found' });
    }
    res.json({ success: true, data: restaurant });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get restaurants by cuisine
router.get('/cuisine/:cuisineType', (req, res) => {
  try {
    const cuisine = req.params.cuisineType.toLowerCase();
    const results = restaurants.filter(r => 
      r.cuisine.toLowerCase().includes(cuisine)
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

// Search restaurants
router.get('/search/:query', (req, res) => {
  try {
    const query = req.params.query.toLowerCase();
    const results = restaurants.filter(r => 
      r.name.toLowerCase().includes(query) ||
      r.location.toLowerCase().includes(query) ||
      r.cuisine.toLowerCase().includes(query) ||
      r.specialty.toLowerCase().includes(query)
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
