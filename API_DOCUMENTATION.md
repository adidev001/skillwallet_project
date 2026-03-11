# 📚 API Documentation - Stock Trading Simulation

Complete API reference for the Stock Trading Simulation App.

Base URL: `http://localhost:5000/api`

---

## 🔐 Authentication Endpoints

### POST /auth/register
Register a new user account.

**Request:**
```bash
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Account created successfully! You have ₹10,00,000 to trade.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "650a1b2c3d4e5f6g7h8i9j0k",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "balance": 1000000
  }
}
```

**Validation:**
- Name: 2-50 characters
- Email: Valid email format
- Password: Minimum 6 characters

---

### POST /auth/login
Login with email and password.

**Request:**
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Welcome back, John Doe!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "650a1b2c3d4e5f6g7h8i9j0k",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "balance": 950000
  }
}
```

---

### GET /auth/me
Get current logged-in user profile.

**Request:**
```bash
GET /auth/me
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "650a1b2c3d4e5f6g7h8i9j0k",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "balance": 950000,
    "createdAt": "2025-03-11T10:30:00.000Z"
  }
}
```

---

## 📈 Stock Endpoints

### GET /stocks
Get all stocks with optional filtering and pagination.

**Query Parameters:**
- `search` - Search by stock name or symbol
- `sector` - Filter by sector
- `page` - Page number (default: 1)
- `limit` - Records per page (default: 50)

**Request:**
```bash
GET /stocks?search=reliance&sector=Conglomerate&page=1&limit=10
```

**Response:**
```json
{
  "success": true,
  "count": 1,
  "total": 20,
  "page": 1,
  "pages": 2,
  "data": [
    {
      "_id": "650a1b2c3d4e5f6g7h8i9j0k",
      "name": "Reliance Industries",
      "symbol": "RELIANCE",
      "price": 2935.50,
      "change": 1.2,
      "sector": "Conglomerate",
      "exchange": "NSE",
      "marketCap": "₹19.8L Cr",
      "createdAt": "2025-03-11T10:00:00.000Z"
    }
  ]
}
```

---

### GET /stocks/sectors
Get unique sectors for filtering.

**Request:**
```bash
GET /stocks/sectors
```

**Response:**
```json
{
  "success": true,
  "data": [
    { "sector": "Banking", "count": 4 },
    { "sector": "IT", "count": 4 },
    { "sector": "Conglomerate", "count": 2 },
    { "sector": "Automobile", "count": 2 },
    { "sector": "FMCG", "count": 2 },
    { "sector": "Consumer", "count": 2 },
    { "sector": "Pharma", "count": 1 },
    { "sector": "Finance", "count": 1 }
  ]
}
```

---

### GET /stocks/:id
Get single stock details.

**Request:**
```bash
GET /stocks/650a1b2c3d4e5f6g7h8i9j0k
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "650a1b2c3d4e5f6g7h8i9j0k",
    "name": "Reliance Industries",
    "symbol": "RELIANCE",
    "price": 2935.50,
    "change": 1.2,
    "sector": "Conglomerate",
    "exchange": "NSE",
    "marketCap": "₹19.8L Cr",
    "createdAt": "2025-03-11T10:00:00.000Z"
  }
}
```

---

## 💱 Trading Endpoints

### POST /trade/buy
Buy stocks.

**Request:**
```bash
POST /trade/buy
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "stockId": "650a1b2c3d4e5f6g7h8i9j0k",
  "quantity": 10
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully bought 10 shares of Reliance Industries",
  "transaction": {
    "id": "650a1b2c3d4e5f6g7h8i9j0k",
    "stock": {
      "name": "Reliance Industries",
      "symbol": "RELIANCE"
    },
    "type": "buy",
    "quantity": 10,
    "price": 2935.50,
    "totalAmount": 29355,
    "createdAt": "2025-03-11T10:30:00.000Z"
  },
  "updatedBalance": 970645
}
```

**Error Cases:**
```json
{
  "message": "Insufficient balance. Required: ₹29,355.00, Available: ₹20,000.00"
}

{
  "message": "Stock not found"
}

{
  "message": "Validation failed"
}
```

---

### POST /trade/sell
Sell stocks.

**Request:**
```bash
POST /trade/sell
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "stockId": "650a1b2c3d4e5f6g7h8i9j0k",
  "quantity": 5
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully sold 5 shares of Reliance Industries",
  "transaction": {
    "id": "650a1b2c3d4e5f6g7h8i9j0k",
    "stock": {
      "name": "Reliance Industries",
      "symbol": "RELIANCE"
    },
    "type": "sell",
    "quantity": 5,
    "price": 2935.50,
    "totalAmount": 14677.50,
    "createdAt": "2025-03-11T10:35:00.000Z"
  },
  "updatedBalance": 985322.50
}
```

---

## 💼 Portfolio Endpoints

### GET /portfolio
Get user's portfolio with holdings and summary.

**Request:**
```bash
GET /portfolio
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "portfolio": {
    "holdings": [
      {
        "_id": "650a1b2c3d4e5f6g7h8i9j0k",
        "stock": {
          "_id": "650a1b2c3d4e5f6g7h8i9j0k",
          "name": "Reliance Industries",
          "symbol": "RELIANCE",
          "price": 2935.50,
          "change": 1.2,
          "sector": "Conglomerate",
          "exchange": "NSE"
        },
        "quantity": 5,
        "avgBuyPrice": 2935.50,
        "currentValue": 14677.50,
        "invested": 14677.50,
        "profitLoss": 0,
        "profitLossPercent": 0,
        "createdAt": "2025-03-11T10:30:00.000Z",
        "updatedAt": "2025-03-11T10:35:00.000Z"
      }
    ],
    "summary": {
      "totalValue": 14677.50,
      "totalInvested": 14677.50,
      "totalProfitLoss": 0,
      "totalProfitLossPercent": 0,
      "cashBalance": 985322.50,
      "totalPortfolioValue": 1000000
    }
  }
}
```

---

### GET /portfolio/holdings
Get portfolio holdings for charts/analytics.

**Request:**
```bash
GET /portfolio/holdings
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "holdings": [
    {
      "stockName": "Reliance Industries",
      "symbol": "RELIANCE",
      "sector": "Conglomerate",
      "quantity": 5,
      "currentValue": 14677.50,
      "percentage": 1.47
    }
  ],
  "totalValue": 14677.50
}
```

---

## 👀 Watchlist Endpoints

### GET /watchlist
Get user's watchlist.

**Request:**
```bash
GET /watchlist
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "watchlist": {
    "_id": "650a1b2c3d4e5f6g7h8i9j0k",
    "stocks": [
      {
        "_id": "650a1b2c3d4e5f6g7h8i9j0k",
        "name": "Reliance Industries",
        "symbol": "RELIANCE",
        "price": 2935.50,
        "change": 1.2,
        "sector": "Conglomerate",
        "exchange": "NSE",
        "marketCap": "₹19.8L Cr"
      }
    ],
    "createdAt": "2025-03-11T10:00:00.000Z",
    "updatedAt": "2025-03-11T10:30:00.000Z"
  }
}
```

---

### POST /watchlist/:stockId
Add stock to watchlist.

**Request:**
```bash
POST /watchlist/650a1b2c3d4e5f6g7h8i9j0k
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "message": "Reliance Industries added to watchlist",
  "watchlist": {
    "_id": "650a1b2c3d4e5f6g7h8i9j0k",
    "stocks": [
      { "_id": "...", "name": "Reliance Industries", ... }
    ],
    "updatedAt": "2025-03-11T10:30:00.000Z"
  }
}
```

---

### DELETE /watchlist/:stockId
Remove stock from watchlist.

**Request:**
```bash
DELETE /watchlist/650a1b2c3d4e5f6g7h8i9j0k
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "message": "Reliance Industries removed from watchlist",
  "watchlist": { ... }
}
```

---

## 📊 Transaction Endpoints

### GET /transactions
Get user's transaction history.

**Query Parameters:**
- `type` - Filter by "buy" or "sell"
- `page` - Page number (default: 1)
- `limit` - Records per page (default: 50)

**Request:**
```bash
GET /transactions?type=buy&page=1&limit=10
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "count": 1,
  "total": 5,
  "page": 1,
  "pages": 1,
  "transactions": [
    {
      "_id": "650a1b2c3d4e5f6g7h8i9j0k",
      "stock": {
        "_id": "650a1b2c3d4e5f6g7h8i9j0k",
        "name": "Reliance Industries",
        "symbol": "RELIANCE",
        "sector": "Conglomerate",
        "exchange": "NSE"
      },
      "type": "buy",
      "quantity": 10,
      "price": 2935.50,
      "totalAmount": 29355,
      "createdAt": "2025-03-11T10:30:00.000Z"
    }
  ]
}
```

---

### GET /transactions/stats
Get transaction statistics.

**Request:**
```bash
GET /transactions/stats
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "stats": {
    "totalTransactions": 5,
    "buys": {
      "count": 3,
      "totalAmount": 88065,
      "totalQuantity": 30
    },
    "sells": {
      "count": 2,
      "totalAmount": 29355,
      "totalQuantity": 10
    }
  },
  "recentTransactions": [...]
}
```

---

## 👨‍💼 Admin Endpoints

All admin endpoints require authentication and `role: "admin"`

### GET /admin/stats
Get admin dashboard statistics.

**Request:**
```bash
GET /admin/stats
Authorization: Bearer ADMIN_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "stats": {
    "overview": {
      "totalUsers": 50,
      "totalStocks": 20,
      "totalTransactions": 250,
      "activeUsers": 30
    },
    "topStocks": [
      {
        "name": "Reliance Industries",
        "symbol": "RELIANCE",
        "totalVolume": 5000,
        "totalValue": 14677500,
        "transactionCount": 100
      }
    ],
    "recentActivity": [...]
  }
}
```

---

### GET /admin/users
Get all users with pagination.

**Query Parameters:**
- `search` - Search by name or email
- `page` - Page number
- `limit` - Records per page

**Request:**
```bash
GET /admin/users?page=1&limit=20
Authorization: Bearer ADMIN_JWT_TOKEN
```

---

### POST /admin/stocks
Create new stock (admin only).

**Request:**
```bash
POST /admin/stocks
Authorization: Bearer ADMIN_JWT_TOKEN
Content-Type: application/json

{
  "name": "New Company Ltd",
  "symbol": "NEWCO",
  "price": 500.00,
  "change": 0.5,
  "sector": "Technology",
  "exchange": "NSE",
  "marketCap": "₹2L Cr"
}
```

---

### PUT /admin/stocks/:id
Update existing stock (admin only).

**Request:**
```bash
PUT /admin/stocks/650a1b2c3d4e5f6g7h8i9j0k
Authorization: Bearer ADMIN_JWT_TOKEN
Content-Type: application/json

{
  "price": 510.00,
  "change": 2.0
}
```

---

### DELETE /admin/stocks/:id
Delete stock (admin only).

**Request:**
```bash
DELETE /admin/stocks/650a1b2c3d4e5f6g7h8i9j0k
Authorization: Bearer ADMIN_JWT_TOKEN
```

---

## 📋 Error Response Formats

### 400 Bad Request
```json
{
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Name must be between 2 and 50 characters",
      "param": "name"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "not authorized. Authorization denied."
}
```

### 403 Forbidden
```json
{
  "message": "Admin access only. Access denied."
}
```

### 404 Not Found
```json
{
  "message": "Stock not found"
}
```

### 500 Server Error
```json
{
  "message": "Server error"
}
```

---

## 🔑 Authentication Note

All protected endpoints require the `Authorization` header:

```bash
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Token format: `Bearer YOUR_JWT_TOKEN`

Tokens expire after 7 days by default.

---

## 📝 Common Use Cases

### Use Case 1: User Registration and Trading
1. POST /auth/register
2. Store returned token
3. GET /stocks
4. POST /trade/buy
5. GET /portfolio

### Use Case 2: Portfolio Monitoring
1. POST /auth/login
2. GET /portfolio
3. GET /transactions
4. POST /watchlist/:stockId

### Use Case 3: Admin Stock Management
1. POST /auth/login (admin)
2. GET /admin/stats
3. POST /admin/stocks
4. PUT /admin/stocks/:id
5. GET /admin/users

---

**API Version:** 1.0  
**Last Updated:** March 2025  
**Status:** Production Ready

For more information, see README.md and QUICK_START.md