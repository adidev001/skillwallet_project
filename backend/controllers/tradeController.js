const { validationResult } = require('express-validator');
const Stock = require('../models/Stock');
const User = require('../models/User');
const Portfolio = require('../models/Portfolio');
const Transaction = require('../models/Transaction');

// @desc    Buy stocks
// @route   POST /api/trade/buy
// @access  Private
const buyStock = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { stockId, quantity } = req.body;
    const userId = req.user._id;

    // Fetch stock details
    const stock = await Stock.findById(stockId);
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found' });
    }

    // Calculate total cost
    const totalCost = stock.price * quantity;

    // Fetch user and check balance
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.balance < totalCost) {
      return res.status(400).json({
        message: `Insufficient balance. Required: ₹${totalCost.toLocaleString('en-IN')}, Available: ₹${user.balance.toLocaleString('en-IN')}`
      });
    }

    // Deduct balance
    user.balance -= totalCost;
    await user.save();

    // Upsert portfolio entry
    let portfolio = await Portfolio.findOne({ user: userId, stock: stockId });

    if (portfolio) {
      const oldTotal = portfolio.quantity * portfolio.avgBuyPrice;
      const newTotal = oldTotal + totalCost;
      const newQty = portfolio.quantity + quantity;
      portfolio.quantity = newQty;
      portfolio.avgBuyPrice = newTotal / newQty;
      await portfolio.save();
    } else {
      portfolio = await Portfolio.create({
        user: userId,
        stock: stockId,
        quantity,
        avgBuyPrice: stock.price
      });
    }

    // Record transaction
    const transaction = await Transaction.create({
      user: userId,
      stock: stockId,
      type: 'buy',
      quantity,
      price: stock.price,
      totalAmount: totalCost
    });

    await transaction.populate('stock', 'name symbol');

    res.status(201).json({
      success: true,
      message: `Successfully bought ${quantity} shares of ${stock.name}`,
      transaction: {
        id: transaction._id,
        stock: { name: stock.name, symbol: stock.symbol },
        type: transaction.type,
        quantity: transaction.quantity,
        price: transaction.price,
        totalAmount: transaction.totalAmount,
        createdAt: transaction.createdAt
      },
      updatedBalance: user.balance
    });

  } catch (error) {
    console.error('Buy stock error:', error.message);
    res.status(500).json({ message: 'Server error during stock purchase' });
  }
};

// @desc    Sell stocks
// @route   POST /api/trade/sell
// @access  Private
const sellStock = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { stockId, quantity } = req.body;
    const userId = req.user._id;

    // Fetch stock details
    const stock = await Stock.findById(stockId);
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found' });
    }

    // Check portfolio
    const portfolio = await Portfolio.findOne({ user: userId, stock: stockId });
    if (!portfolio) {
      return res.status(400).json({ message: 'You do not own shares of this stock' });
    }

    if (portfolio.quantity < quantity) {
      return res.status(400).json({
        message: `Insufficient shares. You own ${portfolio.quantity} shares, trying to sell ${quantity}`
      });
    }

    const totalAmount = stock.price * quantity;

    // Credit balance
    const user = await User.findById(userId);
    user.balance += totalAmount;
    await user.save();

    // Update or remove portfolio
    if (portfolio.quantity === quantity) {
      await Portfolio.findByIdAndDelete(portfolio._id);
    } else {
      portfolio.quantity -= quantity;
      await portfolio.save();
    }

    // Record transaction
    const transaction = await Transaction.create({
      user: userId,
      stock: stockId,
      type: 'sell',
      quantity,
      price: stock.price,
      totalAmount
    });

    await transaction.populate('stock', 'name symbol');

    res.json({
      success: true,
      message: `Successfully sold ${quantity} shares of ${stock.name}`,
      transaction: {
        id: transaction._id,
        stock: { name: stock.name, symbol: stock.symbol },
        type: transaction.type,
        quantity: transaction.quantity,
        price: transaction.price,
        totalAmount: transaction.totalAmount,
        createdAt: transaction.createdAt
      },
      updatedBalance: user.balance
    });

  } catch (error) {
    console.error('Sell stock error:', error.message);
    res.status(500).json({ message: 'Server error during stock sale' });
  }
};

module.exports = {
  buyStock,
  sellStock
};