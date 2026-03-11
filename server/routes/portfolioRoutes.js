const express = require('express');
const { getPortfolio, getPortfolioHoldings } = require('../controllers/portfolioController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All portfolio routes require authentication
router.use(authMiddleware);

// @desc    Get user's portfolio
// @route   GET /api/portfolio
// @access  Private
router.get('/', getPortfolio);

// @desc    Get portfolio holdings for charts
// @route   GET /api/portfolio/holdings
// @access  Private
router.get('/holdings', getPortfolioHoldings);

module.exports = router;