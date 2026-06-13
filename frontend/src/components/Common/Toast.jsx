import React, { useEffect } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-500" />,
    error: <XCircle className="w-5 h-5 text-red-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  const borders = {
    success: 'border-emerald-500/20 dark:border-emerald-500/10',
    error: 'border-red-500/20 dark:border-red-500/10',
    info: 'border-blue-500/20 dark:border-blue-500/10',
  };

  return (
    <div className={`fixed bottom-5 right-5 z-50 flex items-center space-x-3.5 p-4 pr-5 rounded-2xl bg-white dark:bg-darkCard border ${borders[type]} shadow-xl shadow-slate-200/40 dark:shadow-black/50 max-w-sm animate-slideUp`}>
      <div className="flex-shrink-0">{icons[type]}</div>
      <div className="flex-1 text-sm font-medium text-slate-700 dark:text-slate-200">
        {message}
      </div>
      <button
        onClick={onClose}
        className="flex-shrink-0 p-0.5 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/60 hover:text-slate-600 dark:hover:text-slate-200 transition-all"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;
