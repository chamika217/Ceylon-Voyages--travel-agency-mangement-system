const express = require('express');
const router = express.Router();
const Destination = require('../models/Destination');

const seedDestinations = [
  { name: 'Maldives', country: 'Indian Ocean', category: 'Beach', description: 'Crystal-clear lagoons, vibrant coral reefs, and stunning overwater bungalows make Maldives the ultimate tropical paradise.', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800', rating: 4.9, reviews: 2341, priceFrom: 1299, featured: true },
  { name: 'Bali', country: 'Indonesia', category: 'Culture', description: 'Ancient temples, emerald rice terraces, sacred monkey forests, and a vibrant arts scene blend perfectly in this magical island.', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800', rating: 4.8, reviews: 3120, priceFrom: 899, featured: true },
  { name: 'Paris', country: 'France', category: 'City', description: 'The City of Light dazzles with iconic landmarks, world-class cuisine, haute couture fashion, and unparalleled artistic heritage.', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800', rating: 4.7, reviews: 4205, priceFrom: 1599, featured: true },
  { name: 'Santorini', country: 'Greece', category: 'Beach', description: 'Iconic whitewashed villages perched on volcanic cliffs, stunning caldera views, and legendary sunsets over the Aegean Sea.', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800', rating: 4.9, reviews: 1876, priceFrom: 1899, featured: false },
  { name: 'Tokyo', country: 'Japan', category: 'City', description: 'Where ancient shrines and futuristic skyscrapers coexist — a mesmerizing blend of tradition, technology, and culinary artistry.', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800', rating: 4.8, reviews: 2654, priceFrom: 1199, featured: true },
  { name: 'Sri Lanka', country: 'South Asia', category: 'Culture', description: 'The Pearl of the Indian Ocean — ancient ruins, misty tea estates, wild elephants, and pristine beaches await you.', image: 'https://images.unsplash.com/photo-1586892477838-2b96e85e0f96?w=800', rating: 4.7, reviews: 1432, priceFrom: 699, featured: false },
  { name: 'Dubai', country: 'UAE', category: 'City', description: 'A city of superlatives — the tallest buildings, most luxurious hotels, thrilling desert safaris, and world-class shopping.', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800', rating: 4.6, reviews: 1987, priceFrom: 999, featured: false },
  { name: 'Swiss Alps', country: 'Switzerland', category: 'Adventure', description: 'Snow-capped peaks, pristine ski slopes, scenic mountain railways, and charming alpine villages straight out of a fairy tale.', image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800', rating: 4.8, reviews: 1123, priceFrom: 2199, featured: false },
  { name: 'Phuket', country: 'Thailand', category: 'Beach', description: 'Thailand\'s largest island offers powder-white beaches, turquoise waters, vibrant nightlife, and incredible Thai cuisine.', image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=800', rating: 4.6, reviews: 2890, priceFrom: 799, featured: false },
];

// Seed if empty
async function seedIfEmpty() {
  const count = await Destination.countDocuments();
  if (count === 0) {
    await Destination.insertMany(seedDestinations);
    console.log('✅ Destinations seeded');
  }
}
seedIfEmpty();

// GET all destinations
router.get('/', async (req, res) => {
  try {
    const { category, featured } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (featured === 'true') filter.featured = true;
    const destinations = await Destination.find(filter).sort({ featured: -1, rating: -1 });
    res.json({ success: true, data: destinations });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST create destination
router.post('/', async (req, res) => {
  try {
    const destination = await Destination.create(req.body);
    res.status(201).json({ success: true, data: destination });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE destination
router.delete('/:id', async (req, res) => {
  try {
    await Destination.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
