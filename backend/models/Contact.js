const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  fullName:    { type: String, required: true, trim: true },
  email:       { type: String, required: true, trim: true, lowercase: true },
  phone:       { type: String, required: true, trim: true },
  destination: { type: String, required: true },
  message:     { type: String, required: true, trim: true },
  createdAt:   { type: Date, default: Date.now },
});

module.exports = mongoose.model('Contact', ContactSchema);
