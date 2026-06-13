import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Heart, Compass, BookOpen, Sparkles, X } from 'lucide-react';
import Spinner from '../../components/Common/Spinner';
import Toast from '../../components/Common/Toast';
import GemstoneCard from '../../components/Gemstone/GemstoneCard';
import GemstoneSVG from '../../components/Gemstone/GemstoneSVG';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGemstone, setSelectedGemstone] = useState(null);
  const [toast, setToast] = useState(null);

  const loadFavorites = async () => {
    try {
      const res = await api.get('/recommendations/favorites');
      if (res.data.success) {
        setFavorites(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching favorites:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleToggleFavorite = async (gemstoneId) => {
    try {
      const res = await api.post('/recommendations/favorites/toggle', { gemstoneId });
      if (res.data.success) {
        // Since we are on the favorites page, we remove it from the list if unfavorited
        setFavorites(favorites.filter((f) => f._id !== gemstoneId));
        setToast({ message: 'Removed from favorites', type: 'success' });
      }
    } catch (err) {
      setToast({ message: 'Failed to modify favorites', type: 'error' });
    }
  };

  const handleViewDetails = (gemstone) => {
    setSelectedGemstone(gemstone);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Spinner size="lg" />
      </div>
    );
  }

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

      {/* Header card */}
      <div className="p-6 bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-3xl shadow-glass-light dark:shadow-glass-dark">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-red-500/10 text-red-500 rounded-2xl">
            <Heart className="w-6 h-6 fill-red-500" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
              My Saved Gemstones
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Browse your favorite astrological recommendations and their guidelines.
            </p>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-16 text-slate-400 dark:text-slate-500 text-sm">
            <p>You have no saved gemstones yet.</p>
            <p className="text-xs mt-1">Mark gemstones as favorite on your recommendation result pages.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
            {favorites.map((gemstone) => (
              <GemstoneCard
                key={gemstone._id}
                gemstone={gemstone}
                isFavorite={true}
                onToggleFavorite={handleToggleFavorite}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        )}
      </div>

      {/* Gemstone Details Modal overlay */}
      {selectedGemstone && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setSelectedGemstone(null)}
          />

          {/* Modal Container */}
          <div className="fixed inset-x-4 top-[10%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-50 bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl shadow-2xl p-6 overflow-y-auto max-h-[80vh] animate-fadeIn">
            {/* Header info */}
            <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800/80 pb-4">
              <div className="flex items-center space-x-3">
                <GemstoneSVG name={selectedGemstone.name} className="w-12 h-12" />
                <div>
                  <h3 className="text-xl font-bold text-slate-805 dark:text-slate-100">
                    {selectedGemstone.name}
                  </h3>
                  <p className="text-xs font-semibold text-brand-650 dark:text-brand-400 uppercase tracking-wide">
                    Ruled by {selectedGemstone.planet} | Suitable for {selectedGemstone.zodiac}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedGemstone(null)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="mt-5 space-y-5">
              {/* Benefits */}
              <div>
                <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm flex items-center gap-1.5 mb-2.5">
                  <Sparkles className="w-4 h-4 text-brand-500" />
                  <span>Astrological Benefits</span>
                </h4>
                <ul className="space-y-2">
                  {selectedGemstone.benefits.map((b, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-xs text-slate-600 dark:text-slate-350">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5 flex-shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Wearing instructions */}
              <div className="border-t border-slate-100 dark:border-slate-805 pt-4">
                <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm flex items-center gap-1.5 mb-2">
                  <BookOpen className="w-4 h-4 text-brand-500" />
                  <span>Wearing Instructions</span>
                </h4>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-355 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-100 dark:border-slate-800/40">
                  {selectedGemstone.instructions}
                </p>
              </div>
            </div>

            {/* Close footer */}
            <div className="mt-6 border-t border-slate-105 dark:border-slate-800/80 pt-4 flex justify-end">
              <button
                onClick={() => setSelectedGemstone(null)}
                className="btn-secondary text-xs py-2 px-4 rounded-xl"
              >
                Close details
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Favorites;
