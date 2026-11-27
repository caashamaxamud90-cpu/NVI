const Review = require('../models/Review');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');

const updateProductRating = async (productId) => {
  const reviews = await Review.find({ product: productId, isApproved: true });
  const numReviews = reviews.length;
  const rating = numReviews
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / numReviews
    : 0;
  await Product.findByIdAndUpdate(productId, {
    rating: Math.round(rating * 10) / 10,
    numReviews,
  });
};

const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId, isApproved: true })
    .populate('user', 'name')
    .sort({ createdAt: -1 });
  res.json({ success: true, reviews });
});

const createReview = asyncHandler(async (req, res) => {
  const { rating, title, comment, productId } = req.body;
  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const existing = await Review.findOne({ user: req.user._id, product: productId });
  if (existing) {
    res.status(400);
    throw new Error('You already reviewed this product');
  }

  const review = await Review.create({
    user: req.user._id,
    product: productId,
    rating: Number(rating),
    title: title || '',
    comment,
  });

  await updateProductRating(productId);
  const populated = await Review.findById(review._id).populate('user', 'name');
  res.status(201).json({ success: true, review: populated });
});

const getAllReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find()
    .populate('user', 'name email')
    .populate('product', 'name images')
    .sort({ createdAt: -1 });
  res.json({ success: true, reviews });
});

const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }
  const productId = review.product;
  await review.deleteOne();
  await updateProductRating(productId);
  res.json({ success: true, message: 'Review deleted' });
});

const toggleReviewApproval = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }
  review.isApproved = !review.isApproved;
  await review.save();
  await updateProductRating(review.product);
  res.json({ success: true, review });
});

module.exports = {
  getProductReviews,
  createReview,
  getAllReviews,
  deleteReview,
  toggleReviewApproval,
};
