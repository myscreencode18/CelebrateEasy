const mongoose = require('mongoose');

const bundleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  eventType: { type: String, required: true },
  city: { type: String },
  coverImage: { type: String },
  services: [{
    vendorCategory: String,
    description: String,
  }],
  originalPrice: { type: Number, required: true },
  discountedPrice: { type: Number, required: true },
  discount: { type: Number },
  includes: [String],
  maxGuests: { type: Number },
  duration: { type: String },
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  bookingCount: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Bundle', bundleSchema);
