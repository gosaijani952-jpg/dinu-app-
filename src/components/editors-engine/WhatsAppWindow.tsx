import React from 'react';
import { motion } from 'framer-motion';
import { MacTrafficLights } from './MacTrafficLights';

export interface WhatsAppWindowProps {
  visible: boolean;
  isLinkHovered?: boolean;
  onLinkClick?: () => void;
  className?: string;
}

export const WhatsAppWindow: React.FC<WhatsAppWindowProps> = ({
  visible,
  isLinkHovered = false,
  onLinkClick,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ scale: 0.92, opacity: 0, y: 15 }}
      animate={{
        scale: visible ? 1 : 0.92,
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 15,
      }}
      transition={{
        type: 'spring',
        stiffness: 240,
        damping: 24,
      }}
      className={`w-[480px] h-[360px] rounded-2xl overflow-hidden flex flex-col relative select-none ${className}`}
      style={{
        background: 'rgba(24, 24, 28, 0.92)',
        backdropFilter: 'blur(36px)',
        WebkitBackdropFilter: 'blur(36px)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow:
          '0 30px 90px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
      }}
    >
      {/* Window Titlebar */}
      <div className="h-11 px-4 flex items-center justify-between border-b border-white/[0.08] bg-black/20 shrink-0">
        <div className="flex items-center gap-3">
          <MacTrafficLights />
          <div className="h-4 w-[1px] bg-white/10 mx-1" />
          {/* Contact Details */}
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80"
                alt="Alex Rivera"
                className="w-7 h-7 rounded-full object-cover border border-white/20"
              />
              <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#34A853] ring-1 ring-[#18181C]" />
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] font-medium text-white leading-tight">
                Alex Rivera
              </span>
              <span className="text-[9.5px] text-[#34A853] font-medium leading-tight">
                Online
              </span>
            </div>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-3 text-white/50">
          <button type="button" className="hover:text-white transition-colors" title="Audio Call">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </button>
          <button type="button" className="hover:text-white transition-colors" title="Video Call">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
          </button>
          <button type="button" className="hover:text-white transition-colors" title="Search">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </div>

      {/* Chat Area with WhatsApp Dark Pattern Background */}
      <div className="flex-1 p-4 flex flex-col justify-end gap-3 overflow-hidden bg-gradient-to-b from-[#121118]/80 to-[#181720]/90">
        {/* Date Pill */}
        <div className="flex justify-center my-1">
          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[10px] font-mono text-white/50 border border-white/[0.05]">
            Today
          </span>
        </div>

        {/* Received Message Bubble */}
        <div className="max-w-[390px] self-start rounded-2xl rounded-tl-sm p-3.5 bg-[#1F1E29] border border-white/[0.12] shadow-lg flex flex-col gap-2.5">
          <p className="text-[13px] text-white/95 leading-relaxed">
            Dropped the 4K raw files on GDrive. Let&apos;s cook 🔥
          </p>

          {/* Embedded Clickable Google Drive Card */}
          <motion.div
            onClick={onLinkClick}
            animate={{
              borderColor: isLinkHovered
                ? 'rgba(138, 180, 248, 0.8)'
                : 'rgba(255, 255, 255, 0.12)',
              backgroundColor: isLinkHovered
                ? 'rgba(26, 32, 44, 0.95)'
                : 'rgba(21, 20, 29, 0.85)',
              scale: isLinkHovered ? 1.015 : 1.0,
            }}
            transition={{ duration: 0.15 }}
            className="rounded-xl p-3 border cursor-pointer relative overflow-hidden flex items-center gap-3 shadow-inner"
          >
            {/* Google Drive Logo */}
            <div className="w-10 h-10 rounded-lg bg-[#1E1F20] flex items-center justify-center shrink-0 border border-white/10 shadow-sm">
              <svg width="22" height="20" viewBox="0 0 87.3 78" fill="none">
                <path d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5z" fill="#0066DA" />
                <path d="M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44C.4 49.9 0 51.45 0 53h27.5z" fill="#00AC47" />
                <path d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 10.1z" fill="#EA4335" />
                <path d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.95 0H34.35c-1.55 0-3.1.4-4.45 1.2z" fill="#00832D" />
                <path d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.45 1.2h50.9c1.55 0 3.1-.4 4.45-1.2z" fill="#2684FC" />
                <path d="M73.4 26.5l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.5c0-1.55-.4-3.1-1.2-4.5z" fill="#FFBA00" />
              </svg>
            </div>

            {/* File Info */}
            <div className="flex-1 min-w-0">
              <div className="text-[12.5px] font-semibold text-[#8AB4F8] truncate flex items-center gap-1.5">
                <span>Project_Raw_Footage_4K.zip</span>
              </div>
              <div className="text-[10px] text-white/50 font-mono flex items-center gap-1.5 mt-0.5">
                <span>drive.google.com/project-raw-4k</span>
                <span>•</span>
                <span className="text-[#34A853] font-semibold">4.82 GB</span>
              </div>
            </div>

            {/* Download arrow icon badge */}
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                isLinkHovered ? 'bg-[#8AB4F8] text-[#131314]' : 'bg-white/10 text-white/70'
              }`}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
            </div>
          </motion.div>

          <div className="self-end text-[9.5px] font-mono text-white/35 mt-0.5">
            1:14 PM • Read
          </div>
        </div>
      </div>

      {/* Input Field Bar */}
      <div className="h-12 px-3 border-t border-white/[0.08] bg-black/30 flex items-center gap-2 shrink-0">
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white/40">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
          </svg>
        </div>
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white/40">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
          </svg>
        </div>
        <div className="flex-1 h-8 rounded-full bg-white/[0.08] px-3.5 flex items-center text-[12px] text-white/40">
          Type a message...
        </div>
        <div className="w-7 h-7 rounded-full bg-[#25D366] text-black flex items-center justify-center">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
};
