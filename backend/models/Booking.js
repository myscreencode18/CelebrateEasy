const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
  package: {
    name: String,
    price: Number,
    includes: [String],
  },
  eventType: { type: String, required: true },
  eventDate: { type: Date, required: true },
  eventTime: { type: String },
  guestCount: { type: Number },
  venue: { type: String },
  city: { type: String },
  specialRequests: { type: String },
  totalAmount: { type: Number, required: true },
  advanceAmount: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'],
    default: 'pending',
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'partial', 'paid'],
    default: 'unpaid',
  },
  cancellationReason: { type: String },
  notes: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
