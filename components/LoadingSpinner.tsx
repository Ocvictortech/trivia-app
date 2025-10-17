
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 border-8 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-2xl text-green-400 animate-pulse">Generating Questions...</p>
    </div>
  );
};

export default LoadingSpinner;
