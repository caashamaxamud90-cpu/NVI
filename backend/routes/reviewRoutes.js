const express = require('express');
const {
  getProductReviews,
  createReview,
  getAllReviews,
  deleteReview,
  toggleReviewApproval,
} = require('../controllers/reviewController');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

router.get('/product/:productId', getProductReviews);
router.post('/', protect, createReview);
router.get('/admin/all', protect, admin, getAllReviews);
router.delete('/:id', protect, admin, deleteReview);
router.put('/:id/toggle', protect, admin, toggleReviewApproval);

module.exports = router;
