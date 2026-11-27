const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema(
  {
    siteName: { type: String, default: 'NVI' },
    tagline: { type: String, default: 'Premium Shopping Experience' },
    contactEmail: { type: String, default: 'support@nvi.shop' },
    contactPhone: { type: String, default: '+252 61 000 0000' },
    address: { type: String, default: 'Mogadishu, Somalia' },
    shippingFee: { type: Number, default: 5 },
    freeShippingThreshold: { type: Number, default: 100 },
    banners: [
      {
        title: String,
        subtitle: String,
        image: String,
        link: String,
        isActive: { type: Boolean, default: true },
      },
    ],
    paymentInstructions: {
      evc_plus: { type: String, default: '' },
      zaad: { type: String, default: '' },
      sahal: { type: String, default: '' },
      edahab: { type: String, default: '' },
    },
    aboutText: { type: String, default: '' },
    socialLinks: {
      facebook: { type: String, default: '' },
      twitter: { type: String, default: '' },
      instagram: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Settings', settingsSchema);
