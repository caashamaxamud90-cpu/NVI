const express = require('express');
const { getSalesAnalytics } = require('../controllers/analyticsController');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, admin, getSalesAnalytics);

module.exports = router;
