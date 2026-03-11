const Transaction = require('../models/Transaction');

// @desc    Get user's transaction history
// @route   GET /api/transactions
// @access  Private
const getTransactions = async (req, res) => {
  try {
    const userId = req.user._id;
    const { type, page = 1, limit = 50 } = req.query;

    // Build filter object
    let filter = { user: userId };
    
    // Filter by transaction type if specified
    if (type && ['buy', 'sell'].includes(type.toLowerCase())) {
      filter.type = type.toLowerCase();
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Get transactions with stock data, sorted by newest first
    const transactions = await Transaction.find(filter)
      .populate('stock', 'name symbol sector exchange')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination
    const total = await Transaction.countDocuments(filter);

    // Format transactions for response
    const formattedTransactions = transactions.map(transaction => ({
      _id: transaction._id,
      stock: {
        _id: transaction.stock._id,
        name: transaction.stock.name,
        symbol: transaction.stock.symbol,
        sector: transaction.stock.sector,
        exchange: transaction.stock.exchange
      },
      type: transaction.type,
      quantity: transaction.quantity,
      price: transaction.price,
      totalAmount: transaction.totalAmount,
      createdAt: transaction.createdAt
    }));

    res.json({
      success: true,
      count: formattedTransactions.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      transactions: formattedTransactions
    });

  } catch (error) {
    console.error('Get transactions error:', error.message);
    res.status(500).json({
      message: 'Server error while fetching transactions'
    });
  }
};

// @desc    Get transaction statistics
// @route   GET /api/transactions/stats
// @access  Private
const getTransactionStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get transaction statistics using aggregation
    const stats = await Transaction.aggregate([
      {
        $match: { user: userId }
      },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' },
          totalQuantity: { $sum: '$quantity' }
        }
      }
    ]);

    // Get recent transactions (last 5)
    const recentTransactions = await Transaction.find({ user: userId })
      .populate('stock', 'name symbol')
      .sort({ createdAt: -1 })
      .limit(5)
      .select('stock type quantity price totalAmount createdAt');

    // Format stats
    const buyStats = stats.find(stat => stat._id === 'buy') || { count: 0, totalAmount: 0, totalQuantity: 0 };
    const sellStats = stats.find(stat => stat._id === 'sell') || { count: 0, totalAmount: 0, totalQuantity: 0 };

    res.json({
      success: true,
      stats: {
        totalTransactions: buyStats.count + sellStats.count,
        buys: {
          count: buyStats.count,
          totalAmount: buyStats.totalAmount,
          totalQuantity: buyStats.totalQuantity
        },
        sells: {
          count: sellStats.count,
          totalAmount: sellStats.totalAmount,
          totalQuantity: sellStats.totalQuantity
        }
      },
      recentTransactions: recentTransactions.map(transaction => ({
        _id: transaction._id,
        stock: {
          name: transaction.stock.name,
          symbol: transaction.stock.symbol
        },
        type: transaction.type,
        quantity: transaction.quantity,
        price: transaction.price,
        totalAmount: transaction.totalAmount,
        createdAt: transaction.createdAt
      }))
    });

  } catch (error) {
    console.error('Get transaction stats error:', error.message);
    res.status(500).json({
      message: 'Server error while fetching transaction statistics'
    });
  }
};

// @desc    Get single transaction details
// @route   GET /api/transactions/:id
// @access  Private
const getTransaction = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const transaction = await Transaction.findOne({ 
      _id: id, 
      user: userId 
    }).populate('stock', 'name symbol price sector exchange marketCap');

    if (!transaction) {
      return res.status(404).json({
        message: 'Transaction not found'
      });
    }

    res.json({
      success: true,
      transaction: {
        _id: transaction._id,
        stock: transaction.stock,
        type: transaction.type,
        quantity: transaction.quantity,
        price: transaction.price,
        totalAmount: transaction.totalAmount,
        createdAt: transaction.createdAt
      }
    });

  } catch (error) {
    console.error('Get transaction error:', error.message);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        message: 'Transaction not found'
      });
    }
    
    res.status(500).json({
      message: 'Server error while fetching transaction'
    });
  }
};

module.exports = {
  getTransactions,
  getTransactionStats,
  getTransaction
};