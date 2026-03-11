const express = require('express');
const { 
  getWatchlist, 
  addToWatchlist, 
  removeFromWatchlist, 
  clearWatchlist 
} = require('../controllers/watchlistController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All watchlist routes require authentication
router.use(authMiddleware);

// @desc    Get user's watchlist
// @route   GET /api/watchlist
// @access  Private
router.get('/', getWatchlist);

// @desc    Clear entire watchlist
// @route   DELETE /api/watchlist
// @access  Private
router.delete('/', clearWatchlist);

// @desc    Add stock to watchlist
// @route   POST /api/watchlist/:stockId
// @access  Private
router.post('/:stockId', addToWatchlist);

// @desc    Remove stock from watchlist
// @route   DELETE /api/watchlist/:stockId
// @access  Private
router.delete('/:stockId', removeFromWatchlist);

module.exports = router;