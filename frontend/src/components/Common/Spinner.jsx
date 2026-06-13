import React from 'react';

const Spinner = ({ size = 'md', color = 'brand' }) => {
  const sizeClasses = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-[3px]',
    lg: 'w-12 h-12 border-4',
  };

  const colorClasses = {
    brand: 'border-brand-500 border-t-transparent dark:border-brand-400 dark:border-t-transparent',
    white: 'border-white border-t-transparent',
    slate: 'border-slate-300 border-t-transparent dark:border-slate-700 dark:border-t-transparent',
  };

  return (
    <div className="flex items-center justify-center">
      <div
        className={`rounded-full animate-spin ${sizeClasses[size]} ${colorClasses[color]}`}
        role="status"
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default Spinner;
