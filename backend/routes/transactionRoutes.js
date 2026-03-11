const express = require('express');
const { 
  getTransactions, 
  getTransactionStats, 
  getTransaction 
} = require('../controllers/transactionController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All transaction routes require authentication
router.use(authMiddleware);

// @desc    Get user's transactions
// @route   GET /api/transactions
// @access  Private
router.get('/', getTransactions);

// @desc    Get transaction statistics
// @route   GET /api/transactions/stats
// @access  Private
router.get('/stats', getTransactionStats);

// @desc    Get single transaction
// @route   GET /api/transactions/:id
// @access  Private
router.get('/:id', getTransaction);

module.exports = router;