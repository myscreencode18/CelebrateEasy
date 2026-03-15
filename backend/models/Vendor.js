const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  includes: [String],
  duration: { type: String },
  isPopular: { type: Boolean, default: false },
});

const vendorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  businessName: { type: String, required: true, trim: true },
  tagline: { type: String },
  description: { type: String, required: true },
  category: { type: String, required: true, enum: [
    'decorator', 'bakery', 'photographer', 'musician', 'caterer',
    'balloon_artist', 'magician', 'florist', 'entertainer', 'venue'
  ]},
  eventTypes: [{ type: String, enum: [
    'birthday', 'baby_shower', 'anniversary', 'house_party',
    'office_celebration', 'kids_party', 'wedding'
  ]}],
  city: { type: String, required: true },
  area: { type: String },
  address: { type: String },
  phone: { type: String, required: true },
  whatsapp: { type: String },
  email: { type: String },
  images: [String],
  coverImage: { type: String, default: '' },
  packages: [packageSchema],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  completedEvents: { type: Number, default: 0 },
  priceRange: {
    min: { type: Number, default: 0 },
    max: { type: Number, default: 0 },
  },
  availability: [{ type: String }],
  isVerified: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  plan: { type: String, enum: ['free', 'basic', 'premium'], default: 'free' },
  planExpiry: { type: Date },
  tags: [String],
  socialLinks: {
    instagram: String,
    facebook: String,
  },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

vendorSchema.index({ city: 1, category: 1 });
vendorSchema.index({ businessName: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Vendor', vendorSchema);
