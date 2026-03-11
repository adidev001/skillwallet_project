import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatRupee, formatDate } from '../utils/formatCurrency';
import { FaArrowUp, FaArrowDown, FaChartPie, FaHistory, FaPlus, FaFire, FaEye } from 'react-icons/fa';
import Loader from '../components/Loader';

function DashboardPage() {
  const navigate = useNavigate();
  const { userBalance, userName } = useAuth();
  const [portfolio, setPortfolio] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      
      // Fetch portfolio
      const portfolioRes = await fetch('http://localhost:5000/api/portfolio', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const portfolioData = await portfolioRes.json();
      if (portfolioData.success) {
        setPortfolio(portfolioData.portfolio);
      }

      // Fetch recent transactions
      const transRes = await fetch('http://localhost:5000/api/transactions?limit=5', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const transData = await transRes.json();
      if (transData.success) {
        setTransactions(transData.transactions || []);
      }
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const summary = portfolio?.summary || {
    totalValue: 0,
    totalInvested: 0,
    totalProfitLoss: 0,
    totalProfitLossPercent: 0,
    cashBalance: userBalance || 0,
    totalPortfolioValue: userBalance || 0,
  };

  const isProfit = summary.totalProfitLoss >= 0;
  const profitPct = summary.totalInvested > 0 ? ((summary.totalProfitLoss / summary.totalInvested) * 100).toFixed(2) : '0.00';

  const StatCard = ({ label, value, subValue, icon: Icon, trend }) => (
    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {subValue && <p className="text-xs text-gray-500 mt-1">{subValue}</p>}
        </div>
        <div className="text-3xl text-blue-100">
          <Icon />
        </div>
      </div>
      {trend && (
        <div className={`mt-3 flex items-center text-xs font-medium ${trend > 0 ? 'text-green-600' : trend < 0 ? 'text-red-600' : 'text-gray-600'}`}>
          {trend > 0 ? <FaArrowUp className="mr-1" /> : trend < 0 ? <FaArrowDown className="mr-1" /> : null}
          {Math.abs(trend).toFixed(2)}%
        </div>
      )}
    </div>
  );

  if (isLoading) {
    return <Loader.FullScreenLoader />;
  }

  return (
    <div className="pt-20 p-4 md:p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, <span className="text-blue-600">{userName}!</span>
        </h1>
        <p className="text-gray-600 mt-1">Here's your trading portfolio overview</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center gap-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Cash Balance"
          value={formatRupee(summary.cashBalance)}
          icon={FaPlus}
        />
        <StatCard
          label="Invested"
          value={formatRupee(summary.totalInvested)}
          subValue={`${portfolio?.holdings?.length || 0} stocks`}
          icon={FaFire}
        />
        <StatCard
          label="Current Value"
          value={formatRupee(summary.totalValue)}
          icon={FaChartPie}
        />
        <StatCard
          label="Total Profit/Loss"
          value={formatRupee(Math.abs(summary.totalProfitLoss))}
          subValue={`${isProfit ? '+' : '-'}${profitPct}%`}
          trend={summary.totalProfitLossPercent}
          icon={isProfit ? FaArrowUp : FaArrowDown}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Portfolio Value Overview */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Portfolio Summary</h2>
            <button
              onClick={() => navigate('/portfolio')}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
            >
              View Details <FaArrowUp className="rotate-90" />
            </button>
          </div>

          {portfolio?.holdings?.length === 0 ? (
            <div className="text-center py-12">
              <FaChartPie className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No stocks in your portfolio yet</p>
              <button
                onClick={() => navigate('/market')}
                className="btn btn-primary"
              >
                Start Trading
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {portfolio?.holdings?.slice(0, 5).map((holding) => {
                const profitLoss = holding.currentValue - holding.invested;
                const isGain = profitLoss >= 0;
                return (
                  <div key={holding._id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-blue-600">
                            {holding.stock?.symbol?.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{holding.stock?.name}</p>
                          <p className="text-xs text-gray-500">{holding.quantity} @ {formatRupee(holding.avgBuyPrice)}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">{formatRupee(holding.currentValue)}</p>
                      <p className={`text-sm font-medium ${isGain ? 'text-green-600' : 'text-red-600'}`}>
                        {isGain ? '+' : ''}{formatRupee(profitLoss)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/market')}
              className="w-full btn btn-primary flex items-center justify-center gap-2"
            >
              <FaPlus /> Buy Stocks
            </button>
            <button
              onClick={() => navigate('/portfolio')}
              className="w-full btn btn-secondary flex items-center justify-center gap-2"
            >
              <FaChartPie /> View Portfolio
            </button>
            <button
              onClick={() => navigate('/watchlist')}
              className="w-full btn btn-secondary flex items-center justify-center gap-2"
            >
              <FaEye /> My Watchlist
            </button>
            <button
              onClick={() => navigate('/transactions')}
              className="w-full btn btn-secondary flex items-center justify-center gap-2"
            >
              <FaHistory /> History
            </button>
          </div>

          {/* Tips */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <p className="text-sm font-medium text-blue-900 mb-2">💡 Tip</p>
            <p className="text-xs text-blue-800">
              Diversify your portfolio across different sectors to reduce risk.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <FaHistory /> Recent Transactions
          </h2>
          <button
            onClick={() => navigate('/transactions')}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            View All
          </button>
        </div>

        {transactions.length === 0 ? (
          <p className="text-center text-gray-600 py-8">No transactions yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-200">
                <tr className="text-left text-gray-600">
                  <th className="pb-3 font-medium">Stock</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium">Qty</th>
                  <th className="pb-3 font-medium">Price</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((trans) => (
                  <tr key={trans._id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 font-medium text-gray-900">
                      {trans.stock?.symbol}
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        trans.type === 'buy' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {trans.type === 'buy' ? '📈 Buy' : '📉 Sell'}
                      </span>
                    </td>
                    <td className="py-3 text-gray-600">{trans.quantity}</td>
                    <td className="py-3 text-gray-600">{formatRupee(trans.price)}</td>
                    <td className="py-3 font-medium text-gray-900">{formatRupee(trans.totalAmount)}</td>
                    <td className="py-3 text-gray-600">{formatDate(trans.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
