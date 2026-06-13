import React from 'react';
import { Heart, Compass, AlertCircle } from 'lucide-react';
import GemstoneSVG from './GemstoneSVG';

const GemstoneCard = ({ gemstone, isFavorite, onToggleFavorite, onViewDetails }) => {
  return (
    <div className="relative group flex flex-col justify-between overflow-hidden rounded-2xl bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 p-5 shadow-glass-light dark:shadow-glass-dark transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Background decoration flares */}
      <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-brand-500/5 blur-2xl group-hover:bg-brand-500/10 transition-colors" />

      {/* Gemstone Render & Stats */}
      <div>
        <div className="relative flex items-center justify-center p-6 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100/50 dark:border-slate-800/40 overflow-hidden">
          <GemstoneSVG name={gemstone.name} className="w-24 h-24 animate-astral-glow" />
          <span className="absolute bottom-2.5 right-2.5 text-[10px] tracking-wide font-bold uppercase px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 text-slate-500 border border-slate-200/40 dark:border-slate-700/40">
            {gemstone.planet}
          </span>
        </div>

        {/* Info Blocks */}
        <div className="mt-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {gemstone.name}
              </h3>
              <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mt-0.5 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5" />
                <span>Zodiac: {gemstone.zodiac}</span>
              </p>
            </div>

            {/* Favorite toggle action */}
            {onToggleFavorite && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(gemstone._id);
                }}
                className={`p-2 rounded-xl border transition-all duration-200 ${
                  isFavorite
                    ? 'bg-red-500/10 border-red-200 dark:border-red-950 text-red-500'
                    : 'border-slate-200/60 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900/40'
                }`}
                title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500' : ''}`} />
              </button>
            )}
          </div>

          {/* Benefits Bullet Tags */}
          <div className="mt-3.5 space-y-1.5">
            {gemstone.benefits.slice(0, 2).map((benefit, idx) => (
              <div key={idx} className="flex items-start space-x-1.5 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-400 dark:bg-brand-500 mt-1.5 flex-shrink-0" />
                <span className="line-clamp-1">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card Button footer */}
      {onViewDetails && (
        <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/60">
          <button
            onClick={() => onViewDetails(gemstone)}
            className="w-full text-center py-2 text-xs font-bold text-slate-600 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 bg-slate-50 hover:bg-brand-500/5 dark:bg-slate-900/60 dark:hover:bg-brand-500/10 rounded-xl transition-all"
          >
            Explore Gemstone details
          </button>
        </div>
      )}
    </div>
  );
};

export default GemstoneCard;
