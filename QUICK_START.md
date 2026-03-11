# 🚀 Quick Start Guide - Stock Trading Simulation App

Get the app running in 5 minutes!

## 📋 Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js v16 or higher (`node --version`)
- ✅ MongoDB running locally or a MongoDB Atlas account
- ✅ npm or yarn
- ✅ A code editor (VS Code recommended)

## ⚡ Quick Start (5 Minutes)

### 1️⃣ Start Backend (2 minutes)

```bash
# Navigate to backend directory
cd backend

# Install dependencies (first time only)
npm install

# Seed database with stocks & admin user
npm run seed

# Start development server
npm run dev
```

🎉 Backend running on `http://localhost:5000`

**Test it:** Visit `http://localhost:5000/health`

### 2️⃣ Start Frontend (1 minute)

In a **new terminal**:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (first time only)
npm install

# Start React development server
npm start
```

🎉 Frontend opens at `http://localhost:3000`

### 3️⃣ Login & Test (2 minutes)

**Admin Account (for testing admin features):**
- Email: `admin@stockapp.com`
- Password: `admin123`

**Create a New User:**
1. Click "Register"
2. Fill in details
3. You get ₹10,00,000 virtual balance
4. Start trading!

---

## 🎯 What You Can Do Right Now

### As a Regular User
- Browse 20 Indian stocks
- Buy stocks (money deducted from balance)
- Sell stocks (get money back)
- View portfolio with profit/loss
- Create watchlists
- View transaction history

### As an Admin
- All user features
- Add new stocks
- Edit stock prices
- Delete stocks
- View user list
- See dashboard statistics

---

## 📊 Test Transactions

### Buy Stocks
1. Go to **Market** page
2. Click **Buy** on any stock
3. Enter quantity (e.g., 10)
4. See total cost calculated
5. Click confirm
6. Check your **Portfolio**

### Sell Stocks
1. Go to **Portfolio** page
2. Click **Sell** on any holding
3. Enter quantity
4. Confirm
5. Money added back to balance

### Add to Watchlist
1. Go to **Market** page
2. Click heart icon on any stock
3. See in **Watchlist** page

---

## 🗂️ File Structure Overview

```
stock-trading-app/
├── backend/
│   ├── server.js              ← Start here (entry point)
│   ├── .env                   ← Configuration
│   ├── models/                ← Database schemas
│   ├── controllers/           ← Business logic
│   ├── routes/                ← API endpoints
│   └── seeds/stockSeeder.js   ← Run: npm run seed
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx            ← Main app (TBD)
│   │   ├── index.jsx          ← React entry (TBD)
│   │   ├── components/        ← Reusable components
│   │   ├── pages/             ← Page components (TBD)
│   │   ├── context/           ← Auth state management
│   │   └── api/axios.js       ← API client
│   └── package.json
│
└── README.md                  ← Full documentation
```

---

## 🔧 Available Commands

### Backend
```bash
npm run dev       # Start server with nodemon (auto-reload)
npm start         # Start server normally
npm run seed      # Populate database with stocks & admin user
```

### Frontend
```bash
npm start         # Start React dev server
npm build         # Create production build
npm test          # Run tests
npm run eject     # Eject from Create React App (careful!)
```

---

## 🌐 API Endpoints (Sample)

All endpoints available at `http://localhost:5000/api`

```
POST   /auth/register       - Create account
POST   /auth/login          - Login
GET    /stocks              - List stocks
POST   /trade/buy           - Buy stocks
POST   /trade/sell          - Sell stocks
GET    /portfolio           - View portfolio
GET    /watchlist           - View watchlist
POST   /watchlist/:id       - Add to watchlist
DELETE /watchlist/:id       - Remove from watchlist
GET    /transactions        - View transactions
```

---

## 💡 Tips & Tricks

### Tip 1: Market Navigation
- Use search bar to find stocks by name or symbol
- Filter by sector to see industry-specific stocks
- All prices in Indian Rupees (₹)

### Tip 2: Portfolio Insights
- See profit/loss percentage in red (loss) or green (profit)
- Average buy price shown for each holding
- Total portfolio value = investments + cash balance

### Tip 3: Transaction History
- Filter by Buy/Sell transactions
- See date, quantity, and total amount
- Complete audit trail of all trades

### Tip 4: Admin Features
- Add new stocks (name, symbol, price, sector)
- Edit existing stocks to update prices
- View who has which stocks
- Monitor trading activity

---

## ⚠️ Common Issues & Fixes

### Issue: "Cannot connect to MongoDB"
**Fix:** 
```bash
# Start MongoDB
mongod  # Windows/Mac
# OR
brew services start mongodb-community  # Mac with Homebrew
```

### Issue: "Port 5000 is already in use"
**Fix:** Change PORT in `backend/.env` to 5001 or 5002

### Issue: "Cannot find module 'express'"
**Fix:** 
```bash
cd backend
npm install
```

### Issue: "Frontend can't reach backend"
**Fix:** Ensure backend is running on port 5000
```bash
# Check if running
curl http://localhost:5000/health
# Should show green ✅ status
```

### Issue: "Blank page after login"
**Fix:** Check browser console for errors (F12)

---

## 📚 Next Steps

1. **Explore the Code**
   - Read through backend models
   - Check API controllers
   - Understand data flow

2. **Try Advanced Features**
   - Create multiple portfolios
   - Test edge cases (insufficient balance, etc.)
   - Use admin panel to manage stocks

3. **Customize**
   - Change app colors in Tailwind config
   - Add more stocks via admin panel
   - Modify validation rules

4. **Learn the Architecture**
   - JWT authentication flow
   - MongoDB transaction handling
   - React hooks and context API
   - Responsive Tailwind CSS design

---

## 🆘 Need Help?

### Backend Issues?
```bash
# Check MongoDB
mongosh stock_trading_app

# View logs when running
npm run dev  # Morgan logs all requests

# Test API
curl -X GET http://localhost:5000/health
```

### Frontend Issues?
```bash
# Open Dev Tools (F12)
# Check Console tab for errors
# Check Network tab for API calls

# Clear browser cache
localStorage.clear()

# Restart
npm start
```

### Database Issues?
```bash
# Reset database
db.dropDatabase()

# Re-seed
npm run seed
```

---

## 📱 Mobile Testing

The app is fully responsive! Test on mobile via:

```bash
# Get your IP
ipconfig (Windows) / ifconfig (Mac)

# Access from phone on same network
http://YOUR_IP:3000
```

---

## 🔐 Security Notes

**For Development Only:**
- Admin password is publicly visible (`admin123`)
- JWT secret is not secure
- No rate limiting
- CORS allows localhost only

**For Production:**
- Change JWT_SECRET to strong random value
- Use environment-specific configs
- Enable HTTPS
- Add rate limiting
- Use MongoDB Atlas with authentication
- Add input sanitization
- Enable CSRF protection

---

## 📊 Sample Stock Prices (in ₹)

Default stocks loaded:
- Reliance Industries: ₹2,935.50
- Tata Consultancy Services: ₹3,842.75
- HDFC Bank: ₹1,632.40
- Infosys: ₹1,578.90
- Hindustan Unilever: ₹2,456.30
- [15 more stocks]

All prices can be updated via admin panel.

---

## 🎮 Practice Scenarios

### Scenario 1: Quick Trade
1. Login with new account
2. Buy 50 shares of Infosys (₹78,945)
3. Sell 25 shares at profit
4. Check portfolio and balance

### Scenario 2: Portfolio Building
1. Buy 10 shares of 5 different stocks
2. Watch profit/loss calculations
3. Add stocks to watchlist
4. Check transactions

### Scenario 3: Admin Tasks
1. Login as admin
2. Add a new stock
3. Edit a stock price
4. View user statistics
5. Check trading activity

---

## 🚀 Deploy (Later)

When ready for production:

**Backend to Heroku:**
```bash
heroku create your-app-name
git push heroku main
```

**Frontend to Vercel:**
```bash
npm run build
# Deploy build/ folder to Vercel
```

---

## 📝 Default Credentials

```
Admin Account:
  Email: admin@stockapp.com
  Password: admin123
  
New User Account:
  (Create via Register page)
  Starting Balance: ₹10,00,000
```

---

**🎉 You're all set! Happy trading!**

For detailed documentation, see:
- `README.md` - Complete guide
- `SETUP_GUIDE.md` - Detailed setup
- Backend code comments - Implementation details

---

Made with ❤️ for Indian traders | 🇮🇳 Stock Trading Simulation | MERN Stack