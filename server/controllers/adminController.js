const { validationResult } = require('express-validator');
const User = require('../models/User');
const Stock = require('../models/Stock');
const Transaction = require('../models/Transaction');
const Portfolio = require('../models/Portfolio');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;

    // Build filter object
    let filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Get users (excluding passwords)
    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination
    const total = await User.countDocuments(filter);

    // Get additional stats for each user
    const usersWithStats = await Promise.all(
      users.map(async (user) => {
        const transactionCount = await Transaction.countDocuments({ user: user._id });
        const portfolioCount = await Portfolio.countDocuments({ user: user._id });
        
        return {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          balance: user.balance,
          createdAt: user.createdAt,
          stats: {
            transactionCount,
            portfolioCount
          }
        };
      })
    );

    res.json({
      success: true,
      count: usersWithStats.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      users: usersWithStats
    });

  } catch (error) {
    console.error('Get users error:', error.message);
    res.status(500).json({
      message: 'Server error while fetching users'
    });
  }
};

// @desc    Get user details by ID
// @route   GET /api/admin/users/:id
// @access  Private/Admin
const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    // Get user's portfolio
    const portfolio = await Portfolio.find({ user: user._id })
      .populate('stock', 'name symbol price')
      .select('quantity avgBuyPrice');

    // Get user's recent transactions
    const recentTransactions = await Transaction.find({ user: user._id })
      .populate('stock', 'name symbol')
      .sort({ createdAt: -1 })
      .limit(10)
      .select('stock type quantity price totalAmount createdAt');

    // Calculate portfolio value
    const portfolioValue = portfolio.reduce((total, holding) => {
      return total + (holding.quantity * holding.stock.price);
    }, 0);

    res.json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        balance: user.balance,
        createdAt: user.createdAt,
        portfolio: {
          holdings: portfolio,
          totalValue: portfolioValue,
          totalHoldings: portfolio.length
        },
        recentTransactions
      }
    });

  } catch (error) {
    console.error('Get user error:', error.message);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        message: 'User not found'
      });
    }
    
    res.status(500).json({
      message: 'Server error while fetching user'
    });
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({
        message: 'Invalid role. Must be "user" or "admin"'
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: `User role updated to ${role}`,
      user
    });

  } catch (error) {
    console.error('Update user role error:', error.message);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        message: 'User not found'
      });
    }
    
    res.status(500).json({
      message: 'Server error while updating user role'
    });
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    // Get basic counts
    const [
      totalUsers,
      totalStocks,
      totalTransactions,
      activeUsers // Users with transactions in last 30 days
    ] = await Promise.all([
      User.countDocuments(),
      Stock.countDocuments(),
      Transaction.countDocuments(),
      Transaction.distinct('user', {
        createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
      }).then(users => users.length)
    ]);

    // Get top traded stocks
    const topStocks = await Transaction.aggregate([
      {
        $group: {
          _id: '$stock',
          totalVolume: { $sum: '$quantity' },
          totalValue: { $sum: '$totalAmount' },
          transactionCount: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'stocks',
          localField: '_id',
          foreignField: '_id',
          as: 'stockInfo'
        }
      },
      {
        $unwind: '$stockInfo'
      },
      {
        $project: {
          name: '$stockInfo.name',
          symbol: '$stockInfo.symbol',
          totalVolume: 1,
          totalValue: 1,
          transactionCount: 1
        }
      },
      {
        $sort: { totalValue: -1 }
      },
      {
        $limit: 5
      }
    ]);

    // Get recent transactions for activity feed
    const recentActivity = await Transaction.find()
      .populate('user', 'name')
      .populate('stock', 'name symbol')
      .sort({ createdAt: -1 })
      .limit(10)
      .select('user stock type quantity totalAmount createdAt');

    // Get daily transaction stats for last 7 days
    const weeklyStats = await Transaction.aggregate([
      {
        $match: {
          createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
        }
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            type: '$type'
          },
          count: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' }
        }
      },
      {
        $sort: { '_id.date': 1 }
      }
    ]);

    res.json({
      success: true,
      stats: {
        overview: {
          totalUsers,
          totalStocks,
          totalTransactions,
          activeUsers
        },
        topStocks,
        recentActivity: recentActivity.map(transaction => ({
          _id: transaction._id,
          user: transaction.user.name,
          stock: {
            name: transaction.stock.name,
            symbol: transaction.stock.symbol
          },
          type: transaction.type,
          quantity: transaction.quantity,
          totalAmount: transaction.totalAmount,
          createdAt: transaction.createdAt
        })),
        weeklyStats
      }
    });

  } catch (error) {
    console.error('Get dashboard stats error:', error.message);
    res.status(500).json({
      message: 'Server error while fetching dashboard statistics'
    });
  }
};

module.exports = {
  getUsers,
  getUser,
  updateUserRole,
  getDashboardStats
};