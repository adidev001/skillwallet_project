const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true // One watchlist per user
  },
  stocks: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Stock'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
watchlistSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Instance method to add a stock to watchlist
watchlistSchema.methods.addStock = function(stockId) {
  if (!this.stocks.includes(stockId)) {
    this.stocks.push(stockId);
  }
  return this.save();
};

// Instance method to remove a stock from watchlist
watchlistSchema.methods.removeStock = function(stockId) {
  this.stocks = this.stocks.filter(id => !id.equals(stockId));
  return this.save();
};

const Watchlist = mongoose.model('Watchlist', watchlistSchema);

module.exports = Watchlist;