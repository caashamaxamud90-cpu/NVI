const Payment = require('../models/Payment');
const Order = require('../models/Order');
const asyncHandler = require('../utils/asyncHandler');

const getPaymentMethods = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    methods: [
      { id: 'cod', name: 'Cash on Delivery', type: 'cod' },
      { id: 'evc_plus', name: 'EVC Plus', type: 'mobile_money' },
      { id: 'zaad', name: 'ZAAD', type: 'mobile_money' },
      { id: 'sahal', name: 'Sahal', type: 'mobile_money' },
      { id: 'edahab', name: 'eDahab', type: 'mobile_money' },
      { id: 'online', name: 'Online Payment Gateway', type: 'gateway', note: 'Configure with official credentials' },
    ],
    instructions: {
      evc_plus: {
        number: process.env.EVC_PLUS_NUMBER,
        accountName: process.env.PAYMENT_ACCOUNT_NAME,
        steps: [
          'Dial *712# or use your EVC Plus app',
          `Send payment to ${process.env.EVC_PLUS_NUMBER}`,
          'Enter the transaction reference at checkout',
          'Admin will verify your payment',
        ],
      },
      zaad: {
        number: process.env.ZAAD_NUMBER,
        accountName: process.env.PAYMENT_ACCOUNT_NAME,
        steps: [
          'Open ZAAD wallet',
          `Send payment to ${process.env.ZAAD_NUMBER}`,
          'Enter the transaction reference at checkout',
          'Admin will verify your payment',
        ],
      },
      sahal: {
        number: process.env.SAHAL_NUMBER,
        accountName: process.env.PAYMENT_ACCOUNT_NAME,
        steps: [
          'Open Sahal wallet',
          `Send payment to ${process.env.SAHAL_NUMBER}`,
          'Enter the transaction reference at checkout',
          'Admin will verify your payment',
        ],
      },
      edahab: {
        number: process.env.EDAHAB_NUMBER,
        accountName: process.env.PAYMENT_ACCOUNT_NAME,
        steps: [
          'Open eDahab wallet',
          `Send payment to ${process.env.EDAHAB_NUMBER}`,
          'Enter the transaction reference at checkout',
          'Admin will verify your payment',
        ],
      },
      online: {
        note: 'Online gateway requires official API credentials. Configure in environment when available.',
      },
    },
  });
});

const getAllPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find()
    .populate('user', 'name email phone')
    .populate('order', 'orderNumber total orderStatus')
    .sort({ createdAt: -1 });
  res.json({ success: true, payments });
});

const verifyPayment = asyncHandler(async (req, res) => {
  const payment = await Payment.findById(req.params.id);
  if (!payment) {
    res.status(404);
    throw new Error('Payment not found');
  }

  const { status, notes } = req.body;
  payment.status = status || 'verified';
  payment.notes = notes || payment.notes;
  payment.verifiedBy = req.user._id;
  payment.verifiedAt = new Date();
  await payment.save();

  const order = await Order.findById(payment.order);
  if (order) {
    if (payment.status === 'verified') {
      order.paymentStatus = 'paid';
      if (order.orderStatus === 'pending') {
        order.orderStatus = 'confirmed';
        order.statusHistory.push({ status: 'confirmed', note: 'Payment verified' });
      }
    } else if (payment.status === 'failed') {
      order.paymentStatus = 'failed';
    } else if (payment.status === 'refunded') {
      order.paymentStatus = 'refunded';
    }
    await order.save();
  }

  res.json({ success: true, payment });
});

module.exports = { getPaymentMethods, getAllPayments, verifyPayment };
