import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatRupee } from '../utils/formatCurrency';
import { FaEye, FaTrash, FaHeart, FaStore, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import TradeModal from '../components/TradeModal';

function WatchlistPage() {
  const navigate = useNavigate();
  const [watchlist, setWatchlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedStock, setSelectedStock] = useState(null);
  const [showTradeModal, setShowTradeModal] = useState(false);
  const [removing, setRemoving] = useState(null);

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const fetchWatchlist = async () => {
    setIsLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/watchlist', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success) {
        setWatchlist(data.watchlist?.stocks || []);
      } else {
        setError(data.message || 'Failed to load watchlist');
      }
    } catch (err) {
      setError('Failed to load watchlist');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromWatchlist = async (stockId) => {
    setRemoving(stockId);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/watchlist/${stockId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success) {
        setWatchlist(prev => prev.filter(s => s._id !== stockId));
        toast.success('Removed from watchlist');
      }
    } catch (err) {
      toast.error('Failed to remove from watchlist');
    } finally {
      setRemoving(null);
    }
  };

  const clearWatchlist = async () => {
    if (!window.confirm('Are you sure you want to clear your entire watchlist?')) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/watchlist', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success) {
        setWatchlist([]);
        toast.success('Watchlist cleared');
      }
    } catch (err) {
      toast.error('Failed to clear watchlist');
    }
  };

  const handleBuyClick = (stock) => {
    setSelectedStock(stock);
    setShowTradeModal(true);
  };

  const handleTradeSuccess = () => {
    setShowTradeModal(false);
    setSelectedStock(null);
  };

  if (isLoading) {
    return <Loader.FullScreenLoader />;
  }

  return (
    <div className="pt-20 p-4 md:p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <FaEye className="text-blue-600" /> My Watchlist
          </h1>
          <p className="text-gray-600 mt-1">
            Tracking {watchlist.length} stock{watchlist.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/market')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2"
          >
            <FaStore /> Browse Market
          </button>
          {watchlist.length > 0 && (
            <button
              onClick={clearWatchlist}
              className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition flex items-center gap-2 border border-red-200"
            >
              <FaTrash /> Clear All
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {watchlist.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <FaHeart className="text-6xl text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-700 mb-2">Watchlist is empty</h3>
          <p className="text-gray-500 mb-6">Add stocks from the market to keep an eye on them</p>
          <button
            onClick={() => navigate('/market')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Browse Stocks
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {watchlist.map((stock) => {
            const isGain = stock.change >= 0;
            return (
              <div key={stock._id} className="bg-white rounded-lg shadow hover:shadow-md transition p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{stock.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-medium">
                        {stock.symbol}
                      </span>
                      <span className="text-xs text-gray-500">{stock.exchange}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromWatchlist(stock._id)}
                    disabled={removing === stock._id}
                    className="text-red-400 hover:text-red-600 transition p-1"
                    title="Remove from watchlist"
                  >
                    <FaTrash />
                  </button>
                </div>

                <div className="mb-4">
                  <p className="text-2xl font-bold text-gray-900">{formatRupee(stock.price)}</p>
                  <div className={`flex items-center gap-1 mt-1 text-sm font-medium ${isGain ? 'text-green-600' : 'text-red-600'}`}>
                    {isGain ? <FaArrowUp className="text-xs" /> : <FaArrowDown className="text-xs" />}
                    <span>{isGain ? '+' : ''}{stock.change?.toFixed(2)}%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <span>{stock.sector}</span>
                  <span>MCap: {stock.marketCap}</span>
                </div>

                <button
                  onClick={() => handleBuyClick(stock)}
                  className="w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition"
                >
                  Buy Now
                </button>
              </div>
            );
          })}
        </div>
      )}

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

export default WatchlistPage;
