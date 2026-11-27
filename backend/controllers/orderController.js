const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const Payment = require('../models/Payment');
const Settings = require('../models/Settings');
const asyncHandler = require('../utils/asyncHandler');

const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod, couponCode, paymentReference, senderNumber, notes } =
    req.body;

  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  if (!cart || !cart.items.length) {
    res.status(400);
    throw new Error('Cart is empty');
  }

  for (const item of cart.items) {
    if (!item.product || !item.product.isActive) {
      res.status(400);
      throw new Error(`Product unavailable: ${item.product?.name || 'Unknown'}`);
    }
    if (item.product.stock < item.quantity) {
      res.status(400);
      throw new Error(`Insufficient stock for ${item.product.name}`);
    }
  }

  const subtotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  let settings = await Settings.findOne();
  if (!settings) settings = await Settings.create({});

  let shippingFee = settings.shippingFee || 5;
  if (subtotal >= (settings.freeShippingThreshold || 100)) shippingFee = 0;

  let discount = 0;
  let appliedCoupon = '';
  if (couponCode) {
    const coupon = await Coupon.findOne({ code: couponCode.toUpperCase() });
    if (!coupon) {
      res.status(400);
      throw new Error('Invalid coupon code');
    }
    const validity = coupon.isValid(subtotal);
    if (!validity.valid) {
      res.status(400);
      throw new Error(validity.message);
    }
    discount = coupon.calculateDiscount(subtotal);
    appliedCoupon = coupon.code;
    coupon.usedCount += 1;
    await coupon.save();
  }

  const total = Math.max(0, subtotal + shippingFee - discount);
  const mobileMoney = ['evc_plus', 'zaad', 'sahal', 'edahab'];
  const paymentStatus = paymentMethod === 'cod' ? 'pending' : 'awaiting_verification';

  const orderItems = cart.items.map((i) => ({
    product: i.product._id,
    name: i.product.name,
    image: i.product.images?.[0] || '',
    price: i.price,
    quantity: i.quantity,
  }));

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    shippingAddress,
    paymentMethod,
    paymentStatus,
    paymentReference: paymentReference || '',
    subtotal,
    shippingFee,
    discount,
    couponCode: appliedCoupon,
    total,
    notes: notes || '',
  });

  await Payment.create({
    order: order._id,
    user: req.user._id,
    method: paymentMethod,
    amount: total,
    status: paymentMethod === 'cod' ? 'pending' : 'awaiting_verification',
    transactionReference: paymentReference || '',
    senderNumber: senderNumber || '',
  });

  for (const item of cart.items) {
    await Product.findByIdAndUpdate(item.product._id, {
      $inc: { stock: -item.quantity },
    });
  }

  cart.items = [];
  await cart.save();

  if (mobileMoney.includes(paymentMethod) && !paymentReference) {
    // still valid — admin verifies later
  }

  const populated = await Order.findById(order._id).populate('user', 'name email phone');
  res.status(201).json({ success: true, order: populated });
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email phone');
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized');
  }
  res.json({ success: true, order });
});

const trackOrder = asyncHandler(async (req, res) => {
  const { orderNumber } = req.params;
  const order = await Order.findOne({ orderNumber }).select(
    'orderNumber orderStatus statusHistory trackingNumber createdAt paymentStatus'
  );
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  res.json({
    success: true,
    tracking: {
      orderNumber: order.orderNumber,
      orderStatus: order.orderStatus,
      statusHistory: order.statusHistory,
      trackingNumber: order.trackingNumber,
      createdAt: order.createdAt,
      paymentStatus: order.paymentStatus,
    },
  });
});


const getAllOrders = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status) filter.orderStatus = status;
  const skip = (Number(page) - 1) * Number(limit);
  const [orders, total] = await Promise.all([
    Order.find(filter)
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Order.countDocuments(filter),
  ]);
  res.json({ success: true, orders, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderStatus, trackingNumber, note } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (orderStatus) {
    order.orderStatus = orderStatus;
    order.statusHistory.push({ status: orderStatus, note: note || `Status updated to ${orderStatus}` });
  }
  if (trackingNumber !== undefined) order.trackingNumber = trackingNumber;
  await order.save();
  res.json({ success: true, order });
});

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  trackOrder,
  getAllOrders,
  updateOrderStatus,
};
