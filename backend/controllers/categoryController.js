const Category = require('../models/Category');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');
const { processUploadedFiles } = require('../middleware/upload');

const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ isActive: true }).sort({ name: 1 });
  const withCounts = await Promise.all(
    categories.map(async (cat) => {
      const count = await Product.countDocuments({ category: cat._id, isActive: true });
      return { ...cat.toObject(), productCount: count };
    })
  );
  res.json({ success: true, categories: withCounts });
});

const getCategoryBySlug = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ slug: req.params.slug, isActive: true });
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }
  res.json({ success: true, category });
});

const createCategory = asyncHandler(async (req, res) => {
  const images = await processUploadedFiles(req.files);
  const category = await Category.create({
    name: req.body.name,
    description: req.body.description || '',
    image: images[0] || req.body.image || '',
  });
  res.status(201).json({ success: true, category });
});

const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }
  const images = await processUploadedFiles(req.files);
  if (req.body.name) category.name = req.body.name;
  if (req.body.description !== undefined) category.description = req.body.description;
  if (req.body.isActive !== undefined) {
    category.isActive = req.body.isActive === 'true' || req.body.isActive === true;
  }
  if (images[0]) category.image = images[0];
  else if (req.body.image !== undefined) category.image = req.body.image;

  const updated = await category.save();
  res.json({ success: true, category: updated });
});

const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }
  const products = await Product.countDocuments({ category: category._id });
  if (products > 0) {
    res.status(400);
    throw new Error('Cannot delete category with products. Reassign products first.');
  }
  await category.deleteOne();
  res.json({ success: true, message: 'Category deleted' });
});

const getAllCategoriesAdmin = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ name: 1 });
  res.json({ success: true, categories });
});

module.exports = {
  getCategories,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
  getAllCategoriesAdmin,
};
