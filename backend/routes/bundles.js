const express = require('express');
const router = express.Router();
const { getBundles, getBundle } = require('../controllers/bundleController');

router.get('/', getBundles);
router.get('/:id', getBundle);

module.exports = router;
