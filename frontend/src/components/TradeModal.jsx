import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { formatRupee } from '../utils/formatCurrency';
import { FaTimes, FaSpinner } from 'react-icons/fa';
import { toast } from 'react-toastify';

function TradeModal({ stock, onClose, onSuccess }) {
  const { userBalance, updateBalance } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [tradeType, setTradeType] = useState('buy');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [availableQty, setAvailableQty] = useState(0);

  useEffect(() => {
    fetchAvailableQuantity();
  }, []);

  const fetchAvailableQuantity = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/portfolio', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();

      if (data.success) {
        const holding = data.portfolio.holdings.find(h => h.stock._id === stock._id);
        setAvailableQty(holding?.quantity || 0);
      }
    } catch (err) {
      console.error('Failed to fetch portfolio', err);
    }
  };

  const totalCost = quantity * stock.price;
  const canBuy = userBalance >= totalCost;
  const canSell = quantity <= availableQty;

  const handleTrade = async (e) => {
    e.preventDefault();

    if (quantity <= 0) {
      setError('Quantity must be greater than 0');
      return;
    }

    if (tradeType === 'buy' && !canBuy) {
      setError(`Insufficient balance. Required: ${formatRupee(totalCost)}`);
      return;
    }

    if (tradeType === 'sell' && !canSell) {
      setError(`Insufficient quantity. Available: ${availableQty}`);
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const endpoint = tradeType === 'buy' ? '/api/trade/buy' : '/api/trade/sell';

      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          stockId: stock._id,
          quantity: parseInt(quantity),
        }),
      });

      const data = await response.json();

      if (data.success) {
        updateBalance(data.updatedBalance);
        toast.success(data.message || `${tradeType === 'buy' ? 'Purchase' : 'Sale'} successful!`);
        onSuccess();
        onClose();
      } else {
        setError(data.message || `${tradeType} failed`);
      }
    } catch (err) {
      setError('Trade failed. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const quick = [1, 5, 10, 25];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full max-h-screen overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">{stock.name}</h2>
            <p className="text-blue-100">{stock.symbol}</p>
          </div>
          <button
            onClick={onClose}
            className="text-blue-100 hover:text-white"
            aria-label="Close"
          >
            <FaTimes size={24} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleTrade} className="p-6 space-y-6">
          {/* Stock Price */}
          <div>
            <label className="text-sm text-gray-600">Current Price</label>
            <p className="text-3xl font-bold text-gray-900 mt-1">
              {formatRupee(stock.price)}
            </p>
          </div>

          {/* Trade Type */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTradeType('buy')}
              className={`flex-1 py-3 rounded-lg font-medium transition ${
                tradeType === 'buy'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              📈 Buy
            </button>
            <button
              type="button"
              onClick={() => setTradeType('sell')}
              className={`flex-1 py-3 rounded-lg font-medium transition ${
                tradeType === 'sell'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              📉 Sell
            </button>
          </div>

          {/* Quantity */}
          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
              Quantity {tradeType === 'sell' && <span className="text-gray-500 font-normal">(Available: {availableQty})</span>}
            </label>
            <div className="flex gap-2 mb-3">
              <input
                id="quantity"
                type="number"
                min="1"
                max={tradeType === 'sell' ? availableQty : undefined}
                value={quantity}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuantity(val === '' ? '' : Math.max(1, parseInt(val) || 1));
                  error && setError('');
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setQuantity(tradeType === 'sell' ? availableQty : Math.floor(userBalance / stock.price))}
                className="px-3 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition font-medium text-sm"
                disabled={isLoading}
              >
                Max
              </button>
            </div>

            {/* Quick Select */}
            <div className="flex gap-2">
              {quick.map(q => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setQuantity(q);
                    error && setError('');
                  }}
                  className="flex-1 px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition"
                  disabled={isLoading || (tradeType === 'sell' && q > availableQty)}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Total Cost/Revenue */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Unit Price:</span>
              <span className="font-medium">{formatRupee(stock.price)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Quantity:</span>
              <span className="font-medium">{quantity}</span>
            </div>
            <div className="border-t border-gray-200 pt-2 flex justify-between">
              <span className="font-medium text-gray-900">
                {tradeType === 'buy' ? 'Total Cost:' : 'Total Revenue:'}
              </span>
              <span className={`text-lg font-bold ${tradeType === 'buy' ? 'text-red-600' : 'text-green-600'}`}>
                {formatRupee(totalCost)}
              </span>
            </div>
          </div>

          {/* Balance Info */}
          <div className={`p-3 rounded-lg text-sm ${
            tradeType === 'buy'
              ? canBuy ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
              : canSell ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {tradeType === 'buy' ? (
              <>
                <p className="font-medium">Your Balance: {formatRupee(userBalance)}</p>
                {canBuy ? (
                  <p className="text-xs mt-1">✓ Sufficient balance available</p>
                ) : (
                  <p className="text-xs mt-1">✗ Insufficient balance by {formatRupee(totalCost - userBalance)}</p>
                )}
              </>
            ) : (
              <>
                <p className="font-medium">Available Quantity: {availableQty}</p>
                {canSell ? (
                  <p className="text-xs mt-1">✓ Sufficient quantity available</p>
                ) : (
                  <p className="text-xs mt-1">✗ Only {availableQty} available</p>
                )}
              </>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Confirm Button */}
          <button
            type="submit"
            disabled={isLoading || (tradeType === 'buy' && !canBuy) || (tradeType === 'sell' && !canSell)}
            className={`w-full py-3 px-4 rounded-lg font-medium text-white transition flex items-center justify-center gap-2 ${
              tradeType === 'buy'
                ? 'bg-green-600 hover:bg-green-700 disabled:bg-green-300'
                : 'bg-red-600 hover:bg-red-700 disabled:bg-red-300'
            }`}
          >
            {isLoading && <FaSpinner className="animate-spin" />}
            {isLoading ? 'Processing...' : `Confirm ${tradeType === 'buy' ? 'Purchase' : 'Sale'}`}
          </button>

          {/* Cancel Button */}
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 px-4 rounded-lg font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
            disabled={isLoading}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default TradeModal;
