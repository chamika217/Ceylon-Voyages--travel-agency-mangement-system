const express = require('express');
const router = express.Router();
const Package = require('../models/Package');

const seedPackages = [
  { name: 'Maldives Bliss', destination: 'Maldives', duration: '5 Days / 4 Nights', price: 1299, originalPrice: 1599, image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800', includes: ['Round Trip Flights', 'Overwater Villa', 'All Meals', 'Snorkeling Trip', 'Sunset Cruise'], featured: true, badge: 'Best Seller', maxPeople: 2 },
  { name: 'Bali Explorer', destination: 'Bali', duration: '7 Days / 6 Nights', price: 899, originalPrice: 1099, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800', includes: ['Return Flights', '4-Star Hotel', 'Daily Breakfast', 'Temple Tours', 'Rice Terrace Visit', 'Cooking Class'], featured: true, badge: 'Popular', maxPeople: 8 },
  { name: 'Paris Romance', destination: 'Paris', duration: '6 Days / 5 Nights', price: 1599, originalPrice: 1899, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800', includes: ['Return Flights', 'Boutique Hotel', 'Eiffel Tower Visit', 'Seine River Cruise', 'Wine Tasting', 'Museum Pass'], featured: true, badge: 'Romantic', maxPeople: 2 },
  { name: 'Sri Lanka Heritage', destination: 'Sri Lanka', duration: '8 Days / 7 Nights', price: 699, originalPrice: 899, image: 'https://images.unsplash.com/photo-1586892477838-2b96e85e0f96?w=800', includes: ['All Transfers', 'Hotels Included', 'Sigiriya Rock', 'Elephant Safari', 'Tea Estate Tour', 'Beach Day'], featured: false, badge: 'Value Deal', maxPeople: 10 },
  { name: 'Tokyo Discovery', destination: 'Tokyo', duration: '7 Days / 6 Nights', price: 1199, originalPrice: 1499, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800', includes: ['Return Flights', 'Central Hotel', 'City Tour', 'Mt. Fuji Day Trip', 'Sumo Show', 'Sushi Class'], featured: false, badge: 'New', maxPeople: 6 },
  { name: 'Greek Island Hop', destination: 'Santorini', duration: '9 Days / 8 Nights', price: 1899, originalPrice: 2299, image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800', includes: ['Flights Included', 'Santorini Villa', 'Mykonos Stay', 'Ferry Transfers', 'Sunset Cruise', 'Wine Tour'], featured: true, badge: 'Luxury', maxPeople: 4 },
];

async function seedIfEmpty() {
  const count = await Package.countDocuments();
  if (count === 0) {
    await Package.insertMany(seedPackages);
    console.log('✅ Packages seeded');
  }
}
seedIfEmpty();

// GET all packages
router.get('/', async (req, res) => {
  try {
    const { featured } = req.query;
    const filter = {};
    if (featured === 'true') filter.featured = true;
    const packages = await Package.find(filter).sort({ featured: -1, createdAt: -1 });
    res.json({ success: true, data: packages });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST create package
router.post('/', async (req, res) => {
  try {
    const pkg = await Package.create(req.body);
    res.status(201).json({ success: true, data: pkg });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE package
router.delete('/:id', async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
