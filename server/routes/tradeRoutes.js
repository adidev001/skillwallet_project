const express = require('express');
const { body } = require('express-validator');
const { buyStock, sellStock } = require('../controllers/tradeController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All trade routes require authentication
router.use(authMiddleware);

// @desc    Buy stocks
// @route   POST /api/trade/buy
// @access  Private
router.post('/buy', [
  body('stockId')
    .isMongoId()
    .withMessage('Valid stock ID is required'),
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer')
], buyStock);

// @desc    Sell stocks
// @route   POST /api/trade/sell
// @access  Private
router.post('/sell', [
  body('stockId')
    .isMongoId()
    .withMessage('Valid stock ID is required'),
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer')
], sellStock);

module.exports = router;