const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Stock name is required'],
    trim: true
  },
  symbol: {
    type: String,
    required: [true, 'Stock symbol is required'],
    unique: true,
    uppercase: true,
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Stock price is required'],
    min: [0.01, 'Price must be greater than 0']
  },
  change: {
    type: Number,
    default: 0 // Percentage change (e.g., +2.5 or -1.3)
  },
  sector: {
    type: String,
    required: [true, 'Sector is required'],
    trim: true
  },
  exchange: {
    type: String,
    enum: ['NSE', 'BSE'],
    default: 'NSE'
  },
  marketCap: {
    type: String,
    required: [true, 'Market cap is required'],
    trim: true // e.g., "₹19.5L Cr", "₹3.2L Cr"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create text index for searching by name and symbol
stockSchema.index({ 
  name: 'text', 
  symbol: 'text' 
});

// Index for filtering by sector
stockSchema.index({ sector: 1 });

const Stock = mongoose.model('Stock', stockSchema);

module.exports = Stock;