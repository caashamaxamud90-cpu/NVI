const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name: { type: String, required: true },
  image: { type: String, default: '' },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
});

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderNumber: { type: String, unique: true },
    items: [orderItemSchema],
    shippingAddress: {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, default: '' },
      country: { type: String, default: 'Somalia' },
      zipCode: { type: String, default: '' },
    },
    paymentMethod: {
      type: String,
      enum: ['cod', 'evc_plus', 'zaad', 'sahal', 'edahab', 'online'],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'awaiting_verification', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
    paymentReference: { type: String, default: '' },
    paymentNotes: { type: String, default: '' },
    orderStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
    },
    statusHistory: [
      {
        status: String,
        note: String,
        at: { type: Date, default: Date.now },
      },
    ],
    subtotal: { type: Number, required: true },
    shippingFee: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    couponCode: { type: String, default: '' },
    total: { type: Number, required: true },
    trackingNumber: { type: String, default: '' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

orderSchema.pre('save', function setOrderNumber(next) {
  if (!this.orderNumber) {
    this.orderNumber = 'NVI-' + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 1000);
  }
  if (this.isNew) {
    this.statusHistory.push({ status: this.orderStatus, note: 'Order placed' });
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
