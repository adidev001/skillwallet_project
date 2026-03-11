import { useState, useEffect } from 'react';
import { formatRupee, formatDate } from '../utils/formatCurrency';
import { FaHistory, FaFilter, FaArrowUp, FaArrowDown, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Loader from '../components/Loader';

function TransactionHistoryPage() {
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const limit = 15;

  useEffect(() => {
    fetchTransactions();
  }, [filterType, currentPage]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchTransactions = async () => {
    setIsLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      let url = `http://localhost:8000/api/transactions?page=${currentPage}&limit=${limit}`;
      if (filterType !== 'all') {
        url += `&type=${filterType}`;
      }
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success) {
        setTransactions(data.transactions || []);
        setTotalPages(data.pages || 1);
        setTotalCount(data.total || 0);
      } else {
        setError(data.message || 'Failed to load transactions');
      }
    } catch (err) {
      setError('Failed to load transactions');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8000/api/transactions/stats', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleFilterChange = (type) => {
    setFilterType(type);
    setCurrentPage(1);
  };

  if (isLoading && transactions.length === 0) {
    return <Loader.FullScreenLoader />;
  }

  return (
    <div className="pt-20 p-4 md:p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <FaHistory className="text-blue-600" /> Transaction History
        </h1>
        <p className="text-gray-600 mt-1">
          {totalCount} total transaction{totalCount !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-5 border-l-4 border-blue-500">
            <p className="text-sm text-gray-600">Total Trades</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalTransactions}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-5 border-l-4 border-green-500">
            <p className="text-sm text-gray-600">Total Bought</p>
            <p className="text-2xl font-bold text-green-600 mt-1">{formatRupee(stats.buys?.totalAmount || 0)}</p>
            <p className="text-xs text-gray-500 mt-1">{stats.buys?.count || 0} orders · {stats.buys?.totalQuantity || 0} shares</p>
          </div>
          <div className="bg-white rounded-lg shadow p-5 border-l-4 border-red-500">
            <p className="text-sm text-gray-600">Total Sold</p>
            <p className="text-2xl font-bold text-red-600 mt-1">{formatRupee(stats.sells?.totalAmount || 0)}</p>
            <p className="text-xs text-gray-500 mt-1">{stats.sells?.count || 0} orders · {stats.sells?.totalQuantity || 0} shares</p>
          </div>
          <div className="bg-white rounded-lg shadow p-5 border-l-4 border-indigo-500">
            <p className="text-sm text-gray-600">Net Flow</p>
            <p className={`text-2xl font-bold mt-1 ${
              (stats.sells?.totalAmount || 0) - (stats.buys?.totalAmount || 0) >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {formatRupee((stats.sells?.totalAmount || 0) - (stats.buys?.totalAmount || 0))}
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {/* Filter */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FaFilter />
            <span>Filter:</span>
          </div>
          {['all', 'buy', 'sell'].map(type => (
            <button
              key={type}
              onClick={() => handleFilterChange(type)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filterType === type
                  ? type === 'buy' ? 'bg-green-600 text-white' : type === 'sell' ? 'bg-red-600 text-white' : 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {type === 'all' ? 'All' : type === 'buy' ? '📈 Buy' : '📉 Sell'}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {transactions.length === 0 ? (
          <div className="p-12 text-center">
            <FaHistory className="text-6xl text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No transactions found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-left text-gray-600 font-medium">
                  <th className="px-6 py-3">Date & Time</th>
                  <th className="px-6 py-3">Stock</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Quantity</th>
                  <th className="px-6 py-3">Price</th>
                  <th className="px-6 py-3">Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => {
                  const isBuy = tx.type === 'buy';
                  return (
                    <tr key={tx._id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                      <td className="px-6 py-4 text-gray-600">
                        <div>
                          <p>{formatDate(tx.createdAt)}</p>
                          <p className="text-xs text-gray-400">
                            {new Date(tx.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900">{tx.stock?.name}</p>
                          <p className="text-xs text-gray-500">{tx.stock?.symbol} · {tx.stock?.sector}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                          isBuy ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {isBuy ? <FaArrowDown className="text-green-600" /> : <FaArrowUp className="text-red-600" />}
                          {isBuy ? 'BUY' : 'SELL'}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium">{tx.quantity}</td>
                      <td className="px-6 py-4">{formatRupee(tx.price)}</td>
                      <td className={`px-6 py-4 font-bold ${isBuy ? 'text-red-600' : 'text-green-600'}`}>
                        {isBuy ? '-' : '+'}{formatRupee(tx.totalAmount)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Page {currentPage} of {totalPages} ({totalCount} results)
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-white shadow border border-gray-200 disabled:opacity-50 hover:bg-gray-50 transition"
            >
              <FaChevronLeft />
            </button>
            <div className="flex gap-1">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let page;
                if (totalPages <= 5) {
                  page = i + 1;
                } else if (currentPage <= 3) {
                  page = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  page = totalPages - 4 + i;
                } else {
                  page = currentPage - 2 + i;
                }
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-lg transition text-sm font-medium ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-white shadow border border-gray-200 disabled:opacity-50 hover:bg-gray-50 transition"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransactionHistoryPage;
