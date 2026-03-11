# 🚀 Developer Quick Reference - Stock Trading App

**Quick Navigation for Developers**

---

## 📍 File Quick Links

### Start Here
- 📄 **SESSION_SUMMARY.md** - Everything accomplished in this session
- 📄 **PROJECT_STATUS.md** - Current completion status & next steps
- 📄 **API_DOCUMENTATION.md** - All 35+ API endpoints
- 📄 **README.md** - Project overview
- 📄 **QUICK_START.md** - 5-minute setup guide

### Backend Entry Points
- 🔧 **backend/server.js** - Express app & middleware setup
- 🌱 **backend/seeds/stockSeeder.js** - Database population script
- ⚙️ **backend/.env** - Configuration template

### Frontend Entry Points
- ⚛️ **frontend/src/App.jsx** - React routing configuration
- ⚛️ **frontend/src/index.jsx** - React DOM render
- 🎨 **frontend/src/index.css** - Global styles

### Most Used Files
- 🔐 **frontend/src/context/AuthContext.jsx** - Authentication state
- 🔗 **frontend/src/api/axios.js** - API client with interceptors
- 💱 **frontend/src/utils/formatCurrency.js** - Money formatting
- 🗺️ **frontend/src/components/Navbar.jsx** - Navigation
- 📱 **frontend/src/components/TradeModal.jsx** - Buy/Sell modal

---

## 🎯 Common Tasks

### Add a New Page
```bash
# 1. Create the page file
touch frontend/src/pages/NewPage.jsx

# 2. Use this template:
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

function NewPage() {
  const { userBalance } = useAuth();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch data
  }, []);

  if (isLoading) return <Loader.FullScreenLoader />;

  return <div className="p-8">Your content</div>;
}

export default NewPage;

# 3. Add route in App.jsx:
<Route path="/new" element={<ProtectedRoute><Navbar /><NewPage /></ProtectedRoute>} />
```

### Call an API Endpoint
```javascript
// Import
import { useAuth } from '../context/AuthContext';

// Inside component
const { userBalance, updateBalance } = useAuth();
const token = localStorage.getItem('token');

// Fetch data
useEffect(() => {
  fetch('http://localhost:5000/api/endpoint', {
    headers: { Authorization: `Bearer ${token}` }
  })
    .then(r => r.json())
    .then(data => setData(data.data));
}, []);

// Or use axios API methods (see frontend/src/api/axios.js)
import { apiClient } from '../api/axios';
apiClient.portfolioAPI.getPortfolio();
```

### Format Money Display
```javascript
import { formatRupee, formatRupeeCompact, calculateProfitLoss } from '../utils/formatCurrency';

// Exact format: ₹1,23,45,678.50
<span>{formatRupee(1234567.89)}</span>

// Short format: ₹1.2Cr
<span>{formatRupeeCompact(123456789)}</span>

// Profit/Loss
const pl = calculateProfitLoss(5000, 50000); // gain, invested
// pl = { amount: 5000, percentage: 10, percentageStr: "10.00%", isProfit: true }
<span>{pl.isProfit ? '+' : ''}{formatRupee(pl.amount)}</span>
```

### Handle Loading States
```javascript
import Loader from '../components/Loader';

// Full screen
<Loader.FullScreenLoader />

// Inline spinner
<Loader.ButtonLoader /> inside button

// Skeleton for data loading
<Loader.CardSkeleton />
<Loader.TableSkeleton rows={5} />
```

### Show Error/Success Messages
```javascript
import { toast } from 'react-toastify';

// Success
toast.success('Stock purchased successfully!');

// Error
toast.error('Insufficient balance');

// Info
toast.info('Processing your request...');
```

### Check Authentication
```javascript
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { isAuthenticated, isAdmin, userName, userEmail, userBalance } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (!isAdmin) return <Navigate to="/dashboard" />;

  return <div>Admin content</div>;
}
```

---

## 📊 API Quick Reference

### Authentication
```bash
# Register
POST /api/auth/register
{ "name": "John", "email": "john@example.com", "password": "pass123" }

# Login
POST /api/auth/login
{ "email": "john@example.com", "password": "pass123" }

# Get Profile
GET /api/auth/me
```

### Stocks
```bash
# List all
GET /api/stocks?page=1&limit=50

# Search
GET /api/stocks?search=reliance

# Filter by sector
GET /api/stocks?sector=Banking

# Get sectors
GET /api/stocks/sectors

# Single stock
GET /api/stocks/:id
```

### Trading
```bash
# Buy stock
POST /api/trade/buy
{ "stockId": "...", "quantity": 10 }

# Sell stock
POST /api/trade/sell
{ "stockId": "...", "quantity": 5 }
```

### Portfolio
```bash
# Get portfolio
GET /api/portfolio

# Get holdings for chart
GET /api/portfolio/holdings
```

### Watchlist
```bash
# Get watchlist
GET /api/watchlist

# Add to watchlist
POST /api/watchlist/:stockId

# Remove from watchlist
DELETE /api/watchlist/:stockId
```

### Transactions
```bash
# Get transaction history
GET /api/transactions?type=buy&page=1&limit=10

# Get stats
GET /api/transactions/stats
```

---

## 🎨 Tailwind CSS Cheat Sheet

```jsx
// Spacing (p=padding, m=margin, gap)
<div className="p-4 md:p-8">        {/* padding */}
<div className="mb-6">              {/* margin bottom */}
<div className="gap-4">             {/* flex gap */}

// Text
<h1 className="text-3xl font-bold"> {/* 48px bold */}
<p className="text-gray-600">       {/* small gray text */}
<span className="text-green-600">  {/* green text */}

// Background
<div className="bg-white">         {/* white background */}
<div className="bg-gray-50">       {/* very light gray */}
<div className="bg-blue-600">      {/* primary blue */}

// Borders & Shadows
<div className="border border-gray-300">
<div className="rounded-lg">
<div className="shadow-lg">
<div className="border-l-4 border-blue-500">

// Responsive
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

// Buttons (use class .btn from custom CSS)
<button className="btn btn-primary">     {/* blue */}
<button className="btn btn-secondary">   {/* gray */}
<button className="btn btn-success">     {/* green */}
<button className="btn btn-danger">      {/* red */}
```

---

## 🔐 Authentication Flow

```
User visits app
    ↓
App loads, checks localStorage for token
    ↓
If token exists → validates via GET /api/auth/me
    ↓
If valid → showsdashboard, if invalid → redirects to /login
    ↓
User registers/logs in
    ↓
Token stored in localStorage
    ↓
Token attached to all API requests via axios interceptor
    ↓
On 401 response → automatic logout, redirect to /login
```

---

## 💱 Trading Transaction Flow

```
User clicks Buy on stock
    ↓
TradeModal opens showing current price
    ↓
User enters quantity
    ↓
Modal shows total cost & verifies balance
    ↓
User clicks Confirm Purchase
    ↓
POST /api/trade/buy with stockId & quantity
    ↓
Backend:
  • Starts MongoDB session
  • Deducts from user.balance
  • Updates/creates portfolio holding
  • Calculates average price
  • Creates transaction record
  • Commits session (atomic)
    ↓
Frontend receives response with new balance
    ↓
Updates AuthContext with new balance
    ↓
Shows success toast
    ↓
Closes modal & refreshes data
```

---

## 📈 Data Flow Diagram

```
Frontend                    Backend                  Database
=========                   =======                  ========

User action
    ↓
Component state change
    ↓
API call (fetch/axios)
    ↓
Interceptor adds JWT token
    ↓
POST/GET /api/endpoint  →  Express Route
                            ↓
                            authMiddleware (verify token)
                            ↓
                            Controller function
                            ↓
                            MongoDB query/update  →  Collections
                                                     (User, Stock,
                                                      Portfolio, etc.)
                            ↓
                            Response JSON
    ↓
    ← Response handled
    ↓
    State updated
    ↓
    Component re-renders
```

---

## 🛠️ Development Tips

### Running the Project
```bash
# Terminal 1: Backend
cd backend
npm install
npm run seed      # First time only
npm start         # Runs on http://localhost:5000

# Terminal 2: Frontend
cd frontend
npm install
npm start         # Runs on http://localhost:3000
```

### Testing in Browser
```
1. Open http://localhost:3000
2. Register new account or use demo credentials
   Email: demo@example.com
   Password: password123
3. Try buying stocks on Market page
4. Check portfolio on Dashboard
5. Open DevTools Network tab to see API calls
```

### Debugging Tips
```javascript
// Check current auth state
console.log(localStorage.getItem('token'));

// Check API response
fetch('http://localhost:5000/api/auth/me', {
  headers: { Authorization: `Bearer ${token}` }
}).then(r => r.json()).then(d => console.log(d));

// Check user balance
const { userBalance } = useAuth();
console.log(userBalance);
```

### Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| 401 Unauthorized | Token expired/missing | Clear localStorage, re-login |
| 400 Bad Request | Invalid input | Check form validation |
| Insufficient balance | Can't afford stock | Use lower qty or choose cheaper stock |
| Stock not found | Invalid stock ID | Use existing stock from market |
| Network Error | Backend not running | Check if `npm start` running on :5000 |
| CORS Error | Request origin issue | Check CORS config in server.js |

---

## 📚 Remaining Tasks

### Immediate (Next 4 Pages - ~3 hours)
- [ ] **PortfolioPage.jsx** - Holdings detail, charts
- [ ] **WatchlistPage.jsx** - Saved stocks list
- [ ] **TransactionHistoryPage.jsx** - Full trade history
- [ ] **AdminPanelPage.jsx** - Admin dashboard

### Additional Components (~1-2 hours)
- [ ] **StockCard.jsx** - Reusable stock card
- [ ] **HoldingRow.jsx** - Portfolio row component
- [ ] **PortfolioChart.jsx** - Pie chart
- [ ] **Footer.jsx** - App footer

### Polish (~1 hour)
- [ ] Add animations
- [ ] Mobile optimization
- [ ] performance testing
- [ ] Error boundaries

---

## 🎓 Code Examples

### Complete Page Template
```jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { formatRupee } from '../utils/formatCurrency';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';

function ExamplePage() {
  const { userBalance } = useAuth();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/endpoint', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await response.json();
      
      if (result.success) {
        setData(result.data);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <Loader.FullScreenLoader />;

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Page Title</h1>
      
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 mb-6">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6">
        {data.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No data yet</p>
        ) : (
          <div className="space-y-4">
            {data.map(item => (
              <div key={item._id} className="border p-4 rounded-lg">
                <p className="font-bold">{item.name}</p>
                <p className="text-gray-600">{formatRupee(item.amount)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ExamplePage;
```

---

## 🚀 Pro Tips

1. **Always attach JWT token** - Never forget `Authorization: Bearer ${token}` header
2. **Use formatRupee** - Never display raw numbers for money
3. **Handle loading states** - Show spinner while fetching
4. **Validate input** - Check quantity > 0, balance > cost
5. **Catch all errors** - Try-catch or .catch on promises
6. **Test edge cases** - Empty lists, invalid data, network errors
7. **Mobile first** - Test on small screens first
8. **Clear toast messages** - Be specific about what happened

---

## 📞 Support Resources

- 📖 **API Docs:** API_DOCUMENTATION.md
- 📋 **Setup:** SETUP_GUIDE.md
- ⚡ **Quick Start:** QUICK_START.md
- 📊 **Status:** PROJECT_STATUS.md
- 📝 **Full Summary:** SESSION_SUMMARY.md

---

**Created:** March 2025  
**Status:** 85% Complete  
**Next Developer:** Start with one of the 4 remaining pages using this template

Good luck! 🎉
