const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const connectDB = require('./config/db');
const errorMiddleware = require('./middleware/errorMiddleware');

// Route imports
const authRoutes = require('./routes/authRoutes');
const stockRoutes = require('./routes/stockRoutes');
const tradeRoutes = require('./routes/tradeRoutes');
const portfolioRoutes = require('./routes/portfolioRoutes');
const watchlistRoutes = require('./routes/watchlistRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Stock Trading API is running!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/stocks', stockRoutes);
app.use('/api/trade', tradeRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/admin', adminRoutes);

// Catch-all route for undefined API endpoints
app.all('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
    endpoint: req.originalUrl,
    method: req.method
  });
});

// Welcome route for root
app.get('/', (req, res) => {
  res.json({
    message: '🇮🇳 Welcome to Stock Trading Simulation API - India Edition',
    version: '1.0.0',
    features: [
      '🔐 User Authentication (JWT)',
      '📈 Stock Trading (Buy/Sell)',
      '💼 Portfolio Management',
      '👀 Watchlist',
      '📊 Transaction History',
      '⚡ Admin Panel',
      '💰 Virtual ₹10,00,000 Starting Balance'
    ],
    endpoints: {
      auth: '/api/auth',
      stocks: '/api/stocks',
      trade: '/api/trade',
      portfolio: '/api/portfolio',
      watchlist: '/api/watchlist',
      transactions: '/api/transactions',
      admin: '/api/admin'
    },
    documentation: 'See README.md for detailed API documentation'
  });
});

// Global error handler (must be last middleware)
app.use(errorMiddleware);

const PORT = process.env.PORT || 8000;

const server = app.listen(PORT, () => {
  console.log('🚀 Stock Trading API Server Started!');
  console.log('🇮🇳 India Edition - MERN Stack');
  console.log('=' .repeat(40));
  console.log(`📡 Port: ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 Health: http://localhost:${PORT}/health`);
  console.log(`📖 API: http://localhost:${PORT}/api`);
  console.log('=' .repeat(40));
  console.log('💰 Default Balance: ₹10,00,000 (10 Lakhs)');
  console.log('👤 Admin Login: admin@stockapp.com / admin123');
  console.log('💡 Run "npm run seed" to populate stocks');
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`💥 Unhandled Rejection: ${err.message}`);
  server.close(() => {
    process.exit(1);
  });
});

// Handle SIGTERM
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received. Shutting down gracefully');
  server.close(() => {
    console.log('✅ Process terminated');
  });
});

module.exports = app;