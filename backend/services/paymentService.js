/**
 * Payment helpers for NVI.
 * Mobile money is instruction + admin verification based.
 * Online gateway hooks can be added when official API credentials are available.
 */

const getMerchantDetails = (method) => {
  const map = {
    evc_plus: {
      number: process.env.EVC_PLUS_NUMBER,
      name: process.env.PAYMENT_ACCOUNT_NAME,
    },
    zaad: {
      number: process.env.ZAAD_NUMBER,
      name: process.env.PAYMENT_ACCOUNT_NAME,
    },
    sahal: {
      number: process.env.SAHAL_NUMBER,
      name: process.env.PAYMENT_ACCOUNT_NAME,
    },
    edahab: {
      number: process.env.EDAHAB_NUMBER,
      name: process.env.PAYMENT_ACCOUNT_NAME,
    },
  };
  return map[method] || null;
};

const requiresVerification = (method) =>
  ['evc_plus', 'zaad', 'sahal', 'edahab', 'online'].includes(method);

module.exports = { getMerchantDetails, requiresVerification };
