import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatRupee } from '../utils/formatCurrency';
import { FaChartPie, FaBriefcase, FaStore } from 'react-icons/fa';
import Loader from '../components/Loader';
import TradeModal from '../components/TradeModal';

function PortfolioPage() {
  const navigate = useNavigate();
  const { userBalance } = useAuth();
  const [portfolio, setPortfolio] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedStock, setSelectedStock] = useState(null);
  const [showTradeModal, setShowTradeModal] = useState(false);
  const [sortField, setSortField] = useState('currentValue');
  const [sortDir, setSortDir] = useState('desc');

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const fetchPortfolio = async () => {
    setIsLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/portfolio', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success) {
        setPortfolio(data.portfolio);
      } else {
        setError(data.message || 'Failed to load portfolio');
      }
    } catch (err) {
      setError('Failed to load portfolio');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSellClick = (holding) => {
    setSelectedStock(holding.stock);
    setShowTradeModal(true);
  };

  const handleTradeSuccess = () => {
    setShowTradeModal(false);
    setSelectedStock(null);
    fetchPortfolio();
  };

  const sortHoldings = (holdings) => {
    if (!holdings) return [];
    return [...holdings].sort((a, b) => {
      let aVal = a[sortField] || 0;
      let bVal = b[sortField] || 0;
      if (sortField === 'name') {
        aVal = a.stock?.name || '';
        bVal = b.stock?.name || '';
        return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    });
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('desc');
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
  const sortedHoldings = sortHoldings(portfolio?.holdings);

  // Sector breakdown
  const sectorBreakdown = {};
  (portfolio?.holdings || []).forEach(h => {
    const sector = h.stock?.sector || 'Other';
    sectorBreakdown[sector] = (sectorBreakdown[sector] || 0) + (h.currentValue || 0);
  });
  const sectorEntries = Object.entries(sectorBreakdown).sort((a, b) => b[1] - a[1]);
  const sectorColors = ['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-red-500', 'bg-indigo-500', 'bg-pink-500', 'bg-teal-500'];

  if (isLoading) {
    return <Loader.FullScreenLoader />;
  }

  return (
    <div className="pt-20 p-4 md:p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <FaBriefcase className="text-blue-600" /> My Portfolio
          </h1>
          <p className="text-gray-600 mt-1">Track your investments and performance</p>
        </div>
        <button
          onClick={() => navigate('/market')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2"
        >
          <FaStore /> Buy Stocks
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-5 border-t-4 border-blue-500">
          <p className="text-sm text-gray-600">Total Portfolio</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{formatRupee(summary.totalPortfolioValue)}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-5 border-t-4 border-indigo-500">
          <p className="text-sm text-gray-600">Invested</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{formatRupee(summary.totalInvested)}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-5 border-t-4 border-green-500">
          <p className="text-sm text-gray-600">Current Value</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{formatRupee(summary.totalValue)}</p>
        </div>
        <div className={`bg-white rounded-lg shadow p-5 border-t-4 ${isProfit ? 'border-green-500' : 'border-red-500'}`}>
          <p className="text-sm text-gray-600">Profit / Loss</p>
          <p className={`text-2xl font-bold mt-1 ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
            {isProfit ? '+' : ''}{formatRupee(summary.totalProfitLoss)}
          </p>
          <p className={`text-xs mt-1 ${isProfit ? 'text-green-500' : 'text-red-500'}`}>
            {isProfit ? '+' : ''}{summary.totalProfitLossPercent.toFixed(2)}%
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-5 border-t-4 border-yellow-500">
          <p className="text-sm text-gray-600">Cash Balance</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{formatRupee(summary.cashBalance)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Holdings Table */}
        <div className="lg:col-span-3 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">
              Holdings ({sortedHoldings.length})
            </h2>
          </div>

          {sortedHoldings.length === 0 ? (
            <div className="p-12 text-center">
              <FaChartPie className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Your portfolio is empty</p>
              <button
                onClick={() => navigate('/market')}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Start Trading
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr className="text-left text-gray-600 font-medium">
                    <th className="px-6 py-3 cursor-pointer hover:text-gray-900" onClick={() => handleSort('name')}>
                      Stock {sortField === 'name' && (sortDir === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="px-6 py-3">Qty</th>
                    <th className="px-6 py-3">Avg. Price</th>
                    <th className="px-6 py-3">Current Price</th>
                    <th className="px-6 py-3 cursor-pointer hover:text-gray-900" onClick={() => handleSort('currentValue')}>
                      Value {sortField === 'currentValue' && (sortDir === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="px-6 py-3 cursor-pointer hover:text-gray-900" onClick={() => handleSort('profitLoss')}>
                      P&L {sortField === 'profitLoss' && (sortDir === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedHoldings.map((holding) => {
                    const pl = holding.profitLoss || 0;
                    const plPct = holding.profitLossPercent || 0;
                    const gain = pl >= 0;

                    return (
                      <tr key={holding._id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-semibold text-gray-900">{holding.stock?.name}</p>
                            <p className="text-xs text-gray-500">{holding.stock?.symbol} · {holding.stock?.sector}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-medium">{holding.quantity}</td>
                        <td className="px-6 py-4">{formatRupee(holding.avgBuyPrice)}</td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium">{formatRupee(holding.stock?.price)}</p>
                            <p className={`text-xs ${holding.stock?.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {holding.stock?.change >= 0 ? '+' : ''}{holding.stock?.change?.toFixed(2)}%
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-gray-900">{formatRupee(holding.currentValue)}</td>
                        <td className="px-6 py-4">
                          <div className={gain ? 'text-green-600' : 'text-red-600'}>
                            <p className="font-semibold">
                              {gain ? '+' : ''}{formatRupee(pl)}
                            </p>
                            <p className="text-xs">
                              {gain ? '+' : ''}{plPct.toFixed(2)}%
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleSellClick(holding)}
                            className="bg-red-600 text-white px-4 py-1.5 rounded-lg text-xs font-medium hover:bg-red-700 transition"
                          >
                            Sell
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Sector Breakdown */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Sector Breakdown</h3>
          {sectorEntries.length === 0 ? (
            <p className="text-gray-600 text-sm text-center py-8">No holdings yet</p>
          ) : (
            <div className="space-y-3">
              {sectorEntries.map(([sector, value], idx) => {
                const pct = summary.totalValue > 0 ? ((value / summary.totalValue) * 100) : 0;
                return (
                  <div key={sector}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700 font-medium">{sector}</span>
                      <span className="text-gray-500">{pct.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${sectorColors[idx % sectorColors.length]}`}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{formatRupee(value)}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Trade Modal */}
      {showTradeModal && selectedStock && (
        <TradeModal
          stock={selectedStock}
          onClose={() => { setShowTradeModal(false); setSelectedStock(null); }}
          onSuccess={handleTradeSuccess}
        />
      )}
    </div>
  );
}

export default PortfolioPage;
