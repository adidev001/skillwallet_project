const express = require('express');
const { body } = require('express-validator');
const { 
  getUsers, 
  getUser, 
  updateUserRole, 
  getDashboardStats 
} = require('../controllers/adminController');
const { 
  createStock, 
  updateStock, 
  deleteStock 
} = require('../controllers/stockController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

// All admin routes require authentication and admin role
router.use(authMiddleware);
router.use(adminMiddleware);

// Dashboard and Statistics
// @desc    Get admin dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
router.get('/stats', getDashboardStats);

// User Management
// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
router.get('/users', getUsers);

// @desc    Get single user details
// @route   GET /api/admin/users/:id
// @access  Private/Admin
router.get('/users/:id', getUser);

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
router.put('/users/:id/role', [
  body('role')
    .isIn(['user', 'admin'])
    .withMessage('Role must be either "user" or "admin"')
], updateUserRole);

// Stock Management (Admin versions with validation)
// @desc    Create new stock
// @route   POST /api/admin/stocks
// @access  Private/Admin
router.post('/stocks', [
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
  body('change')
    .optional()
    .isFloat()
    .withMessage('Change must be a valid number'),
  body('sector')
    .trim()
    .notEmpty()
    .withMessage('Sector is required'),
  body('exchange')
    .optional()
    .isIn(['NSE', 'BSE'])
    .withMessage('Exchange must be NSE or BSE'),
  body('marketCap')
    .trim()
    .notEmpty()
    .withMessage('Market cap is required')
], createStock);

// @desc    Update stock
// @route   PUT /api/admin/stocks/:id
// @access  Private/Admin
router.put('/stocks/:id', [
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
  body('change')
    .optional()
    .isFloat()
    .withMessage('Change must be a valid number'),
  body('sector')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Sector cannot be empty'),
  body('exchange')
    .optional()
    .isIn(['NSE', 'BSE'])
    .withMessage('Exchange must be NSE or BSE'),
  body('marketCap')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Market cap cannot be empty')
], updateStock);

// @desc    Delete stock
// @route   DELETE /api/admin/stocks/:id
// @access  Private/Admin
router.delete('/stocks/:id', deleteStock);

module.exports = router;