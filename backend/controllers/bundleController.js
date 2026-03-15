const Bundle = require('../models/Bundle');

exports.getBundles = async (req, res) => {
  try {
    const { eventType, city } = req.query;
    const query = { isActive: true };
    if (eventType) query.eventType = eventType;
    if (city) query.$or = [{ city: new RegExp(city, 'i') }, { city: null }];
    const bundles = await Bundle.find(query).sort({ isFeatured: -1, bookingCount: -1 });
    res.json({ success: true, bundles });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getBundle = async (req, res) => {
  try {
    const bundle = await Bundle.findById(req.params.id);
    if (!bundle) return res.status(404).json({ success: false, message: 'Bundle not found' });
    res.json({ success: true, bundle });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
