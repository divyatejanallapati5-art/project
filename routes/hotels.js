const express = require('express');
const router = express.Router();

// Mock database for hotels
const hotels = [
  {
    id: 1,
    name: "Taj Hotel Mumbai",
    type: "5-Star Luxury",
    location: "Mumbai, Maharashtra",
    rating: 4.9,
    price: 300,
    availability: 3,
    contact: "022-6665-3000",
    website: "www.tajhotels.com",
    image: "https://via.placeholder.com/400x300?text=Taj+Hotel",
    amenities: ["WiFi", "Pool", "Gym", "Restaurant", "Spa", "Air Conditioning"],
    rooms: 565,
    checkInTime: "2:00 PM",
    checkOutTime: "12:00 PM"
  },
  {
    id: 2,
    name: "Oberoi Rajvilas Jaipur",
    type: "Luxury Resort",
    location: "Jaipur, Rajasthan",
    rating: 4.9,
    price: 280,
    availability: 4,
    contact: "0141-2688800",
    website: "www.oberoindia.com",
    image: "https://via.placeholder.com/400x300?text=Oberoi+Jaipur",
    amenities: ["WiFi", "Pool", "Garden", "Spa", "Restaurant", "Bar"],
    rooms: 168,
    checkInTime: "2:00 PM",
    checkOutTime: "12:00 PM"
  },
  {
    id: 3,
    name: "Budget Inn",
    type: "Budget Hotel",
    location: "Visakhapatnam, Andhra Pradesh",
    rating: 4.3,
    price: 40,
    availability: 20,
    contact: "0891-1111111",
    website: "www.budgetinn.com",
    image: "https://via.placeholder.com/400x300?text=Budget+Inn",
    amenities: ["WiFi", "Air Conditioning", "Restaurant"],
    rooms: 100,
    checkInTime: "2:00 PM",
    checkOutTime: "11:00 AM"
  }
];

// Get all hotels
router.get('/', (req, res) => {
  try {
    const { location, priceMin, priceMax, rating, sort } = req.query;
    let filtered = [...hotels];

    if (location) {
      filtered = filtered.filter(h => 
        h.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (priceMin) {
      filtered = filtered.filter(h => h.price >= parseFloat(priceMin));
    }

    if (priceMax) {
      filtered = filtered.filter(h => h.price <= parseFloat(priceMax));
    }

    if (rating) {
      filtered = filtered.filter(h => h.rating >= parseFloat(rating));
    }

    if (sort === 'price') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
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

// Get single hotel
router.get('/:id', (req, res) => {
  try {
    const hotel = hotels.find(h => h.id === parseInt(req.params.id));
    if (!hotel) {
      return res.status(404).json({ success: false, error: 'Hotel not found' });
    }
    res.json({ success: true, data: hotel });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Check availability
router.get('/:id/availability', (req, res) => {
  try {
    const hotel = hotels.find(h => h.id === parseInt(req.params.id));
    if (!hotel) {
      return res.status(404).json({ success: false, error: 'Hotel not found' });
    }
    
    res.json({
      success: true,
      hotelId: hotel.id,
      hotelName: hotel.name,
      availability: hotel.availability,
      totalRooms: hotel.rooms,
      occupancyRate: ((hotel.rooms - hotel.availability) / hotel.rooms * 100).toFixed(2) + '%'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Search hotels
router.get('/search/:query', (req, res) => {
  try {
    const query = req.params.query.toLowerCase();
    const results = hotels.filter(h => 
      h.name.toLowerCase().includes(query) ||
      h.location.toLowerCase().includes(query) ||
      h.type.toLowerCase().includes(query)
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
