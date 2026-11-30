import React from 'react';
import { motion } from 'framer-motion';

export interface MacFolderIconProps {
  label?: string;
  isTyping?: boolean;
  typedLength?: number;
  isSelected?: boolean;
  isDropTarget?: boolean;
  categoryIcon?: 'film' | 'audio' | 'storyboard' | 'render' | 'default';
  itemCount?: number;
  className?: string;
  size?: number; // default 84
}

export const MacFolderIcon: React.FC<MacFolderIconProps> = ({
  label = 'Untitled Folder',
  isTyping = false,
  typedLength,
  isSelected = false,
  isDropTarget = false,
  categoryIcon = 'default',
  itemCount,
  className = '',
  size = 84,
}) => {
  const displayedLabel = isTyping && typedLength !== undefined 
    ? label.slice(0, typedLength) 
    : label;

  return (
    <motion.div
      animate={{
        scale: isDropTarget ? 1.08 : 1.0,
      }}
      transition={{
        type: 'spring',
        stiffness: 350,
        damping: 20,
      }}
      className={`flex flex-col items-center select-none group relative ${className}`}
      style={{ width: `${size + 24}px` }}
    >
      {/* Subtle Drop Target Violet Bloom Glow */}
      {isDropTarget && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1.25 }}
          className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-[#007AFF]/35 via-[#7C3AED]/45 to-[#5AC8FA]/35 blur-xl pointer-events-none"
        />
      )}

      {/* 3D Tabbed Squircle macOS Folder Graphic */}
      <div
        className="relative"
        style={{ width: `${size}px`, height: `${size * 0.82}px` }}
      >
        <svg
          viewBox="0 0 100 82"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.55)]"
        >
          <defs>
            {/* Top Tab Gradient (#5AC8FA to #007AFF with subtle violet #7C3AED sheen) */}
            <linearGradient id="folderBackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5AC8FA" />
              <stop offset="55%" stopColor="#007AFF" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>

            {/* Front Flap Gradient */}
            <linearGradient id="folderFrontGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#4DB9F8" />
              <stop offset="15%" stopColor="#259BF6" />
              <stop offset="70%" stopColor="#006DE8" />
              <stop offset="100%" stopColor="#0051B3" />
            </linearGradient>

            {/* Specular Highlight Line */}
            <linearGradient id="specularGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.7)" />
              <stop offset="60%" stopColor="rgba(255,255,255,0.2)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.4)" />
            </linearGradient>

            {/* Inner Back Shadow */}
            <linearGradient id="innerPocketShadow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(0, 32, 96, 0.45)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>

          {/* 1. Folder Back Surface with Top-Left Tab */}
          <path
            d="M8 12C8 7.58172 11.5817 4 16 4H38C41.5 4 44.5 6.5 46.5 10L49 14.5C50.5 17 53.5 18.5 56.5 18.5H84C88.4183 18.5 92 22.0817 92 26.5V70C92 74.4183 88.4183 78 84 78H16C11.5817 78 8 74.4183 8 70V12Z"
            fill="url(#folderBackGrad)"
          />

          {/* 2. Paper Insert Peeking Inside Pocket */}
          <rect
            x="16"
            y="12"
            width="68"
            height="18"
            rx="3"
            fill="rgba(255, 255, 255, 0.22)"
          />

          {/* 3. Shadow Inside Pocket */}
          <rect
            x="10"
            y="20"
            width="80"
            height="12"
            fill="url(#innerPocketShadow)"
          />

          {/* 4. Folder Front Flap (3D Squircle with soft curvature) */}
          <path
            d="M6 25C6 20.5817 9.58172 17 14 17H86C90.4183 17 94 20.5817 94 25V70C94 74.4183 90.4183 78 86 78H14C9.58172 78 6 74.4183 6 70V25Z"
            fill="url(#folderFrontGrad)"
          />

          {/* 5. 1px Inner Specular Highlight Along Front Lip */}
          <path
            d="M7 25C7 21.134 10.134 18 14 18H86C89.866 18 93 21.134 93 25"
            stroke="url(#specularGrad)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* 6. Subtle Bottom Shadow Lip */}
          <path
            d="M8 76C12 77.5 88 77.5 92 76"
            stroke="rgba(0, 20, 60, 0.4)"
            strokeWidth="1.5"
          />

          {/* 7. Embossed Category Glyph in Center */}
          <g opacity="0.32" className="text-white">
            {categoryIcon === 'film' && (
              // Film Slate / Reel Icon
              <g transform="translate(41, 39)">
                <rect x="0" y="0" width="18" height="15" rx="2" stroke="white" strokeWidth="1.5" />
                <line x1="0" y1="4.5" x2="18" y2="4.5" stroke="white" strokeWidth="1.2" />
                <line x1="5" y1="0" x2="3.5" y2="4.5" stroke="white" strokeWidth="1.2" />
                <line x1="11" y1="0" x2="9.5" y2="4.5" stroke="white" strokeWidth="1.2" />
              </g>
            )}
            {categoryIcon === 'audio' && (
              // Sound Wave / Audio Waveform
              <g transform="translate(39, 40)">
                <line x1="3" y1="4" x2="3" y2="12" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="8" y1="1" x2="8" y2="15" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="13" y1="5" x2="13" y2="11" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="18" y1="2" x2="18" y2="14" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
              </g>
            )}
            {categoryIcon === 'storyboard' && (
              // Storyboard Grid
              <g transform="translate(41, 39)">
                <rect x="0" y="0" width="18" height="14" rx="2" stroke="white" strokeWidth="1.5" />
                <line x1="9" y1="0" x2="9" y2="14" stroke="white" strokeWidth="1.2" />
                <line x1="0" y1="7" x2="18" y2="7" stroke="white" strokeWidth="1.2" />
              </g>
            )}
            {categoryIcon === 'render' && (
              // Sparkle / Play Master Box
              <g transform="translate(42, 39)">
                <rect x="0" y="0" width="16" height="14" rx="2" stroke="white" strokeWidth="1.5" />
                <polygon points="6,4 12,7 6,10" fill="white" />
              </g>
            )}
            {categoryIcon === 'default' && (
              <circle cx="50" cy="46" r="3" fill="white" />
            )}
          </g>
        </svg>

        {/* Ingested Item Counter Badge */}
        {itemCount !== undefined && itemCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1.5 -right-1 px-1.5 py-0.5 rounded-full bg-[#0A84FF] text-white text-[9px] font-bold shadow-md border border-white/30"
          >
            {itemCount}
          </motion.div>
        )}
      </div>

      {/* macOS Label / Renaming Input Box */}
      <div className="mt-1 flex items-center justify-center max-w-full">
        {isSelected || isTyping ? (
          <div className="px-1.5 py-0.5 rounded bg-[#0A84FF] text-white text-[10.5px] font-medium leading-tight text-center shadow-sm max-w-[110px] truncate flex items-center justify-center">
            <span>{displayedLabel}</span>
            {isTyping && (
              <span className="w-0.5 h-3 bg-white ml-0.5 animate-pulse inline-block" />
            )}
          </div>
        ) : (
          <span className="text-[11px] font-normal text-white/90 leading-tight text-center drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] px-1 truncate max-w-[110px]">
            {label}
          </span>
        )}
      </div>
    </motion.div>
  );
};
