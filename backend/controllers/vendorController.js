const Vendor = require('../models/Vendor');
const Review = require('../models/Review');

// @desc Get all vendors with filters
exports.getVendors = async (req, res) => {
  try {
    const {
      city, category, eventType, minPrice, maxPrice,
      rating, search, sort, page = 1, limit = 12, featured
    } = req.query;

    const query = { isActive: true };
    if (city) query.city = new RegExp(city, 'i');
    if (category) query.category = category;
    if (eventType) query.eventTypes = { $in: [eventType] };
    if (rating) query.rating = { $gte: parseFloat(rating) };
    if (featured === 'true') query.isFeatured = true;
    if (minPrice || maxPrice) {
      query['priceRange.min'] = {};
      if (minPrice) query['priceRange.min'].$gte = parseInt(minPrice);
      if (maxPrice) query['priceRange.max'] = { $lte: parseInt(maxPrice) };
    }
    if (search) {
      query.$text = { $search: search };
    }

    const sortOptions = {
      rating: { rating: -1 },
      price_low: { 'priceRange.min': 1 },
      price_high: { 'priceRange.min': -1 },
      popular: { reviewCount: -1 },
      newest: { createdAt: -1 },
    };
    const sortBy = sortOptions[sort] || { isFeatured: -1, rating: -1 };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Vendor.countDocuments(query);
    const vendors = await Vendor.find(query)
      .populate('user', 'name email')
      .sort(sortBy)
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      success: true,
      count: vendors.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      vendors,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get single vendor
exports.getVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id).populate('user', 'name email');
    if (!vendor) {
      return res.status(404).json({ success: false, message: 'Vendor not found' });
    }
    const reviews = await Review.find({ vendor: vendor._id })
      .populate('customer', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(10);
    res.json({ success: true, vendor, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Create vendor profile
exports.createVendor = async (req, res) => {
  try {
    const existing = await Vendor.findOne({ user: req.user._id });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Vendor profile already exists' });
    }
    const vendor = await Vendor.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, vendor });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update vendor profile
exports.updateVendor = async (req, res) => {
  try {
    let vendor = await Vendor.findOne({ user: req.user._id });
    if (!vendor) {
      return res.status(404).json({ success: false, message: 'Vendor not found' });
    }
    vendor = await Vendor.findByIdAndUpdate(vendor._id, req.body, { new: true, runValidators: true });
    res.json({ success: true, vendor });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get my vendor profile
exports.getMyVendorProfile = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ user: req.user._id });
    if (!vendor) {
      return res.status(404).json({ success: false, message: 'No vendor profile found' });
    }
    res.json({ success: true, vendor });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get featured vendors
exports.getFeaturedVendors = async (req, res) => {
  try {
    const { city } = req.query;
    const query = { isActive: true, isFeatured: true };
    if (city) query.city = new RegExp(city, 'i');
    const vendors = await Vendor.find(query).limit(8);
    res.json({ success: true, vendors });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get cities with vendor counts
exports.getCities = async (req, res) => {
  try {
    const cities = await Vendor.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 20 },
    ]);
    res.json({ success: true, cities });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
