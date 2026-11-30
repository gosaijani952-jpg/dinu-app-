import React from 'react';
import { motion } from 'framer-motion';

export interface MacDockProps {
  activeApp?: 'finder' | 'whatsapp' | 'drive' | 'nle' | 'none';
  className?: string;
}

export const MacDock: React.FC<MacDockProps> = ({
  activeApp = 'finder',
  className = '',
}) => {
  return (
    <div
      className={`flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-white/[0.08] backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.25)] select-none pointer-events-auto ${className}`}
    >
      {/* 1. Finder */}
      <motion.div
        whileHover={{ scale: 1.15, y: -4 }}
        className="flex flex-col items-center relative group cursor-pointer"
      >
        <div className="w-10 h-10 rounded-[10px] bg-gradient-to-b from-[#2E9FFF] to-[#0062D2] flex items-center justify-center shadow-md overflow-hidden border border-white/30">
          {/* Classic Finder Two-Face Vector */}
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <path
              d="M16 4C9.37 4 4 9.37 4 16C4 22.63 9.37 28 16 28C22.63 28 28 22.63 28 16C28 9.37 22.63 4 16 4Z"
              fill="#007AFF"
            />
            <path
              d="M16 4C22.63 4 28 9.37 28 16C28 22.63 22.63 28 16 28V4Z"
              fill="#5AC8FA"
            />
            {/* Smile line */}
            <path
              d="M9 19C11 23 21 23 23 19"
              stroke="#002D62"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Eyes */}
            <circle cx="11" cy="13" r="2" fill="#002D62" />
            <circle cx="21" cy="13" r="2" fill="#002D62" />
            {/* Nose line */}
            <path
              d="M16 11V18L13 18"
              stroke="#002D62"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {/* Active running dot */}
        <span
          className={`w-1 h-1 rounded-full mt-1 ${
            activeApp === 'finder' ? 'bg-white shadow-[0_0_4px_white]' : 'bg-transparent'
          }`}
        />
      </motion.div>

      {/* 2. WhatsApp */}
      <motion.div
        whileHover={{ scale: 1.15, y: -4 }}
        className="flex flex-col items-center relative group cursor-pointer"
      >
        <div className="w-10 h-10 rounded-[10px] bg-[#25D366] flex items-center justify-center shadow-md overflow-hidden border border-white/30">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.38 5.07L2 22l5.09-1.34C8.54 21.51 10.22 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm4.59 13.22c-.19.54-.94.98-1.5 1.1-.38.08-.88.14-2.55-.55-2.14-.89-3.52-3.05-3.63-3.2-.1-.14-.87-1.17-.87-2.23s.54-1.58.76-1.81c.18-.19.47-.27.74-.27.09 0 .17 0 .24.01.22.01.33.02.47.36.18.43.61 1.49.66 1.6.06.11.11.25.03.4-.07.15-.13.22-.24.34-.11.12-.21.21-.32.35-.12.13-.24.27-.1.51.14.24.62 1.03 1.33 1.66.91.81 1.66 1.07 1.93 1.18.22.09.44.07.6-.11.2-.23.46-.59.71-.94.18-.25.4-.22.63-.13.24.08 1.52.72 1.78.85.26.13.43.19.49.3.06.11.06.64-.13 1.18z" />
          </svg>
        </div>
        <span
          className={`w-1 h-1 rounded-full mt-1 ${
            activeApp === 'whatsapp' ? 'bg-white shadow-[0_0_4px_white]' : 'bg-transparent'
          }`}
        />
      </motion.div>

      {/* 3. Google Drive */}
      <motion.div
        whileHover={{ scale: 1.15, y: -4 }}
        className="flex flex-col items-center relative group cursor-pointer"
      >
        <div className="w-10 h-10 rounded-[10px] bg-[#1E1F20] flex items-center justify-center shadow-md overflow-hidden border border-white/25 p-1.5">
          <svg width="24" height="22" viewBox="0 0 87.3 78" fill="none">
            <path d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5z" fill="#0066DA" />
            <path d="M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44C.4 49.9 0 51.45 0 53h27.5z" fill="#00AC47" />
            <path d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 10.1z" fill="#EA4335" />
            <path d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.95 0H34.35c-1.55 0-3.1.4-4.45 1.2z" fill="#00832D" />
            <path d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.45 1.2h50.9c1.55 0 3.1-.4 4.45-1.2z" fill="#2684FC" />
            <path d="M73.4 26.5l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.5c0-1.55-.4-3.1-1.2-4.5z" fill="#FFBA00" />
          </svg>
        </div>
        <span
          className={`w-1 h-1 rounded-full mt-1 ${
            activeApp === 'drive' ? 'bg-white shadow-[0_0_4px_white]' : 'bg-transparent'
          }`}
        />
      </motion.div>

      {/* Divider */}
      <div className="w-[1px] h-7 bg-white/15 my-auto" />

      {/* 4. DaVinci / Premiere NLE Editor */}
      <motion.div
        whileHover={{ scale: 1.15, y: -4 }}
        className="flex flex-col items-center relative group cursor-pointer"
      >
        <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#8B5CF6] via-[#6D28D9] to-[#4C1D95] flex items-center justify-center shadow-md overflow-hidden border border-white/30 text-white font-bold font-mono text-[13px]">
          Pr
        </div>
        <span
          className={`w-1 h-1 rounded-full mt-1 ${
            activeApp === 'nle' ? 'bg-white shadow-[0_0_4px_white]' : 'bg-transparent'
          }`}
        />
      </motion.div>

      {/* 5. Terminal */}
      <motion.div
        whileHover={{ scale: 1.15, y: -4 }}
        className="flex flex-col items-center relative group cursor-pointer"
      >
        <div className="w-10 h-10 rounded-[10px] bg-[#1E1E24] border border-white/20 flex flex-col items-center justify-center shadow-md p-2 font-mono text-[9px] text-[#34A853]">
          <div className="w-full flex items-center gap-1">
            <span className="text-white/40">&gt;_</span>
            <span className="w-1.5 h-2 bg-[#34A853] animate-pulse" />
          </div>
        </div>
        <span className="w-1 h-1 rounded-full mt-1 bg-transparent" />
      </motion.div>

      {/* 6. Trash */}
      <div className="w-[1px] h-7 bg-white/15 my-auto" />
      <motion.div
        whileHover={{ scale: 1.15, y: -4 }}
        className="flex flex-col items-center relative group cursor-pointer"
      >
        <div className="w-10 h-10 rounded-[10px] bg-white/10 flex items-center justify-center shadow-md border border-white/20 text-white/50">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </div>
        <span className="w-1 h-1 rounded-full mt-1 bg-transparent" />
      </motion.div>
    </div>
  );
};
