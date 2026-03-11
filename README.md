# Stock Trading Simulation App — MERN Stack (India Edition)

A full-stack stock trading simulation platform where users can register with ₹10,00,000 (10 Lakhs) virtual balance, browse Indian stocks (NSE), buy/sell, manage portfolios, watchlists, and view transaction history.

## 🌟 Features

- **User Authentication** - JWT-based authentication
- **Virtual Trading** - Practice with ₹10,00,000 balance
- **20 Indian Stocks** - Pre-loaded NSE stocks across sectors
- **Portfolio Management** - Track holdings and performance
- **Watchlist** - Monitor stocks
- **Transaction History** - Complete buy/sell records
- **Admin Panel** - Manage stocks and view statistics
- **Indian Rupee Formatting** - Lakh/Crore support
- **Responsive Design** - Desktop, tablet, mobile

## 🛠 Tech Stack

- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT
- **Frontend**: React 18, Vite, Tailwind CSS, Axios, React Router v6
- **Database**: MongoDB

## 📁 Project Structure

```
stock-trading-app/
├── server/                          # Backend (Port 8000)
│   ├── config/db.js
│   ├── controllers/                 # Auth, stocks, trade, portfolio, etc.
│   ├── models/                      # User, Stock, Portfolio, Transaction
│   ├── routes/                      # API routes
│   ├── middleware/
│   ├── seeds/stockSeeder.js
│   ├── index.js                     # Entry point
│   ├── .env
│   └── package.json
│
├── client/                          # Frontend (Port 5173)
│   ├── src/
│   │   ├── api/axios.js
│   │   ├── pages/                   # Login, Register, Dashboard, Market, etc.
│   │   ├── components/              # Navbar, TradeModal, etc.
│   │   ├── context/AuthContext.jsx
│   │   └── App.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB running locally

### 1. Backend Setup

```bash
cd server
npm install

# Create .env file
cat > .env << EOF
PORT=8000
MONGO_URI=mongodb://localhost:27017/stock_trading_app
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
DEFAULT_BALANCE=1000000
NODE_ENV=development
EOF

# Seed database
npm run seed

# Start server
nodemon index.js
```

Server runs on: **http://localhost:8000**

Default admin:
- Email: `admin@stockapp.com`
- Password: `admin123`

### 2. Frontend Setup

```bash
cd client
npm install
npm run dev
```

App runs on: **http://localhost:5173**

## 💰 Key Info

- **Default Balance**: ₹10,00,000 per user
- **Pre-loaded Stocks**: 20 Indian NSE stocks (Reliance, TCS, HDFC Bank, Infosys, etc.)
- **Trading**: Buy/Sell with real-time portfolio updates
- **Currency Format**: ₹10,00,000.00 (Indian numbering system)

## 🔗 Main API Routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Register new user |
| `/api/auth/login` | POST | User login |
| `/api/stocks` | GET | Get all stocks |
| `/api/trade/buy` | POST | Buy stocks |
| `/api/trade/sell` | POST | Sell stocks |
| `/api/portfolio` | GET | Get user portfolio |
| `/api/watchlist` | GET/POST/DELETE | Manage watchlist |
| `/api/transactions` | GET | Transaction history |
| `/api/admin/stats` | GET | Admin dashboard |

## 🔐 Default Test Credentials

```
Email: admin@stockapp.com
Password: admin123
```

## 📝 Notes

- All stock prices are static (set by admin)
- Transactions are immutable (cannot be deleted)
- Admin users cannot trade
- Ensure MongoDB is running before starting
- Check `.env` files match your local setup

## 🎉 Ready to Trade!

Stock Trading Simulation for educational purposes. 🇮🇳 MERN Stack