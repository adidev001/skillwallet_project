const express = require('express');
const { body } = require('express-validator');
const { 
  getStocks, 
  getStock, 
  getSectors,
  createStock, 
  updateStock, 
  deleteStock 
} = require('../controllers/stockController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

// Public routes
// @desc    Get all stocks
// @route   GET /api/stocks
// @access  Public
router.get('/', getStocks);

// @desc    Get unique sectors
// @route   GET /api/stocks/sectors
// @access  Public
router.get('/sectors', getSectors);

// @desc    Get single stock
// @route   GET /api/stocks/:id
// @access  Public
router.get('/:id', getStock);

// Admin only routes
// @desc    Create new stock
// @route   POST /api/stocks
// @access  Private/Admin
router.post('/', [
  authMiddleware,
  adminMiddleware,
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Stock name is required'),
  body('symbol')
    .trim()
    .notEmpty()
    .isUppercase()
    .withMessage('Stock symbol is required and must be uppercase'),
  body('price')
    .isFloat({ min: 0.01 })
    .withMessage('Price must be a positive number'),
  body('sector')
    .trim()
    .notEmpty()
    .withMessage('Sector is required'),
  body('marketCap')
    .trim()
    .notEmpty()
    .withMessage('Market cap is required'),
  body('exchange')
    .optional()
    .isIn(['NSE', 'BSE'])
    .withMessage('Exchange must be NSE or BSE')
], createStock);

// @desc    Update stock
// @route   PUT /api/stocks/:id
// @access  Private/Admin
router.put('/:id', [
  authMiddleware,
  adminMiddleware,
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Stock name cannot be empty'),
  body('symbol')
    .optional()
    .trim()
    .isUppercase()
    .withMessage('Stock symbol must be uppercase'),
  body('price')
    .optional()
    .isFloat({ min: 0.01 })
    .withMessage('Price must be a positive number'),
  body('sector')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Sector cannot be empty'),
  body('marketCap')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Market cap cannot be empty'),
  body('exchange')
    .optional()
    .isIn(['NSE', 'BSE'])
    .withMessage('Exchange must be NSE or BSE')
], updateStock);

// @desc    Delete stock
// @route   DELETE /api/stocks/:id
// @access  Private/Admin
router.delete('/:id', authMiddleware, adminMiddleware, deleteStock);

module.exports = router;