import React from 'react';

interface LoadingSkeletonProps {
  count?: number;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="bg-gray-300 dark:bg-gray-700 rounded-xl h-64 mb-4"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
          <div className="flex space-x-2">
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded flex-1"></div>
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded flex-1"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
