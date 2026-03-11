const Watchlist = require('../models/Watchlist');
const Stock = require('../models/Stock');

// @desc    Get user's watchlist
// @route   GET /api/watchlist
// @access  Private
const getWatchlist = async (req, res) => {
  try {
    const userId = req.user._id;

    // Find or create watchlist for user
    let watchlist = await Watchlist.findOne({ user: userId })
      .populate('stocks', 'name symbol price change sector exchange marketCap');

    if (!watchlist) {
      // Create empty watchlist if doesn't exist
      watchlist = new Watchlist({
        user: userId,
        stocks: []
      });
      await watchlist.save();
    }

    res.json({
      success: true,
      watchlist: {
        _id: watchlist._id,
        stocks: watchlist.stocks,
        createdAt: watchlist.createdAt,
        updatedAt: watchlist.updatedAt
      }
    });

  } catch (error) {
    console.error('Get watchlist error:', error.message);
    res.status(500).json({
      message: 'Server error while fetching watchlist'
    });
  }
};

// @desc    Add stock to watchlist
// @route   POST /api/watchlist/:stockId
// @access  Private
const addToWatchlist = async (req, res) => {
  try {
    const userId = req.user._id;
    const { stockId } = req.params;

    // Check if stock exists
    const stock = await Stock.findById(stockId);
    if (!stock) {
      return res.status(404).json({
        message: 'Stock not found'
      });
    }

    // Find or create watchlist
    let watchlist = await Watchlist.findOne({ user: userId });
    if (!watchlist) {
      watchlist = new Watchlist({
        user: userId,
        stocks: [stockId]
      });
    } else {
      // Check if stock is already in watchlist
      if (watchlist.stocks.includes(stockId)) {
        return res.status(400).json({
          message: 'Stock is already in your watchlist'
        });
      }
      watchlist.stocks.push(stockId);
    }

    await watchlist.save();

    // Populate the updated watchlist
    await watchlist.populate('stocks', 'name symbol price change sector exchange marketCap');

    res.json({
      success: true,
      message: `${stock.name} added to watchlist`,
      watchlist: {
        _id: watchlist._id,
        stocks: watchlist.stocks,
        updatedAt: watchlist.updatedAt
      }
    });

  } catch (error) {
    console.error('Add to watchlist error:', error.message);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        message: 'Invalid stock ID'
      });
    }
    
    res.status(500).json({
      message: 'Server error while adding to watchlist'
    });
  }
};

// @desc    Remove stock from watchlist
// @route   DELETE /api/watchlist/:stockId
// @access  Private
const removeFromWatchlist = async (req, res) => {
  try {
    const userId = req.user._id;
    const { stockId } = req.params;

    // Find user's watchlist
    const watchlist = await Watchlist.findOne({ user: userId });
    if (!watchlist) {
      return res.status(404).json({
        message: 'Watchlist not found'
      });
    }

    // Check if stock is in watchlist
    if (!watchlist.stocks.includes(stockId)) {
      return res.status(404).json({
        message: 'Stock not found in watchlist'
      });
    }

    // Get stock name for response
    const stock = await Stock.findById(stockId);
    const stockName = stock ? stock.name : 'Stock';

    // Remove stock from watchlist
    watchlist.stocks = watchlist.stocks.filter(id => !id.equals(stockId));
    await watchlist.save();

    // Populate the updated watchlist
    await watchlist.populate('stocks', 'name symbol price change sector exchange marketCap');

    res.json({
      success: true,
      message: `${stockName} removed from watchlist`,
      watchlist: {
        _id: watchlist._id,
        stocks: watchlist.stocks,
        updatedAt: watchlist.updatedAt
      }
    });

  } catch (error) {
    console.error('Remove from watchlist error:', error.message);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        message: 'Invalid stock ID'
      });
    }
    
    res.status(500).json({
      message: 'Server error while removing from watchlist'
    });
  }
};

// @desc    Clear entire watchlist
// @route   DELETE /api/watchlist
// @access  Private
const clearWatchlist = async (req, res) => {
  try {
    const userId = req.user._id;

    const watchlist = await Watchlist.findOne({ user: userId });
    if (!watchlist) {
      return res.status(404).json({
        message: 'Watchlist not found'
      });
    }

    watchlist.stocks = [];
    await watchlist.save();

    res.json({
      success: true,
      message: 'Watchlist cleared successfully',
      watchlist: {
        _id: watchlist._id,
        stocks: watchlist.stocks,
        updatedAt: watchlist.updatedAt
      }
    });

  } catch (error) {
    console.error('Clear watchlist error:', error.message);
    res.status(500).json({
      message: 'Server error while clearing watchlist'
    });
  }
};

module.exports = {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  clearWatchlist
};