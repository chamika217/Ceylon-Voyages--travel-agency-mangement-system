const mongoose = require('mongoose');

const DestinationSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  country:     { type: String, required: true },
  category:    { type: String, enum: ['Beach', 'City', 'Culture', 'Adventure', 'Nature'], required: true },
  description: { type: String, required: true },
  image:       { type: String, required: true },
  rating:      { type: Number, default: 4.5, min: 1, max: 5 },
  reviews:     { type: Number, default: 0 },
  priceFrom:   { type: Number, required: true },
  featured:    { type: Boolean, default: false },
  createdAt:   { type: Date, default: Date.now },
});

module.exports = mongoose.models?.Destination || mongoose.model('Destination', DestinationSchema);
