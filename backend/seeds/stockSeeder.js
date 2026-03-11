const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const connectDB = require('../config/db');
const Stock = require('../models/Stock');
const User = require('../models/User');

// Indian Stock Data (NSE Listed)
const stockData = [
  {
    name: "Reliance Industries",
    symbol: "RELIANCE",
    price: 2935.50,
    change: 1.2,
    sector: "Conglomerate",
    exchange: "NSE",
    marketCap: "₹19.8L Cr"
  },
  {
    name: "Tata Consultancy Services",
    symbol: "TCS",
    price: 3842.75,
    change: 0.8,
    sector: "IT",
    exchange: "NSE",
    marketCap: "₹13.9L Cr"
  },
  {
    name: "HDFC Bank",
    symbol: "HDFCBANK",
    price: 1632.40,
    change: -0.5,
    sector: "Banking",
    exchange: "NSE",
    marketCap: "₹12.4L Cr"
  },
  {
    name: "Infosys",
    symbol: "INFY",
    price: 1578.90,
    change: 1.5,
    sector: "IT",
    exchange: "NSE",
    marketCap: "₹6.5L Cr"
  },
  {
    name: "Hindustan Unilever",
    symbol: "HINDUNILVR",
    price: 2456.30,
    change: -0.3,
    sector: "FMCG",
    exchange: "NSE",
    marketCap: "₹5.7L Cr"
  },
  {
    name: "ICICI Bank",
    symbol: "ICICIBANK",
    price: 1245.60,
    change: 2.1,
    sector: "Banking",
    exchange: "NSE",
    marketCap: "₹8.7L Cr"
  },
  {
    name: "Bharti Airtel",
    symbol: "BHARTIARTL",
    price: 1580.25,
    change: 1.8,
    sector: "Telecom",
    exchange: "NSE",
    marketCap: "₹9.4L Cr"
  },
  {
    name: "State Bank of India",
    symbol: "SBIN",
    price: 825.40,
    change: 0.6,
    sector: "Banking",
    exchange: "NSE",
    marketCap: "₹7.3L Cr"
  },
  {
    name: "ITC Limited",
    symbol: "ITC",
    price: 465.80,
    change: -0.2,
    sector: "FMCG",
    exchange: "NSE",
    marketCap: "₹5.8L Cr"
  },
  {
    name: "Bajaj Finance",
    symbol: "BAJFINANCE",
    price: 6890.50,
    change: 1.3,
    sector: "Finance",
    exchange: "NSE",
    marketCap: "₹4.2L Cr"
  },
  {
    name: "Larsen & Toubro",
    symbol: "LT",
    price: 3620.75,
    change: 0.9,
    sector: "Infrastructure",
    exchange: "NSE",
    marketCap: "₹4.9L Cr"
  },
  {
    name: "Kotak Mahindra Bank",
    symbol: "KOTAKBANK",
    price: 1785.30,
    change: -0.7,
    sector: "Banking",
    exchange: "NSE",
    marketCap: "₹3.5L Cr"
  },
  {
    name: "HCL Technologies",
    symbol: "HCLTECH",
    price: 1542.60,
    change: 1.1,
    sector: "IT",
    exchange: "NSE",
    marketCap: "₹4.1L Cr"
  },
  {
    name: "Wipro",
    symbol: "WIPRO",
    price: 478.90,
    change: -1.2,
    sector: "IT",
    exchange: "NSE",
    marketCap: "₹2.5L Cr"
  },
  {
    name: "Asian Paints",
    symbol: "ASIANPAINT",
    price: 2845.20,
    change: 0.4,
    sector: "Consumer",
    exchange: "NSE",
    marketCap: "₹2.7L Cr"
  },
  {
    name: "Maruti Suzuki",
    symbol: "MARUTI",
    price: 12450.80,
    change: 1.6,
    sector: "Automobile",
    exchange: "NSE",
    marketCap: "₹3.8L Cr"
  },
  {
    name: "Sun Pharma",
    symbol: "SUNPHARMA",
    price: 1720.40,
    change: 2.3,
    sector: "Pharma",
    exchange: "NSE",
    marketCap: "₹4.1L Cr"
  },
  {
    name: "Titan Company",
    symbol: "TITAN",
    price: 3580.60,
    change: -0.8,
    sector: "Consumer",
    exchange: "NSE",
    marketCap: "₹3.1L Cr"
  },
  {
    name: "Adani Enterprises",
    symbol: "ADANIENT",
    price: 3120.45,
    change: 3.2,
    sector: "Conglomerate",
    exchange: "NSE",
    marketCap: "₹3.5L Cr"
  },
  {
    name: "Tata Motors",
    symbol: "TATAMOTORS",
    price: 985.30,
    change: 1.9,
    sector: "Automobile",
    exchange: "NSE",
    marketCap: "₹3.6L Cr"
  }
];

// Admin user data
const adminUser = {
  name: "Admin",
  email: "admin@stockapp.com",
  password: "admin123",
  role: "admin",
  balance: 0 // Admin doesn't need trading balance
};

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    console.log('🔗 Connected to MongoDB');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Stock.deleteMany({});
    console.log('✅ Cleared existing stocks');

    // Check if admin user already exists
    const existingAdmin = await User.findOne({ email: adminUser.email });
    if (!existingAdmin) {
      await User.deleteMany({ role: 'admin' });
      console.log('✅ Cleared existing admin users');
    }

    // Insert stocks
    console.log('📈 Inserting Indian stocks...');
    const insertedStocks = await Stock.insertMany(stockData);
    console.log(`✅ Successfully inserted ${insertedStocks.length} stocks`);

    // Create admin user if doesn't exist
    if (!existingAdmin) {
      console.log('👤 Creating admin user...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(adminUser.password, salt);
      
      const admin = new User({
        ...adminUser,
        password: hashedPassword
      });
      
      await admin.save();
      console.log('✅ Admin user created successfully');
    } else {
      console.log('ℹ️  Admin user already exists, skipping creation');
    }

    // Display summary
    console.log('\n🎉 Database seeding completed successfully!');
    console.log('📊 Summary:');
    console.log(`   • Stocks: ${insertedStocks.length} Indian companies`);
    console.log(`   • Admin user: admin@stockapp.com`);
    console.log(`   • Admin password: admin123`);
    console.log('\n🚀 You can now start the server and begin trading!');
    console.log('💰 New users will receive ₹10,00,000 (10 Lakhs) virtual cash');

    // Display stock sectors
    const sectorCounts = stockData.reduce((acc, stock) => {
      acc[stock.sector] = (acc[stock.sector] || 0) + 1;
      return acc;
    }, {});
    
    console.log('\n📈 Stocks by sector:');
    Object.entries(sectorCounts).forEach(([sector, count]) => {
      console.log(`   • ${sector}: ${count} companies`);
    });

    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`💀 Unhandled Rejection: ${err.message}`);
  process.exit(1);
});

// Run the seeder
if (require.main === module) {
  console.log('🌱 Starting database seeding process...');
  console.log('🇮🇳 Stock Trading Simulation - India Edition');
  console.log('=' .repeat(50));
  seedDatabase();
}

module.exports = { stockData, adminUser, seedDatabase };