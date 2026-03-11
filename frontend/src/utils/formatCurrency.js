/**
 * Currency formatting utility for Indian Rupees
 * Uses the Indian numbering system (Lakhs, Crores)
 */

export const formatRupee = (amount) => {
  if (amount === null || amount === undefined) return "₹0.00";
  
  return "₹" + Number(amount).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  });
};

/**
 * Format rupee amount without decimals (for round numbers)
 */
export const formatRupeeShort = (amount) => {
  if (amount === null || amount === undefined) return "₹0";
  
  return "₹" + Number(amount).toLocaleString("en-IN", {
    maximumFractionDigits: 0
  });
};

/**
 * Format large amounts in Lakhs and Crores
 */
export const formatRupeeCompact = (amount) => {
  if (amount === null || amount === undefined) return "₹0";
  
  const num = Number(amount);
  
  if (num >= 10000000) { // 1 Crore = 10,000,000
    return `₹${(num / 10000000).toFixed(2)}Cr`;
  } else if (num >= 100000) { // 1 Lakh = 100,000
    return `₹${(num / 100000).toFixed(2)}L`;
  } else if (num >= 1000) {
    return `₹${(num / 1000).toFixed(1)}K`;
  } else {
    return formatRupee(num);
  }
};

/**
 * Format percentage with appropriate color class
 */
export const formatPercentage = (value, options = {}) => {
  const { showSign = true, decimals = 2 } = options;
  
  if (value === null || value === undefined) return "0.00%";
  
  const num = Number(value);
  const sign = showSign && num > 0 ? "+" : "";
  const formatted = `${sign}${num.toFixed(decimals)}%`;
  
  return {
    text: formatted,
    isPositive: num > 0,
    isNegative: num < 0,
    isNeutral: num === 0,
    colorClass: num > 0 ? 'text-success-600' : num < 0 ? 'text-danger-600' : 'text-gray-600'
  };
};

/**
 * Format number for display (with thousand separators)
 */
export const formatNumber = (number, decimals = 0) => {
  if (number === null || number === undefined) return "0";
  
  return Number(number).toLocaleString("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals
  });
};

/**
 * Convert string amount to number (strip currency symbols)
 */
export const parseAmount = (amountString) => {
  if (typeof amountString === 'number') return amountString;
  if (!amountString) return 0;
  
  // Remove currency symbols, commas, and spaces
  const cleaned = amountString.toString().replace(/[₹,\s]/g, '');
  const parsed = parseFloat(cleaned);
  
  return isNaN(parsed) ? 0 : parsed;
};

/**
 * Calculate profit/loss with formatting
 */
export const calculateProfitLoss = (currentValue, investment) => {
  const profitLoss = currentValue - investment;
  const percentage = investment > 0 ? ((profitLoss / investment) * 100) : 0;
  
  return {
    amount: profitLoss,
    percentage: percentage,
    amountFormatted: formatRupee(profitLoss),
    percentageFormatted: formatPercentage(percentage),
    isProfit: profitLoss > 0,
    isLoss: profitLoss < 0,
    isBreakeven: profitLoss === 0
  };
};

/**
 * Format date in Indian format
 */
export const formatDate = (date, options = {}) => {
  const { includeTime = false, compact = false } = options;
  
  if (!date) return "";
  
  const dateObj = new Date(date);
  
  if (compact) {
    return dateObj.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "2-digit"
    });
  }
  
  const dateOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric"
  };
  
  if (includeTime) {
    dateOptions.hour = "2-digit";
    dateOptions.minute = "2-digit";
    dateOptions.hour12 = true;
  }
  
  return dateObj.toLocaleDateString("en-IN", dateOptions);
};

/**
 * Format time for display
 */
export const formatTime = (date) => {
  if (!date) return "";
  
  return new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
};

/**
 * Get relative time (e.g., "2 minutes ago", "1 hour ago")
 */
export const getRelativeTime = (date) => {
  if (!date) return "";
  
  const now = new Date();
  const diffInMs = now - new Date(date);
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);
  
  if (diffInDays > 0) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  } else if (diffInHours > 0) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  } else if (diffInMinutes > 0) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
  } else {
    return "Just now";
  }
};