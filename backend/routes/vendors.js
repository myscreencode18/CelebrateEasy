const express = require('express');
const router = express.Router();
const {
  getVendors, getVendor, createVendor, updateVendor,
  getMyVendorProfile, getFeaturedVendors, getCities
} = require('../controllers/vendorController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getVendors);
router.get('/featured', getFeaturedVendors);
router.get('/cities', getCities);
router.get('/me', protect, getMyVendorProfile);
router.post('/', protect, authorize('vendor', 'admin'), createVendor);
router.put('/me', protect, authorize('vendor', 'admin'), updateVendor);
router.get('/:id', getVendor);

module.exports = router;
