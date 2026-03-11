import React from 'react';

const Loader = ({ size = 'default', text = '' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    default: 'w-8 h-8',
    large: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const textSizeClasses = {
    small: 'text-sm',
    default: 'text-base',
    large: 'text-lg',
    xl: 'text-xl'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={`${sizeClasses[size]} spinner border-4 border-gray-300 border-t-primary-600 rounded-full animate-spin`}></div>
      {text && (
        <p className={`mt-4 text-gray-600 ${textSizeClasses[size]} font-medium`}>
          {text}
        </p>
      )}
    </div>
  );
};

// Full screen loader
export const FullScreenLoader = ({ text = 'Loading StockSim India...' }) => {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
      <div className="text-center">
        <div className="w-16 h-16 spinner border-4 border-gray-300 border-t-primary-600 rounded-full animate-spin mx-auto"></div>
        <p className="mt-6 text-gray-600 text-lg font-medium">{text}</p>
        <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-gray-500">
          <span className="inline-block w-2 h-2 bg-primary-600 rounded-full animate-pulse"></span>
          <span>🇮🇳 Stock Trading Simulation</span>
        </div>
      </div>
    </div>
  );
};

// Button loader
export const ButtonLoader = ({ size = 'small' }) => {
  const sizeClass = size === 'small' ? 'w-4 h-4' : 'w-5 h-5';
  
  return (
    <div className={`${sizeClass} spinner border-2 border-white border-t-transparent rounded-full animate-spin`}></div>
  );
};

// Skeleton loader for cards
export const SkeletonLoader = ({ className = '' }) => {
  return (
    <div className={`skeleton h-4 w-full rounded ${className}`}></div>
  );
};

// Table skeleton loader
export const TableSkeleton = ({ rows = 5, columns = 4 }) => {
  return (
    <div className="space-y-3">
      {/* Header skeleton */}
      <div className="flex space-x-4">
        {Array.from({ length: columns }).map((_, colIndex) => (
          <div key={colIndex} className="flex-1">
            <SkeletonLoader className="h-6" />
          </div>
        ))}
      </div>
      
      {/* Row skeletons */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex space-x-4">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <div key={colIndex} className="flex-1">
              <SkeletonLoader className="h-4" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

// Card skeleton loader
export const CardSkeleton = () => {
  return (
    <div className="card animate-pulse">
      <div className="space-y-4">
        <SkeletonLoader className="h-6 w-3/4" />
        <SkeletonLoader className="h-4 w-1/2" />
        <div className="space-y-2">
          <SkeletonLoader className="h-4" />
          <SkeletonLoader className="h-4 w-5/6" />
        </div>
        <div className="flex space-x-3">
          <SkeletonLoader className="h-8 w-20" />
          <SkeletonLoader className="h-8 w-20" />
        </div>
      </div>
    </div>
  );
};

Loader.FullScreenLoader = FullScreenLoader;
Loader.ButtonLoader = ButtonLoader;
Loader.SkeletonLoader = SkeletonLoader;
Loader.TableSkeleton = TableSkeleton;
Loader.CardSkeleton = CardSkeleton;

export default Loader;