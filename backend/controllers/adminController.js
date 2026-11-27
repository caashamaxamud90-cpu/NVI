const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const Settings = require('../models/Settings');
const asyncHandler = require('../utils/asyncHandler');

const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalOrders,
    totalProducts,
    totalCustomers,
    pendingOrders,
    completedOrders,
    lowStockProducts,
    paidOrders,
  ] = await Promise.all([
    Order.countDocuments(),
    Product.countDocuments(),
    User.countDocuments({ role: 'customer' }),
    Order.countDocuments({ orderStatus: 'pending' }),
    Order.countDocuments({ orderStatus: 'delivered' }),
    Product.countDocuments({
      $expr: { $lte: ['$stock', '$lowStockThreshold'] },
      isActive: true,
    }),
    Order.find({
      paymentStatus: { $in: ['paid'] },
      orderStatus: { $ne: 'cancelled' },
    }).select('total'),
  ]);

  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.total, 0);

  // Also count delivered COD as revenue
  const deliveredCod = await Order.find({
    paymentMethod: 'cod',
    orderStatus: 'delivered',
  }).select('total');
  const codRevenue = deliveredCod.reduce((sum, o) => sum + o.total, 0);

  res.json({
    success: true,
    stats: {
      totalRevenue: totalRevenue + codRevenue,
      totalOrders,
      totalProducts,
      totalCustomers,
      pendingOrders,
      completedOrders,
      lowStockProducts,
    },
  });
});

const getSettings = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();
  if (!settings) settings = await Settings.create({});
  res.json({ success: true, settings });
});

const updateSettings = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();
  if (!settings) settings = await Settings.create({});
  Object.assign(settings, req.body);
  await settings.save();
  res.json({ success: true, settings });
});

const getPublicSettings = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();
  if (!settings) settings = await Settings.create({});
  res.json({
    success: true,
    settings: {
      siteName: settings.siteName,
      tagline: settings.tagline,
      contactEmail: settings.contactEmail,
      contactPhone: settings.contactPhone,
      address: settings.address,
      shippingFee: settings.shippingFee,
      freeShippingThreshold: settings.freeShippingThreshold,
      banners: settings.banners.filter((b) => b.isActive),
      aboutText: settings.aboutText,
      socialLinks: settings.socialLinks,
    },
  });
});

module.exports = { getDashboardStats, getSettings, updateSettings, getPublicSettings };
