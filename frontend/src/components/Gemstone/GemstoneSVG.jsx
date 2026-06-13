import React from 'react';

const GemstoneSVG = ({ name = '', className = 'w-24 h-24' }) => {
  const gem = name.toLowerCase();

  // Define details for each gemstone type (gradients, shapes)
  const getGemStyle = () => {
    if (gem.includes('ruby')) {
      return {
        gradientStart: '#ef4444',
        gradientEnd: '#991b1b',
        glow: 'rgba(239, 68, 68, 0.5)',
        type: 'crystal',
      };
    } else if (gem.includes('emerald')) {
      return {
        gradientStart: '#10b981',
        gradientEnd: '#065f46',
        glow: 'rgba(16, 185, 129, 0.5)',
        type: 'emerald-cut',
      };
    } else if (gem.includes('pearl')) {
      return {
        gradientStart: '#f8fafc',
        gradientEnd: '#cbd5e1',
        glow: 'rgba(203, 213, 225, 0.4)',
        type: 'sphere',
      };
    } else if (gem.includes('moonstone')) {
      return {
        gradientStart: '#e0f2fe',
        gradientEnd: '#7dd3fc',
        glow: 'rgba(125, 211, 252, 0.5)',
        type: 'oval',
      };
    } else if (gem.includes('diamond')) {
      return {
        gradientStart: '#e2e8f0',
        gradientEnd: '#94a3b8',
        glow: 'rgba(226, 232, 240, 0.6)',
        type: 'diamond-cut',
      };
    } else if (gem.includes('coral')) {
      return {
        gradientStart: '#f97316',
        gradientEnd: '#c2410c',
        glow: 'rgba(249, 115, 22, 0.5)',
        type: 'cabochon',
      };
    } else if (gem.includes('yellow sapphire')) {
      return {
        gradientStart: '#fbbf24',
        gradientEnd: '#b45309',
        glow: 'rgba(251, 191, 36, 0.5)',
        type: 'crystal',
      };
    } else if (gem.includes('blue sapphire')) {
      return {
        gradientStart: '#3b82f6',
        gradientEnd: '#1e3a8a',
        glow: 'rgba(59, 130, 246, 0.5)',
        type: 'crystal',
      };
    } else if (gem.includes('amethyst')) {
      return {
        gradientStart: '#a855f7',
        gradientEnd: '#581c87',
        glow: 'rgba(168, 85, 247, 0.5)',
        type: 'crystal',
      };
    } else {
      // Default fallback gemstone (Teal crystal)
      return {
        gradientStart: '#14b8a6',
        gradientEnd: '#115e59',
        glow: 'rgba(20, 184, 166, 0.5)',
        type: 'crystal',
      };
    }
  };

  const style = getGemStyle();
  const filterId = `glow-${gem.replace(/\s+/g, '-')}`;
  const gradId = `grad-${gem.replace(/\s+/g, '-')}`;

  // Renders different SVG paths based on the cut type of the gemstone
  const renderPaths = () => {
    switch (style.type) {
      case 'sphere': // Pearl
        return (
          <>
            <circle cx="50" cy="50" r="35" fill={`url(#${gradId})`} filter={`url(#${filterId})`} />
            <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
            {/* Soft high glint */}
            <ellipse cx="38" cy="32" rx="10" ry="6" fill="rgba(255,255,255,0.4)" transform="rotate(-30 38 32)" />
            <circle cx="34" cy="28" r="3" fill="rgba(255,255,255,0.7)" />
          </>
        );
      case 'oval': // Moonstone
        return (
          <>
            <ellipse cx="50" cy="50" rx="38" ry="26" fill={`url(#${gradId})`} filter={`url(#${filterId})`} transform="rotate(-15 50 50)" />
            <ellipse cx="50" cy="50" rx="35" ry="23" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" transform="rotate(-15 50 50)" />
            {/* Opalescent shimmer */}
            <path d="M 30 40 Q 50 25 70 40 Q 50 45 30 40" fill="rgba(255,255,255,0.25)" />
            <ellipse cx="38" cy="35" rx="7" ry="3" fill="rgba(255,255,255,0.5)" transform="rotate(-20 38 35)" />
          </>
        );
      case 'cabochon': // Coral
        return (
          <>
            <path d="M 20 60 C 20 30, 35 15, 50 15 C 65 15, 80 30, 80 60 C 80 75, 65 80, 50 80 C 35 80, 20 75, 20 60 Z" fill={`url(#${gradId})`} filter={`url(#${filterId})`} />
            <path d="M 24 58 C 24 34, 36 20, 50 20 C 64 20, 76 34, 76 58" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <ellipse cx="42" cy="35" rx="5" ry="12" fill="rgba(255,255,255,0.35)" transform="rotate(-25 42 35)" />
          </>
        );
      case 'emerald-cut': // Emerald
        return (
          <>
            {/* Outer border */}
            <polygon points="30,15 70,15 85,30 85,70 70,85 30,85 15,70 15,30" fill={`url(#${gradId})`} filter={`url(#${filterId})`} />
            {/* Inner facet rings */}
            <polygon points="33,20 67,20 80,33 80,67 67,80 33,80 20,67 20,33" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            <polygon points="38,28 62,28 72,38 72,62 62,72 38,72 28,62 28,38" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <polygon points="40,32 60,32 68,40 68,60 60,68 40,68 32,60 32,40" fill="rgba(255,255,255,0.1)" />
            {/* Highlight lines */}
            <line x1="30" y1="15" x2="33" y2="20" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <line x1="70" y1="15" x2="67" y2="20" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <line x1="85" y1="30" x2="80" y2="33" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <line x1="85" y1="70" x2="80" y2="67" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <line x1="70" y1="85" x2="67" y2="80" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <line x1="30" y1="85" x2="33" y2="80" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <line x1="15" y1="70" x2="20" y2="67" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <line x1="15" y1="30" x2="20" y2="33" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          </>
        );
      case 'diamond-cut': // Diamond
        return (
          <>
            {/* Diamond shape */}
            <polygon points="50,12 82,35 70,85 30,85 18,35" fill={`url(#${gradId})`} filter={`url(#${filterId})`} />
            <polygon points="50,15 78,36 68,81 32,81 22,36" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
            {/* Facet details */}
            <line x1="50" y1="12" x2="50" y2="85" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            <line x1="18" y1="35" x2="82" y2="35" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            <line x1="50" y1="35" x2="30" y2="85" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            <line x1="50" y1="35" x2="70" y2="85" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            <line x1="50" y1="12" x2="32" y2="35" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            <line x1="50" y1="12" x2="68" y2="35" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            {/* Top sparkle highlight */}
            <circle cx="38" cy="28" r="2.5" fill="white" />
            <polygon points="58,22 62,25 59,28 55,25" fill="rgba(255,255,255,0.6)" />
          </>
        );
      case 'crystal': // Default Crystal (Ruby, Sapphire, Amethyst, Yellow Sapphire)
      default:
        return (
          <>
            {/* Double pointed crystal cluster */}
            <g filter={`url(#${filterId})`}>
              {/* Back smaller crystal */}
              <polygon points="35,35 48,22 55,30 48,78 30,70" fill={`url(#${gradId})`} opacity="0.75" />
              {/* Main front crystal */}
              <polygon points="50,15 70,30 65,75 42,85 35,50" fill={`url(#${gradId})`} />
            </g>
            {/* Inner facet reflections */}
            <polygon points="50,15 52,38 42,85" fill="rgba(255, 255, 255, 0.2)" />
            <polygon points="50,15 70,30 52,38" fill="rgba(255, 255, 255, 0.1)" />
            <line x1="50" y1="15" x2="52" y2="38" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <line x1="52" y1="38" x2="42" y2="85" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <line x1="52" y1="38" x2="65" y2="75" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="35" y1="50" x2="52" y2="38" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
          </>
        );
    }
  };

  return (
    <svg viewBox="0 0 100 100" className={`${className} select-none`}>
      <defs>
        {/* Glow filter */}
        <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* 3D Gradient */}
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={style.gradientStart} />
          <stop offset="100%" stopColor={style.gradientEnd} />
        </linearGradient>
      </defs>

      {/* Decorative background glow radial flare */}
      <circle cx="50" cy="55" r="30" fill={style.glow} opacity="0.25" filter="blur(8px)" />

      {renderPaths()}
    </svg>
  );
};

export default GemstoneSVG;
