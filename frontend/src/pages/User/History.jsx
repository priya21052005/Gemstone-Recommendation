import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { History, Eye, ArrowRight, Trash2 } from 'lucide-react';
import Spinner from '../../components/Common/Spinner';
import GemstoneSVG from '../../components/Gemstone/GemstoneSVG';

const RecommendationHistory = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = async () => {
    try {
      const res = await api.get('/recommendations/history');
      if (res.data.success) {
        setHistory(res.data.data);
      }
    } catch (err) {
      console.error('Error loading history:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Title block */}
      <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-2xl">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
              Query History Log
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-505">
              Review and access all previously computed gemstone recommendations.
            </p>
          </div>
        </div>

        {history.length === 0 ? (
          <div className="text-center py-16 text-slate-400 dark:text-slate-500 text-sm">
            <p>No queries found in your history.</p>
            <button
              onClick={() => navigate('/recommend')}
              className="btn-primary mt-4 text-xs"
            >
              Get First Recommendation
            </button>
          </div>
        ) : (
          /* Table Layout */
          <div className="mt-6 overflow-hidden border border-slate-100 dark:border-slate-800/80 rounded-2xl">
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-800/60 text-slate-400 dark:text-slate-500 text-[10px] font-extrabold uppercase tracking-wider">
                    <th className="px-6 py-4">Recipient Name</th>
                    <th className="px-6 py-4">Birth Date</th>
                    <th className="px-6 py-4">Zodiac Sign</th>
                    <th className="px-6 py-4">Recommended Gem</th>
                    <th className="px-6 py-4">Ruling Planet</th>
                    <th className="px-6 py-4">Query Date</th>
                    <th className="px-6 py-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-sm">
                  {history.map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-slate-50/50 dark:hover:bg-slate-900/20 text-slate-650 dark:text-slate-300 transition-colors"
                    >
                      <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200">
                        {item.userName}
                      </td>
                      <td className="px-6 py-4">
                        {new Date(item.dob).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-semibold text-brand-600 dark:text-brand-400">
                        {item.zodiac}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <GemstoneSVG name={item.gemstoneId?.name || 'Ruby'} className="w-6 h-6" />
                          <span>{item.gemstoneId?.name || 'Unknown'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {item.gemstoneId?.planet || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-400">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => navigate(`/recommendation/${item._id}`)}
                          className="p-1.5 inline-flex items-center space-x-1 border border-brand-500/20 text-brand-600 dark:text-brand-400 hover:bg-brand-500/10 rounded-xl transition-all text-xs font-bold"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile List View */}
            <div className="block md:hidden divide-y divide-slate-100 dark:divide-slate-800/60">
              {history.map((item) => (
                <div
                  key={item._id}
                  onClick={() => navigate(`/recommendation/${item._id}`)}
                  className="p-4 flex items-center justify-between hover:bg-slate-50/50 dark:hover:bg-slate-900/20 active:bg-slate-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <GemstoneSVG name={item.gemstoneId?.name || 'Ruby'} className="w-10 h-10" />
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-200">
                        {item.userName}
                      </h4>
                      <p className="text-xs text-slate-400 dark:text-slate-550 mt-0.5">
                        Zodiac: <span className="font-semibold text-brand-600 dark:text-brand-400">{item.zodiac}</span>
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Gem: {item.gemstoneId?.name || 'Unknown'} | {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendationHistory;
