import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Users, Sparkles, Gem, BarChart2, TrendingUp, HelpCircle } from 'lucide-react';
import Spinner from '../../components/Common/Spinner';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const COLORS = [
  '#0f766e', // Teal
  '#b45309', // Amber
  '#3b82f6', // Blue
  '#a855f7', // Purple
  '#f43f5e', // Rose
  '#10b981', // Emerald
  '#f59e0b', // Yellow
  '#ec4899', // Pink
  '#6366f1', // Indigo
  '#14b8a6', // Turquoise
];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      if (res.data.success) {
        setStats(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching admin statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  const { summary, recommendationsByZodiac = [], topGemstones = [] } = stats || {};

  // Formatter for Zodiac data
  const zodiacData = recommendationsByZodiac.map((item) => ({
    name: item._id || 'Unknown',
    Queries: item.count,
  }));

  // Formatter for Gemstone chart
  const gemstoneData = topGemstones.map((item) => ({
    name: item.name,
    Recommendations: item.count,
  }));

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {/* Total Users */}
        <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              Registered Clients
            </span>
            <span className="text-3xl font-extrabold text-slate-805 dark:text-slate-100 mt-1 block">
              {summary?.totalUsers || 0}
            </span>
          </div>
          <div className="p-4 bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-2xl">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Total Recommendations */}
        <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              Total Recommendations
            </span>
            <span className="text-3xl font-extrabold text-slate-805 dark:text-slate-100 mt-1 block">
              {summary?.totalRecommendations || 0}
            </span>
          </div>
          <div className="p-4 bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-2xl">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        {/* Total Gemstones */}
        <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              Gemstone Catalog
            </span>
            <span className="text-3xl font-extrabold text-slate-805 dark:text-slate-100 mt-1 block">
              {summary?.totalGemstones || 0}
            </span>
          </div>
          <div className="p-4 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-2xl">
            <Gem className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recommendation by Zodiac Sign */}
        <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-6">
            <BarChart2 className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <span>Recommendations by Zodiac Sign</span>
          </h3>

          <div className="h-80 w-full text-xs">
            {zodiacData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-400">
                No recommendation data collected yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={zodiacData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(226, 232, 240, 0.08)" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(21, 28, 44, 0.9)',
                      border: 'none',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                  <Bar dataKey="Queries" fill="#0f766e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Gemstone Popularity */}
        <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <span>Popular Recommended Gemstones</span>
          </h3>

          <div className="h-80 w-full text-xs">
            {gemstoneData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-400">
                No gemstone metrics found.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={gemstoneData}
                    cx="50%"
                    cy="45%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={3}
                    dataKey="Recommendations"
                  >
                    {gemstoneData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(21, 28, 44, 0.9)',
                      border: 'none',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                  <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
