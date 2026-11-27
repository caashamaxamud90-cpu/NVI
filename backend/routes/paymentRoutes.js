const express = require('express');
const {
  getPaymentMethods,
  getAllPayments,
  verifyPayment,
} = require('../controllers/paymentController');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

router.get('/methods', getPaymentMethods);
router.get('/', protect, admin, getAllPayments);
router.put('/:id/verify', protect, admin, verifyPayment);

module.exports = router;
