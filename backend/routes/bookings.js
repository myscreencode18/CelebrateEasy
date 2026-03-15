const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, getVendorBookings, updateBookingStatus, cancelBooking } = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/vendor', protect, authorize('vendor'), getVendorBookings);
router.put('/:id/status', protect, authorize('vendor', 'admin'), updateBookingStatus);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;
