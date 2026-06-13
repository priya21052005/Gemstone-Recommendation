import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { User, Mail, Lock, Heart, History, Sparkles, Check, AlertCircle } from 'lucide-react';
import Spinner from '../../components/Common/Spinner';
import Toast from '../../components/Common/Toast';
import GemstoneSVG from '../../components/Gemstone/GemstoneSVG';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  // Profile Form State
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [toast, setToast] = useState(null);

  // Stats / Recent listings state
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);

  // Sync profile details on mount or user change
  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  // Load Dashboard Data
  const loadDashboardData = async () => {
    try {
      const [favsRes, histRes] = await Promise.all([
        api.get('/recommendations/favorites'),
        api.get('/recommendations/history'),
      ]);
      
      if (favsRes.data.success) {
        setFavorites(favsRes.data.data.slice(0, 3)); // show top 3
      }
      if (histRes.data.success) {
        setHistory(histRes.data.data.slice(0, 3)); // show top 3
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setDataLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileError('');

    if (!name || !email) {
      return setProfileError('Name and email are required');
    }

    if (password) {
      if (password.length < 6) {
        return setProfileError('New password must be at least 6 characters');
      }
      if (password !== confirmPassword) {
        return setProfileError('Passwords do not match');
      }
    }

    setProfileLoading(true);
    const payload = { name, email };
    if (password) {
      payload.password = password;
    }

    const result = await updateProfile(payload);
    setProfileLoading(false);

    if (result.success) {
      setToast({ message: 'Profile updated successfully!', type: 'success' });
      setPassword('');
      setConfirmPassword('');
    } else {
      setProfileError(result.message);
    }
  };

  const handleRemoveFavorite = async (gemstoneId) => {
    try {
      const res = await api.post('/recommendations/favorites/toggle', { gemstoneId });
      if (res.data.success) {
        setFavorites(favorites.filter((f) => f._id !== gemstoneId));
        setToast({ message: 'Removed from favorites', type: 'info' });
      }
    } catch (error) {
      setToast({ message: 'Failed to modify favorites', type: 'error' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Hero Welcome banner */}
      <div className="relative p-6 lg:p-8 rounded-3xl bg-gradient-to-tr from-brand-800 to-brand-600 text-white overflow-hidden shadow-lg shadow-brand-500/10">
        <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-white/5 blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-xl space-y-2">
          <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
            Greetings, {user?.name}!
          </h2>
          <p className="text-brand-100 text-sm lg:text-base">
            Explore your cosmic mineral blueprint. Fill in your details to discover the exact gemstone aligned with your ruling planets, or view your history and favorites below.
          </p>
          <div className="pt-2">
            <Link
              to="/recommend"
              className="inline-flex items-center space-x-2 bg-white text-brand-700 hover:bg-brand-50 font-bold px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-[0.98]"
            >
              <Sparkles className="w-4.5 h-4.5 text-brand-500" />
              <span>Get Gemstone Recommendation</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Grid Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Card & Password Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <User className="w-5 h-5 text-brand-500" />
              <span>Update Profile</span>
            </h3>

            {profileError && (
              <div className="flex items-center space-x-2 p-3 mt-4 text-xs rounded-xl bg-red-500/10 text-red-600 border border-red-500/10">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{profileError}</span>
              </div>
            )}

            <form onSubmit={handleProfileUpdate} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                  Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <User className="w-4.5 h-4.5" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800/80 my-4 pt-4" />

              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                  New Password (optional)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Lock className="w-4.5 h-4.5" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Lock className="w-4.5 h-4.5" />
                  </div>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={profileLoading}
                className="w-full flex items-center justify-center btn-primary text-sm py-2.5 rounded-xl font-bold mt-2"
              >
                {profileLoading ? <Spinner size="sm" color="white" /> : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>

        {/* Favorites and Recent History Lists */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Favorites List summary */}
          <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500" />
                <span>Favorite Gemstones</span>
              </h3>
              <Link to="/favorites" className="text-xs font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300">
                View all
              </Link>
            </div>

            {dataLoading ? (
              <div className="py-8"><Spinner /></div>
            ) : favorites.length === 0 ? (
              <div className="text-center py-8 text-slate-400 dark:text-slate-500 text-sm">
                <p>No favorites saved yet.</p>
                <p className="text-xs mt-1">Mark gemstones as favorite to show them here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                {favorites.map((gem) => (
                  <div key={gem._id} className="relative group p-4 border border-slate-100 dark:border-slate-800/80 hover:border-slate-200 rounded-2xl bg-slate-50/50 dark:bg-slate-900/40 text-center flex flex-col justify-between items-center transition-all">
                    <button
                      onClick={() => handleRemoveFavorite(gem._id)}
                      className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-500 transition-colors"
                      title="Remove"
                    >
                      <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                    </button>
                    <div className="flex justify-center p-3">
                      <GemstoneSVG name={gem.name} className="w-14 h-14" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{gem.name}</h4>
                      <p className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold uppercase mt-0.5">{gem.planet}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* History List summary */}
          <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <History className="w-5 h-5 text-brand-500" />
                <span>Recent Astro Queries</span>
              </h3>
              <Link to="/history" className="text-xs font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300">
                View history log
              </Link>
            </div>

            {dataLoading ? (
              <div className="py-8"><Spinner /></div>
            ) : history.length === 0 ? (
              <div className="text-center py-8 text-slate-400 dark:text-slate-500 text-sm">
                <p>No query history recorded.</p>
                <Link to="/recommend" className="text-brand-600 dark:text-brand-400 text-xs font-bold underline mt-1.5 block">
                  Find your recommended gemstone now
                </Link>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {history.map((item) => (
                  <div
                    key={item._id}
                    onClick={() => navigate(`/recommendation/${item._id}`)}
                    className="flex items-center justify-between p-4 border border-slate-100 dark:border-slate-850 bg-slate-50/30 dark:bg-slate-900/20 hover:bg-slate-50 dark:hover:bg-slate-900/60 rounded-2xl cursor-pointer transition-all"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="p-2.5 rounded-xl bg-brand-500/5 text-brand-600 dark:text-brand-400">
                        <GemstoneSVG name={item.gemstoneId?.name || 'Ruby'} className="w-8 h-8" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-700 dark:text-slate-200 text-sm">
                          {item.gemstoneId?.name || 'Unknown Gemstone'}
                        </h4>
                        <p className="text-xs text-slate-400 dark:text-slate-500">
                          Recommended for {item.userName} ({item.zodiac})
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
