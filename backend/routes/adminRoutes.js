const express = require('express');
const {
  getDashboardStats,
  getSettings,
  updateSettings,
  getPublicSettings,
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

router.get('/settings/public', getPublicSettings);
router.get('/stats', protect, admin, getDashboardStats);
router.get('/settings', protect, admin, getSettings);
router.put('/settings', protect, admin, updateSettings);

module.exports = router;
