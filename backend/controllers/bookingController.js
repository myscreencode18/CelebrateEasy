const Booking = require('../models/Booking');
const Vendor = require('../models/Vendor');

// @desc Create booking
exports.createBooking = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.body.vendor);
    if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found' });

    const booking = await Booking.create({
      ...req.body,
      customer: req.user._id,
    });

    await booking.populate([
      { path: 'vendor', select: 'businessName phone whatsapp city category' },
      { path: 'customer', select: 'name email phone' },
    ]);

    res.status(201).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get my bookings (customer)
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ customer: req.user._id })
      .populate('vendor', 'businessName category city coverImage phone')
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get vendor bookings
exports.getVendorBookings = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ user: req.user._id });
    if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found' });

    const { status } = req.query;
    const query = { vendor: vendor._id };
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate('customer', 'name email phone avatar')
      .sort({ eventDate: 1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update booking status
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    booking.status = status;
    if (notes) booking.notes = notes;
    await booking.save();

    if (status === 'completed') {
      await Vendor.findByIdAndUpdate(booking.vendor, { $inc: { completedEvents: 1 } });
    }

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Cancel booking
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, customer: req.user._id });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.status === 'completed') {
      return res.status(400).json({ success: false, message: 'Cannot cancel a completed booking' });
    }
    booking.status = 'cancelled';
    booking.cancellationReason = req.body.reason || 'Cancelled by customer';
    await booking.save();
    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
