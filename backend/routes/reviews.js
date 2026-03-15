const express = require('express');
const router = express.Router();
const { createReview, getVendorReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.post('/:vendorId', protect, createReview);
router.get('/:vendorId', getVendorReviews);

module.exports = router;
