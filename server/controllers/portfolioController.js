const Portfolio = require('../models/Portfolio');
const User = require('../models/User');

// @desc    Get user's portfolio
// @route   GET /api/portfolio
// @access  Private
const getPortfolio = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get user's current balance
    const user = await User.findById(userId).select('balance');
    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    // Get portfolio holdings with stock data
    const holdings = await Portfolio.find({ user: userId })
      .populate('stock', 'name symbol price change sector exchange')
      .sort({ createdAt: -1 });

    // Calculate portfolio metrics
    let totalValue = 0;
    let totalInvested = 0;
    let totalProfitLoss = 0;

    const enrichedHoldings = holdings.map(holding => {
      const currentValue = holding.quantity * holding.stock.price;
      const invested = holding.quantity * holding.avgBuyPrice;
      const profitLoss = currentValue - invested;
      const profitLossPercent = ((holding.stock.price - holding.avgBuyPrice) / holding.avgBuyPrice) * 100;

      totalValue += currentValue;
      totalInvested += invested;
      totalProfitLoss += profitLoss;

      return {
        _id: holding._id,
        stock: {
          _id: holding.stock._id,
          name: holding.stock.name,
          symbol: holding.stock.symbol,
          price: holding.stock.price,
          change: holding.stock.change,
          sector: holding.stock.sector,
          exchange: holding.stock.exchange
        },
        quantity: holding.quantity,
        avgBuyPrice: holding.avgBuyPrice,
        currentValue,
        invested,
        profitLoss,
        profitLossPercent,
        createdAt: holding.createdAt,
        updatedAt: holding.updatedAt
      };
    });

    const totalPortfolioValue = totalValue + user.balance;
    const totalProfitLossPercent = totalInvested > 0 ? (totalProfitLoss / totalInvested) * 100 : 0;

    res.json({
      success: true,
      portfolio: {
        holdings: enrichedHoldings,
        summary: {
          totalValue,
          totalInvested,
          totalProfitLoss,
          totalProfitLossPercent,
          cashBalance: user.balance,
          totalPortfolioValue
        }
      }
    });

  } catch (error) {
    console.error('Get portfolio error:', error.message);
    res.status(500).json({
      message: 'Server error while fetching portfolio'
    });
  }
};

// @desc    Get portfolio holdings by stock (for charts/analytics)
// @route   GET /api/portfolio/holdings
// @access  Private
const getPortfolioHoldings = async (req, res) => {
  try {
    const userId = req.user._id;

    const holdings = await Portfolio.find({ user: userId })
      .populate('stock', 'name symbol price sector')
      .select('quantity avgBuyPrice');

    const holdingsData = holdings.map(holding => {
      const currentValue = holding.quantity * holding.stock.price;
      return {
        stockName: holding.stock.name,
        symbol: holding.stock.symbol,
        sector: holding.stock.sector,
        quantity: holding.quantity,
        currentValue,
        percentage: 0 // Will be calculated on frontend
      };
    });

    // Calculate percentages
    const totalValue = holdingsData.reduce((sum, holding) => sum + holding.currentValue, 0);
    holdingsData.forEach(holding => {
      holding.percentage = totalValue > 0 ? (holding.currentValue / totalValue) * 100 : 0;
    });

    res.json({
      success: true,
      holdings: holdingsData,
      totalValue
    });

  } catch (error) {
    console.error('Get holdings error:', error.message);
    res.status(500).json({
      message: 'Server error while fetching holdings'
    });
  }
};

module.exports = {
  getPortfolio,
  getPortfolioHoldings
};