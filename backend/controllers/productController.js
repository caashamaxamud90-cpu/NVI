const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');
const { processUploadedFiles } = require('../middleware/upload');

const getProducts = asyncHandler(async (req, res) => {
  const {
    search,
    category,
    minPrice,
    maxPrice,
    sort,
    featured,
    page = 1,
    limit = 12,
  } = req.query;

  const filter = { isActive: true };
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { brand: { $regex: search, $options: 'i' } },
      { tags: { $regex: search, $options: 'i' } },
    ];
  }
  if (category) filter.category = category;
  if (featured === 'true') filter.featured = true;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  let sortOption = { createdAt: -1 };
  if (sort === 'price_asc') sortOption = { price: 1 };
  else if (sort === 'price_desc') sortOption = { price: -1 };
  else if (sort === 'rating') sortOption = { rating: -1 };
  else if (sort === 'name') sortOption = { name: 1 };
  else if (sort === 'newest') sortOption = { createdAt: -1 };

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(50, Math.max(1, Number(limit)));
  const skip = (pageNum - 1) * limitNum;

  const [products, total] = await Promise.all([
    Product.find(filter).populate('category', 'name slug').sort(sortOption).skip(skip).limit(limitNum),
    Product.countDocuments(filter),
  ]);

  res.json({
    success: true,
    products,
    page: pageNum,
    pages: Math.ceil(total / limitNum) || 1,
    total,
  });
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category', 'name slug');
  if (!product || (!product.isActive && (!req.user || req.user.role !== 'admin'))) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json({ success: true, product });
});

const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true }).populate(
    'category',
    'name slug'
  );
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json({ success: true, product });
});

const getRelatedProducts = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  const related = await Product.find({
    category: product.category,
    _id: { $ne: product._id },
    isActive: true,
  })
    .limit(4)
    .populate('category', 'name slug');
  res.json({ success: true, products: related });
});

const createProduct = asyncHandler(async (req, res) => {
  const images = await processUploadedFiles(req.files);
  const product = await Product.create({
    ...req.body,
    price: Number(req.body.price),
    stock: Number(req.body.stock),
    compareAtPrice: Number(req.body.compareAtPrice || 0),
    featured: req.body.featured === 'true' || req.body.featured === true,
    images: images.length ? images : req.body.images ? JSON.parse(req.body.images) : [],
    tags: req.body.tags
      ? typeof req.body.tags === 'string'
        ? req.body.tags.split(',').map((t) => t.trim())
        : req.body.tags
      : [],
  });
  res.status(201).json({ success: true, product });
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const newImages = await processUploadedFiles(req.files);
  const fields = [
    'name',
    'description',
    'shortDescription',
    'category',
    'brand',
    'sku',
    'isActive',
    'featured',
  ];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) product[f] = req.body[f];
  });
  if (req.body.price !== undefined) product.price = Number(req.body.price);
  if (req.body.stock !== undefined) product.stock = Number(req.body.stock);
  if (req.body.compareAtPrice !== undefined) product.compareAtPrice = Number(req.body.compareAtPrice);
  if (req.body.featured !== undefined) {
    product.featured = req.body.featured === 'true' || req.body.featured === true;
  }
  if (req.body.tags) {
    product.tags =
      typeof req.body.tags === 'string'
        ? req.body.tags.split(',').map((t) => t.trim())
        : req.body.tags;
  }
  if (newImages.length) {
    product.images = [...product.images, ...newImages];
  } else if (req.body.images) {
    product.images = typeof req.body.images === 'string' ? JSON.parse(req.body.images) : req.body.images;
  }

  const updated = await product.save();
  res.json({ success: true, product: updated });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  await product.deleteOne();
  res.json({ success: true, message: 'Product deleted' });
});

const getAllProductsAdmin = asyncHandler(async (req, res) => {
  const products = await Product.find().populate('category', 'name').sort({ createdAt: -1 });
  res.json({ success: true, products });
});

module.exports = {
  getProducts,
  getProductById,
  getProductBySlug,
  getRelatedProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProductsAdmin,
};
