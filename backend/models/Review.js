const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  rating: { type: Number, required: true, min: 1, max: 5 },
  title: { type: String },
  comment: { type: String, required: true },
  photos: [String],
  eventType: { type: String },
  isVerified: { type: Boolean, default: false },
  vendorReply: {
    comment: String,
    repliedAt: Date,
  },
}, { timestamps: true });

reviewSchema.index({ vendor: 1 });

module.exports = mongoose.model('Review', reviewSchema);
