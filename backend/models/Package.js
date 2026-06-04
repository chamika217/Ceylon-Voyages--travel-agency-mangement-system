const mongoose = require('mongoose');

const PackageSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  destination: { type: String, required: true },
  duration:    { type: String, required: true },
  price:       { type: Number, required: true },
  originalPrice: { type: Number },
  image:       { type: String, required: true },
  includes:    [{ type: String }],
  featured:    { type: Boolean, default: false },
  badge:       { type: String, default: '' },
  maxPeople:   { type: Number, default: 10 },
  createdAt:   { type: Date, default: Date.now },
});

module.exports = mongoose.models?.Package || mongoose.model('Package', PackageSchema);
