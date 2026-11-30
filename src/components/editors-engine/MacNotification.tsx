import React from 'react';
import { motion } from 'framer-motion';

export interface MacNotificationProps {
  visible: boolean;
  onClick?: () => void;
  isHovered?: boolean;
}

export const MacNotification: React.FC<MacNotificationProps> = ({
  visible,
  onClick,
  isHovered = false,
}) => {
  return (
    <motion.div
      initial={{ x: 120, opacity: 0 }}
      animate={{
        x: visible ? 0 : 140,
        opacity: visible ? 1 : 0,
        scale: isHovered ? 1.02 : 1.0,
      }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 24,
      }}
      onClick={onClick}
      className="w-[340px] h-[78px] rounded-2xl p-3 flex items-center gap-3 relative cursor-pointer select-none"
      style={{
        background: 'rgba(24, 24, 28, 0.88)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow:
          '0 20px 50px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.18)',
      }}
    >
      {/* WhatsApp App Icon */}
      <div className="relative w-11 h-11 shrink-0 rounded-[11px] bg-[#25D366] flex items-center justify-center shadow-md overflow-hidden border border-white/20">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-white drop-shadow-sm"
        >
          <path
            d="M12 2C6.48 2 2 6.48 2 12C2 13.85 2.5 15.58 3.38 17.07L2 22L7.09 20.66C8.54 21.51 10.22 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM16.59 15.22C16.4 15.76 15.65 16.2 15.09 16.32C14.71 16.4 14.21 16.46 12.54 15.77C10.4 14.88 9.02 12.72 8.91 12.57C8.81 12.43 8.04 11.4 8.04 10.34C8.04 9.28 8.58 8.76 8.8 8.53C8.98 8.34 9.27 8.26 9.54 8.26C9.63 8.26 9.71 8.26 9.78 8.27C10 8.28 10.11 8.29 10.25 8.63C10.43 9.06 10.86 10.12 10.91 10.23C10.97 10.34 11.02 10.48 10.94 10.63C10.87 10.78 10.81 10.85 10.7 10.97C10.59 11.09 10.49 11.18 10.38 11.32C10.26 11.45 10.14 11.59 10.28 11.83C10.42 12.07 10.9 12.86 11.61 13.49C12.52 14.3 13.27 14.56 13.54 14.67C13.76 14.76 13.98 14.74 14.14 14.56C14.34 14.33 14.6 13.97 14.85 13.62C15.03 13.37 15.25 13.4 15.48 13.49C15.72 13.57 17 14.21 17.26 14.34C17.52 14.47 17.69 14.53 17.75 14.64C17.81 14.75 17.81 15.28 16.59 15.22Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Text Content */}
      <div className="flex-1 min-w-0 pr-1">
        <div className="flex items-center justify-between mb-0.5">
          <span className="text-[12.5px] font-semibold text-white tracking-[-0.01em] truncate">
            Alex Rivera (Client)
          </span>
          <span className="text-[10.5px] font-mono text-white/45 shrink-0 ml-2">
            now
          </span>
        </div>
        <p className="text-[11.5px] text-white/75 leading-tight line-clamp-2">
          Dropped the 4K raw files on GDrive. Let&apos;s cook 🔥
        </p>
      </div>

      {/* macOS Close / Options Indicator on Hover */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center text-white/60 text-[9px]">
          ×
        </div>
      </div>
    </motion.div>
  );
};
