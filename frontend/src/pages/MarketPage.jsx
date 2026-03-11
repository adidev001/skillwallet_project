import { useState, useEffect } from 'react';
import { FaSearch, FaHeart, FaRegHeart, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { formatRupee } from '../utils/formatCurrency';
import Loader from '../components/Loader';
import TradeModal from '../components/TradeModal';

function MarketPage() {
  const [stocks, setStocks] = useState([]);
  const [filteredStocks, setFilteredStocks] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [watchlist, setWatchlist] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [showTradeModal, setShowTradeModal] = useState(false);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchStocks();
    fetchSectors();
    fetchWatchlist();
  }, []);

  useEffect(() => {
    filterStocks();
    setCurrentPage(1);
  }, [searchQuery, selectedSector, stocks]);

  const fetchStocks = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/stocks?limit=100', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success) {
        setStocks(data.data || []);
      }
    } catch (err) {
      setError('Failed to load stocks');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchSectors = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/stocks/sectors', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success) {
        setSectors(data.data || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchWatchlist = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/watchlist', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success && data.watchlist?.stocks) {
        setWatchlist(data.watchlist.stocks.map(s => s._id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filterStocks = () => {
    let filtered = stocks;

    if (searchQuery) {
      filtered = filtered.filter(stock =>
        stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedSector !== 'All') {
      filtered = filtered.filter(stock => stock.sector === selectedSector);
    }

    setFilteredStocks(filtered);
  };

  const toggleWatchlist = async (stockId) => {
    try {
      const token = localStorage.getItem('token');
      const method = watchlist.includes(stockId) ? 'DELETE' : 'POST';
      
      const response = await fetch(`http://localhost:5000/api/watchlist/${stockId}`, {
        method,
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        if (watchlist.includes(stockId)) {
          setWatchlist(watchlist.filter(id => id !== stockId));
        } else {
          setWatchlist([...watchlist, stockId]);
        }
      }
    } catch (err) {
      console.error('Failed to update watchlist', err);
    }
  };

  const handleBuyClick = (stock) => {
    setSelectedStock(stock);
    setShowTradeModal(true);
  };

  const handleTradeSuccess = () => {
    setShowTradeModal(false);
    setSelectedStock(null);
    fetchStocks();
  };

  // Pagination
  const totalPages = Math.ceil(filteredStocks.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedStocks = filteredStocks.slice(startIdx, startIdx + itemsPerPage);

  if (isLoading) {
    return <Loader.FullScreenLoader />;
  }

  return (
    <div className="pt-20 p-4 md:p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Stock Market</h1>
        <p className="text-gray-600 mt-1">Browse and trade Indian stocks</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Search */}
          <div className="relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search stocks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                <FaTimes />
              </button>
            )}
          </div>

          {/* Sector Filter */}
          <select
            value={selectedSector}
            onChange={(e) => setSelectedSector(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Sectors</option>
            {sectors.map(sec => (
              <option key={sec.sector} value={sec.sector}>
                {sec.sector} ({sec.count})
              </option>
            ))}
          </select>
        </div>

        <div className="text-sm text-gray-600">
          Showing {paginatedStocks.length} of {filteredStocks.length} stocks
        </div>
      </div>

      {/* Stocks Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {paginatedStocks.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-600">No stocks found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr className="text-left text-gray-700 font-medium">
                  <th className="px-6 py-3">Stock</th>
                  <th className="px-6 py-3">Symbol</th>
                  <th className="px-6 py-3">Price</th>
                  <th className="px-6 py-3">Change</th>
                  <th className="px-6 py-3">Sector</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStocks.map((stock) => {
                  const isInWatchlist = watchlist.includes(stock._id);
                  const isGain = stock.change >= 0;

                  return (
                    <tr key={stock._id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {stock.name}
                      </td>
                      <td className="px-6 py-4 text-gray-700 font-semibold">
                        <span className="px-2 py-1 bg-gray-100 rounded">
                          {stock.symbol}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-gray-900">
                        {formatRupee(stock.price)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          isGain
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {isGain ? '📈 +' : '📉 '}{stock.change.toFixed(2)}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-xs">
                        {stock.sector}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleBuyClick(stock)}
                            className="btn btn-sm btn-primary"
                          >
                            Buy
                          </button>
                          <button
                            onClick={() => toggleWatchlist(stock._id)}
                            className={`p-2 rounded-lg transition ${
                              isInWatchlist
                                ? 'bg-red-100 text-red-600'
                                : 'bg-gray-100 text-gray-600 hover:text-red-600'
                            }`}
                            title={isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
                          >
                            {isInWatchlist ? <FaHeart /> : <FaRegHeart />}
                          </button>
                        </div>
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
        <div className="mt-6 flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="btn btn-secondary disabled:opacity-50"
          >
            <FaChevronLeft />
          </button>

          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-lg transition ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="btn btn-secondary disabled:opacity-50"
          >
            <FaChevronRight />
          </button>
        </div>
      )}

      {/* Trade Modal */}
      {showTradeModal && selectedStock && (
        <TradeModal
          stock={selectedStock}
          onClose={() => {
            setShowTradeModal(false);
            setSelectedStock(null);
          }}
          onSuccess={handleTradeSuccess}
        />
      )}
    </div>
  );
}

export default MarketPage;
