const Order = require('../models/Order');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');

const getSalesAnalytics = asyncHandler(async (req, res) => {
  const days = Number(req.query.days) || 30;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const orders = await Order.find({
    createdAt: { $gte: startDate },
    orderStatus: { $ne: 'cancelled' },
  }).select('total createdAt orderStatus paymentMethod items');

  const salesByDay = {};
  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    salesByDay[key] = { date: key, revenue: 0, orders: 0 };
  }

  orders.forEach((order) => {
    const key = order.createdAt.toISOString().slice(0, 10);
    if (salesByDay[key]) {
      salesByDay[key].revenue += order.total;
      salesByDay[key].orders += 1;
    }
  });

  const chartData = Object.values(salesByDay).sort((a, b) => a.date.localeCompare(b.date));

  const statusBreakdown = await Order.aggregate([
    { $group: { _id: '$orderStatus', count: { $sum: 1 } } },
  ]);

  const paymentBreakdown = await Order.aggregate([
    { $group: { _id: '$paymentMethod', count: { $sum: 1 }, revenue: { $sum: '$total' } } },
  ]);

  const topProducts = await Order.aggregate([
    { $unwind: '$items' },
    {
      $group: {
        _id: '$items.product',
        name: { $first: '$items.name' },
        sold: { $sum: '$items.quantity' },
        revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
      },
    },
    { $sort: { sold: -1 } },
    { $limit: 10 },
  ]);

  const lowStock = await Product.find({
    isActive: true,
    $expr: { $lte: ['$stock', '$lowStockThreshold'] },
  })
    .select('name stock lowStockThreshold images price')
    .limit(10);

  res.json({
    success: true,
    analytics: {
      chartData,
      statusBreakdown,
      paymentBreakdown,
      topProducts,
      lowStock,
      periodRevenue: orders.reduce((s, o) => s + o.total, 0),
      periodOrders: orders.length,
    },
  });
});

module.exports = { getSalesAnalytics };