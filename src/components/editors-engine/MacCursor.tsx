import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface MacCursorProps {
  x: number;
  y: number;
  isClicking?: boolean;
  isHovering?: boolean;
  clickRippleKey?: number;
  label?: string;
  visible?: boolean;
}

export const MacCursor: React.FC<MacCursorProps> = ({
  x,
  y,
  isClicking = false,
  clickRippleKey = 0,
  label,
  visible = true,
}) => {
  if (!visible) return null;

  return (
    <div
      className="pointer-events-none absolute z-[9999]"
      style={{
        left: 0,
        top: 0,
        transform: `translate3d(${x}px, ${y}px, 0)`,
        transition: 'none',
      }}
    >
      {/* Click Ripple Wave */}
      <AnimatePresence>
        {clickRippleKey > 0 && (
          <motion.div
            key={clickRippleKey}
            initial={{ scale: 0.4, opacity: 0.9 }}
            animate={{ scale: 2.6, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -top-[14px] -left-[14px] w-7 h-7 rounded-full border-2 border-white/90 bg-white/15 pointer-events-none shadow-[0_0_12px_rgba(255,255,255,0.6)]"
          />
        )}
      </AnimatePresence>

      {/* Realistic macOS Pointer Arrow */}
      <motion.div
        animate={{
          scale: isClicking ? 0.85 : 1.0,
        }}
        transition={{
          duration: 0.1,
          ease: 'easeOut',
        }}
        className="relative origin-top-left"
      >
        <svg
          width="24"
          height="28"
          viewBox="0 0 24 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_2px_7px_rgba(0,0,0,0.65)]"
        >
          {/* Outer 1.5px White Stroke via SVG path */}
          <path
            d="M1.5 2V21.5L6.5 16.8L10.2 24.5L13.8 22.8L10.1 15.2L16.8 15.2L1.5 2Z"
            fill="#000000"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {/* Subtle interior gradient reflection */}
          <path
            d="M3 5V18.2L6.8 14.8L9.8 21.2L11.5 20.4L8.5 14L13.8 14L3 5Z"
            fill="#111113"
          />
        </svg>

        {/* Optional floating action label tooltip (e.g., 'Click', 'Drag', 'Open') */}
        {label && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute left-6 top-5 px-2.5 py-1 rounded-md bg-[#0F0D17]/90 border border-white/20 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-white shadow-xl whitespace-nowrap"
          >
            {label}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
