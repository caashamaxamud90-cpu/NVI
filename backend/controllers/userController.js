const User = require('../models/User');
const Order = require('../models/Order');
const asyncHandler = require('../utils/asyncHandler');

const getCustomers = asyncHandler(async (req, res) => {
  const customers = await User.find({ role: 'customer' }).sort({ createdAt: -1 });
  res.json({ success: true, customers });
});

const getCustomerById = asyncHandler(async (req, res) => {
  const customer = await User.findById(req.params.id);
  if (!customer) {
    res.status(404);
    throw new Error('Customer not found');
  }
  const orders = await Order.find({ user: customer._id }).sort({ createdAt: -1 });
  res.json({ success: true, customer, orders });
});

const updateCustomerStatus = asyncHandler(async (req, res) => {
  const customer = await User.findById(req.params.id);
  if (!customer) {
    res.status(404);
    throw new Error('Customer not found');
  }
  if (req.body.isActive !== undefined) customer.isActive = req.body.isActive;
  if (req.body.role && ['customer', 'admin'].includes(req.body.role)) {
    customer.role = req.body.role;
  }
  await customer.save();
  res.json({ success: true, customer });
});

module.exports = { getCustomers, getCustomerById, updateCustomerStatus };
