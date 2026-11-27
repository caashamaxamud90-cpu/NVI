const express = require('express');
const {
  getCustomers,
  getCustomerById,
  updateCustomerStatus,
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

router.use(protect, admin);
router.get('/', getCustomers);
router.get('/:id', getCustomerById);
router.put('/:id', updateCustomerStatus);

module.exports = router;
