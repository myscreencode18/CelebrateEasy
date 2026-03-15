const Review = require('../models/Review');
const Vendor = require('../models/Vendor');

// @desc Create review
exports.createReview = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.vendorId);
    if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found' });

    const existing = await Review.findOne({ customer: req.user._id, vendor: vendor._id });
    if (existing) return res.status(400).json({ success: false, message: 'Already reviewed this vendor' });

    const review = await Review.create({
      ...req.body,
      customer: req.user._id,
      vendor: vendor._id,
    });

    // Update vendor rating
    const reviews = await Review.find({ vendor: vendor._id });
    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    await Vendor.findByIdAndUpdate(vendor._id, {
      rating: Math.round(avgRating * 10) / 10,
      reviewCount: reviews.length,
    });

    await review.populate('customer', 'name avatar');
    res.status(201).json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get vendor reviews
exports.getVendorReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ vendor: req.params.vendorId })
      .populate('customer', 'name avatar')
      .sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
