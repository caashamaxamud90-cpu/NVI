const express = require('express');
const {
  getCategories,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
  getAllCategoriesAdmin,
} = require('../controllers/categoryController');
const { protect, admin } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const router = express.Router();

router.get('/', getCategories);
router.get('/admin/all', protect, admin, getAllCategoriesAdmin);
router.get('/:slug', getCategoryBySlug);
router.post('/', protect, admin, upload.array('images', 1), createCategory);
router.put('/:id', protect, admin, upload.array('images', 1), updateCategory);
router.delete('/:id', protect, admin, deleteCategory);

module.exports = router;
