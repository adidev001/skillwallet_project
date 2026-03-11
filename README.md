# Stock Trading Simulation App — MERN Stack (India Edition)

A full-stack stock trading simulation platform where users can register, receive ₹10,00,000 (10 Lakhs) virtual cash, browse Indian stock market (NSE), buy/sell stocks, manage portfolios, maintain watchlists, and view transaction history.

## 🌟 Features

- **User Authentication** - Secure JWT-based authentication
- **Virtual Trading** - Practice trading with ₹10,00,000 virtual balance
- **Indian Stocks** - 20 pre-loaded NSE stocks from major sectors
- **Portfolio Management** - Track your holdings and performance
- **Watchlist** - Add and manage stocks you want to monitor
- **Transaction History** - Complete record of all buy/sell transactions
- **Admin Panel** - Manage stocks and view platform statistics
- **Real-time Updates** - Live balance and portfolio calculations
- **Indian Currency** - Complete Indian Rupee formatting with Lakh/Crore support
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

## 🛠 Tech Stack

### Backend
- **Node.js** (v16+)
- **Express.js** - HTTP server framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation
- **Morgan** - HTTP logging

### Frontend
- **React.js** - UI library
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS
- **Axios** - HTTP client
- **Chart.js & react-chartjs-2** - Data visualization
- **React Toastify** - Toast notifications
- **React Icons** - Icon library

### Database
- **MongoDB** - NoSQL database (local or Atlas)

## 📋 Project Structure

```
stock-trading-app/
├── backend/
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js        # Authentication
│   │   ├── stockController.js       # Stock management
│   │   ├── tradeController.js       # Buy/Sell operations
│   │   ├── portfolioController.js   # Portfolio management
│   │   ├── watchlistController.js   # Watchlist management
│   │   ├── transactionController.js # Transaction history
│   │   └── adminController.js       # Admin functions
│   ├── middleware/
│   │   ├── authMiddleware.js        # JWT verification
│   │   ├── adminMiddleware.js       # Admin authorization
│   │   └── errorMiddleware.js       # Global error handler
│   ├── models/
│   │   ├── User.js
│   │   ├── Stock.js
│   │   ├── Portfolio.js
│   │   ├── Transaction.js
│   │   └── Watchlist.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── stockRoutes.js
│   │   ├── tradeRoutes.js
│   │   ├── portfolioRoutes.js
│   │   ├── watchlistRoutes.js
│   │   ├── transactionRoutes.js
│   │   └── adminRoutes.js
│   ├── seeds/
│   │   └── stockSeeder.js           # Database seeder with 20 Indian stocks
│   ├── .env                         # Environment variables
│   ├── server.js                    # Entry point
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js             # Axios configuration and API methods
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── AdminRoute.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── [Other components to be created]
│   │   ├── pages/
│   │   │   ├── [Login, Register, Dashboard, Market, Portfolio pages]
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Authentication context
│   │   ├── utils/
│   │   │   └── formatCurrency.js    # Currency formatting utilities
│   │   ├── App.jsx                  # Main app component
│   │   ├── index.jsx                # React DOM render
│   │   └── index.css                # Tailwind CSS styles
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/stock_trading_app
   JWT_SECRET=your_super_secret_key_here_change_in_production
   JWT_EXPIRE=7d
   DEFAULT_BALANCE=1000000
   NODE_ENV=development
   ```

4. **Start MongoDB:**
   ```bash
   # On Windows
   mongod
   
   # On macOS with Homebrew
   brew services start mongodb-community
   ```

5. **Seed the database with stocks:**
   ```bash
   npm run seed
   ```
   This creates 20 Indian stocks and an admin user:
   - **Admin Email:** admin@stockapp.com
   - **Admin Password:** admin123

6. **Start the development server:**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env.local` file (optional):**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```
   App will open on `http://localhost:3000`

## 💰 Initial Virtual Balance

New users receive **₹10,00,000** (10 Lakhs) in virtual balance for trading practice.

## 📊 20 Pre-loaded Indian Stocks

The database seeder automatically creates these NSE stocks across various sectors:

1. **Reliance Industries** (RELIANCE) - Conglomerate
2. **Tata Consultancy Services** (TCS) - IT
3. **HDFC Bank** (HDFCBANK) - Banking
4. **Infosys** (INFY) - IT
5. **Hindustan Unilever** (HINDUNILVR) - FMCG
6. **ICICI Bank** (ICICIBANK) - Banking
7. **Bharti Airtel** (BHARTIARTL) - Telecom
8. **State Bank of India** (SBIN) - Banking
9. **ITC Limited** (ITC) - FMCG
10. **Bajaj Finance** (BAJFINANCE) - Finance
11. **Larsen & Toubro** (LT) - Infrastructure
12. **Kotak Mahindra Bank** (KOTAKBANK) - Banking
13. **HCL Technologies** (HCLTECH) - IT
14. **Wipro** (WIPRO) - IT
15. **Asian Paints** (ASIANPAINT) - Consumer
16. **Maruti Suzuki** (MARUTI) - Automobile
17. **Sun Pharma** (SUNPHARMA) - Pharma
18. **Titan Company** (TITAN) - Consumer
19. **Adani Enterprises** (ADANIENT) - Conglomerate
20. **Tata Motors** (TATAMOTORS) - Automobile

## 🔗 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Create new user account
- `POST /login` - Login with credentials
- `GET /me` - Get current user profile

### Stocks (`/api/stocks`)
- `GET /` - Get all stocks with filters
- `GET /:id` - Get stock details

### Trading (`/api/trade`)
- `POST /buy` - Buy stocks
- `POST /sell` - Sell stocks

### Portfolio (`/api/portfolio`)
- `GET /` - Get user's portfolio

### Watchlist (`/api/watchlist`)
- `GET /` - Get watchlist
- `POST /:stockId` - Add to watchlist
- `DELETE /:stockId` - Remove from watchlist

### Transactions (`/api/transactions`)
- `GET /` - Get transaction history
- `GET /stats` - Get transaction statistics

### Admin (`/api/admin`)
- `GET /stats` - Dashboard statistics
- `GET /users` - Get all users
- `POST /stocks` - Create stock
- `PUT /stocks/:id` - Update stock
- `DELETE /stocks/:id` - Delete stock

## 💡 Usage Examples

### Registering a New User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "secure123"
  }'
```

### Buying Stocks

```bash
curl -X POST http://localhost:5000/api/trade/buy \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "stockId": "STOCK_ID_HERE",
    "quantity": 10
  }'
```

### Getting Portfolio

```bash
curl -X GET http://localhost:5000/api/portfolio \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🎨 Currency Formatting

All amounts are formatted according to the Indian numbering system:

```javascript
formatRupee(1000000)   → "₹10,00,000.00"
formatRupee(50000)     → "₹50,000.00"
formatRupee(2935.50)   → "₹2,935.50"
```

## 🔐 User Roles

### Regular User
- Register and login
- View stocks and filter by sector
- Buy and sell stocks
- Manage portfolio
- Create and manage watchlists
- View transaction history

### Admin User
- All user features
- Create, update, and delete stocks
- View all users and their portfolios
- Access admin dashboard with statistics
- Monitor platform activity

## 📈 Database Models

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['user', 'admin']),
  balance: Number (default: ₹10,00,000),
  createdAt: Date
}
```

### Stock Schema
```javascript
{
  name: String,
  symbol: String (unique, uppercase),
  price: Number,
  change: Number,
  sector: String,
  exchange: String (default: 'NSE'),
  marketCap: String
}
```

### Portfolio Schema
```javascript
{
  user: ObjectId (ref: User),
  stock: ObjectId (ref: Stock),
  quantity: Number,
  avgBuyPrice: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## ⚠️ Important Business Rules

1. New users receive ₹10,00,000 virtual balance
2. Users must have sufficient balance to buy stocks
3. Users must own sufficient shares to sell
4. Average buy price is calculated for portfolio holdings
5. Selling all shares removes the portfolio entry
6. Transactions cannot be deleted (immutable history)
7. Stock prices are static (set by admin, not real-time)
8. Admin users cannot trade (balance = 0)

## 🛡️ Security Features

- Password hashing with bcryptjs (10 salt rounds)
- JWT token authentication
- Role-based access control
- Input validation with express-validator
- Error middleware for consistent error responses
- Protected routes for authenticated endpoints
- Admin-only routes protected

## 📱 Responsive Design

The app is fully responsive:
- **Desktop** - Full navigation bar and detailed layouts
- **Tablet** - Optimized card layouts and touch-friendly buttons
- **Mobile** - Hamburger menu, stacked layouts, responsive tables

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running (`mongod` on Windows, `brew services start mongodb-community` on macOS)
- Check MONGODB_URI in `.env`

### Port Already in Use
- Backend default: 5000
- Frontend default: 3000
- Change PORT in `.env`

### JWT Errors
- Ensure JWT_SECRET is set in `.env`
- Clear browser localStorage if tokens are cached

### CORS Errors
- Check that frontend URL matches CORS origin in server.js

## 🚀 Deployment

### Backend (Heroku)
```bash
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set JWT_SECRET=your_production_secret

# Deploy
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
# Build
npm run build

# Deploy build folder to Vercel/Netlify
```

## 📝 License

This project is licensed under the MIT License.

## 👨‍💼 Support

For issues or questions:
1. Check the API documentation above
2. Review error messages in console
3. Ensure all dependencies are installed
4. Verify environment variables are set

## 🎉 Happy Trading!

Practice your stock trading skills with StockSim India. Remember, this is a simulation for educational purposes!

---

**Made with ❤️ for Indian traders** | 🇮🇳 Stock Trading Simulation | MERN Stack