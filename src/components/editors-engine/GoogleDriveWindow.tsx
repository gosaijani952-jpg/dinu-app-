import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MacTrafficLights } from './MacTrafficLights';

export interface GoogleDriveWindowProps {
  visible: boolean;
  downloadProgress: number; // 0 to 1
  isDownloadActive: boolean;
  isDownloadComplete: boolean;
  isDownloadBtnHovered?: boolean;
  isShowInFinderHovered?: boolean;
  onDownloadClick?: () => void;
  onShowInFinderClick?: () => void;
  className?: string;
}

export const GoogleDriveWindow: React.FC<GoogleDriveWindowProps> = ({
  visible,
  downloadProgress,
  isDownloadActive,
  isDownloadComplete,
  isDownloadBtnHovered = false,
  isShowInFinderHovered = false,
  onDownloadClick,
  onShowInFinderClick,
  className = '',
}) => {
  const currentMB = (downloadProgress * 4.82 * 1024).toFixed(0);
  const totalMB = (4.82 * 1024).toFixed(0);
  const currentSpeed = (downloadProgress * 184.2).toFixed(1);
  const percent = Math.min(100, Math.round(downloadProgress * 100));

  return (
    <motion.div
      initial={{ scale: 0.94, opacity: 0 }}
      animate={{
        scale: visible ? 1 : 0.94,
        opacity: visible ? 1 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 240,
        damping: 24,
      }}
      className={`w-[860px] h-[520px] rounded-2xl overflow-hidden flex flex-col relative select-none ${className}`}
      style={{
        background: '#131314',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow:
          '0 30px 90px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
      }}
    >
      {/* 1. App Top Chrome (macOS traffic lights + Search in Drive + User) */}
      <div className="h-14 px-4 flex items-center justify-between border-b border-white/[0.08] bg-[#1E1F20]/50 shrink-0">
        <div className="flex items-center gap-4">
          <MacTrafficLights />
          <div className="h-4 w-[1px] bg-white/10" />

          {/* Google Drive Logo & Title */}
          <div className="flex items-center gap-2">
            <svg width="22" height="20" viewBox="0 0 87.3 78" fill="none">
              <path d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5z" fill="#0066DA" />
              <path d="M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44C.4 49.9 0 51.45 0 53h27.5z" fill="#00AC47" />
              <path d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 10.1z" fill="#EA4335" />
              <path d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.95 0H34.35c-1.55 0-3.1.4-4.45 1.2z" fill="#00832D" />
              <path d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.45 1.2h50.9c1.55 0 3.1-.4 4.45-1.2z" fill="#2684FC" />
              <path d="M73.4 26.5l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.5c0-1.55-.4-3.1-1.2-4.5z" fill="#FFBA00" />
            </svg>
            <span className="text-[14px] font-semibold text-white/90 tracking-tight">
              Drive
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-[420px] mx-6">
          <div className="h-9 rounded-full bg-[#1E1F20] border border-white/10 px-3.5 flex items-center gap-2.5 text-white/40">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span className="text-[12.5px] font-normal">Search in Drive</span>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="w-5 h-5 rounded flex items-center justify-center text-white/30 hover:text-white/60">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
              </span>
            </div>
          </div>
        </div>

        {/* User Avatar & Status */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <div className="w-7 h-7 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-[11px] font-semibold border border-white/20">
            AR
          </div>
        </div>
      </div>

      {/* 2. Main Window Body: Left Sidebar + File Grid */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-[190px] border-r border-white/[0.08] bg-[#131314] p-3 flex flex-col justify-between shrink-0">
          <div>
            {/* + New Pill Button */}
            <button
              type="button"
              className="h-10 px-4 rounded-2xl bg-[#1E1F20] hover:bg-[#2A2B2D] border border-white/15 flex items-center gap-2.5 text-[13px] font-medium text-white shadow-md transition-colors w-full cursor-default"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 5V19M5 12H19" stroke="#8AB4F8" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <span>New</span>
            </button>

            {/* Navigation Links */}
            <div className="mt-4 flex flex-col gap-1 text-[12.5px]">
              <div className="h-8 px-3 rounded-full bg-[#1E2638] text-[#8AB4F8] font-medium flex items-center gap-2.5 border border-[#8AB4F8]/20">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
                <span>My Drive</span>
              </div>
              <div className="h-8 px-3 rounded-full text-white/60 hover:text-white hover:bg-white/[0.04] flex items-center gap-2.5 transition-colors">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <span>Shared with me</span>
              </div>
              <div className="h-8 px-3 rounded-full text-white/60 hover:text-white hover:bg-white/[0.04] flex items-center gap-2.5 transition-colors">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>Recent</span>
              </div>
              <div className="h-8 px-3 rounded-full text-white/60 hover:text-white hover:bg-white/[0.04] flex items-center gap-2.5 transition-colors">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span>Starred</span>
              </div>
            </div>
          </div>

          {/* Storage Meter */}
          <div className="p-2.5 rounded-xl bg-[#1E1F20]/50 border border-white/[0.06] flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[11px] text-white/60">
              <span>Storage</span>
              <span className="font-mono text-[10px] text-white/40">68.4 / 2000 GB</span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="w-[18%] h-full bg-[#8AB4F8] rounded-full" />
            </div>
          </div>
        </div>

        {/* Main Files Area */}
        <div className="flex-1 p-5 flex flex-col overflow-y-auto bg-[#131314]">
          {/* Breadcrumbs bar */}
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] mb-4">
            <div className="flex items-center gap-2 text-[13px] text-white/70">
              <span>My Drive</span>
              <span className="text-white/30">&gt;</span>
              <span>Client Projects</span>
              <span className="text-white/30">&gt;</span>
              <span className="text-white font-medium">2026_Campaign_Raw</span>
            </div>
            <div className="text-[11px] font-mono text-white/40">
              4 items • 5.12 GB total
            </div>
          </div>

          {/* File Cards Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* HERO CARD: Project_Raw_Footage_4K.zip */}
            <div
              className={`col-span-2 rounded-2xl p-4 transition-all duration-300 relative flex items-center justify-between ${
                isDownloadActive || isDownloadComplete
                  ? 'bg-[#1E2638] border-2 border-[#8AB4F8]/70 shadow-[0_0_25px_rgba(138,180,248,0.25)]'
                  : 'bg-[#1E1F20] border border-white/15 hover:border-white/30 hover:bg-[#252628]'
              }`}
            >
              <div className="flex items-center gap-4 min-w-0">
                {/* ZIP Archive Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FF9800]/25 to-[#F57C00]/15 border border-[#FF9800]/30 flex flex-col items-center justify-center shrink-0 shadow-md relative overflow-hidden">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFA726" strokeWidth="2">
                    <path d="M21 8V21a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h8l8 7z" />
                    <line x1="10" y1="1" x2="10" y2="7" />
                    <line x1="14" y1="4" x2="14" y2="7" />
                  </svg>
                  <span className="text-[9px] font-bold tracking-wider text-[#FFA726] mt-0.5">
                    ZIP
                  </span>
                </div>

                {/* File Details */}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-semibold text-white tracking-tight truncate">
                      Project_Raw_Footage_4K.zip
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#8AB4F8]/15 border border-[#8AB4F8]/30 text-[10px] font-mono text-[#8AB4F8]">
                      ProRes 4444 XQ
                    </span>
                  </div>
                  <div className="text-[12px] text-white/50 flex items-center gap-3 mt-1 font-mono">
                    <span className="text-[#34A853] font-semibold">4.82 GB</span>
                    <span>•</span>
                    <span>Modified Today, 1:15 PM</span>
                    <span>•</span>
                    <span>Direct Cloud Ingest</span>
                  </div>
                </div>
              </div>

              {/* Download Action Button */}
              <motion.button
                type="button"
                onClick={onDownloadClick}
                animate={{
                  scale: isDownloadBtnHovered ? 1.08 : 1.0,
                  backgroundColor: isDownloadBtnHovered ? '#8AB4F8' : 'rgba(255, 255, 255, 0.1)',
                  color: isDownloadBtnHovered ? '#131314' : '#FFFFFF',
                }}
                className="h-10 px-5 rounded-full flex items-center gap-2 text-[13px] font-semibold transition-all shadow-md cursor-pointer shrink-0 border border-white/20"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                <span>{isDownloadComplete ? 'Downloaded' : 'Download'}</span>
              </motion.button>
            </div>

            {/* Contextual File 1: Client_Brief.pdf */}
            <div className="rounded-xl p-3 bg-[#1E1F20]/70 border border-white/[0.08] flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 shrink-0">
                <span className="text-[10px] font-bold">PDF</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[12.5px] font-medium text-white/80 truncate">Client_Brief_v2.pdf</div>
                <div className="text-[10.5px] text-white/40 font-mono">2.4 MB • Read</div>
              </div>
            </div>

            {/* Contextual File 2: Color_LUTs_Pack.cube */}
            <div className="rounded-xl p-3 bg-[#1E1F20]/70 border border-white/[0.08] flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                <span className="text-[10px] font-bold">LUT</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[12.5px] font-medium text-white/80 truncate">Obsidian_Cinema.cube</div>
                <div className="text-[10.5px] text-white/40 font-mono">18.6 MB • 3D LUT</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom-Right Cinema Download Toast (18s - 26s) */}
      <AnimatePresence>
        {(isDownloadActive || isDownloadComplete) && (
          <motion.div
            initial={{ x: 60, y: 60, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            exit={{ x: 60, y: 60, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="absolute bottom-5 right-5 w-[360px] rounded-2xl p-4 flex flex-col gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-30"
            style={{
              background: 'rgba(24, 24, 28, 0.95)',
              backdropFilter: 'blur(30px)',
              border: isDownloadComplete
                ? '1px solid rgba(52, 168, 83, 0.5)'
                : '1px solid rgba(138, 180, 248, 0.4)',
              boxShadow: isDownloadComplete
                ? '0 20px 60px rgba(0,0,0,0.9), 0 0 30px rgba(52, 168, 83, 0.25)'
                : '0 20px 60px rgba(0,0,0,0.9), 0 0 30px rgba(138, 180, 248, 0.2)',
            }}
          >
            {/* Toast Top Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {isDownloadComplete ? (
                  <div className="w-6 h-6 rounded-full bg-[#34A853] flex items-center justify-center text-white shadow-md">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                ) : (
                  // Animated Circular Progress Ring
                  <div className="relative w-6 h-6">
                    <svg className="w-6 h-6 -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r="15"
                        fill="none"
                        stroke="rgba(255,255,255,0.15)"
                        strokeWidth="3"
                      />
                      <circle
                        cx="18"
                        cy="18"
                        r="15"
                        fill="none"
                        stroke="#8AB4F8"
                        strokeWidth="3"
                        strokeDasharray={94.2}
                        strokeDashoffset={94.2 - 94.2 * downloadProgress}
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                )}

                <div className="flex flex-col">
                  <span className="text-[12.5px] font-semibold text-white tracking-tight">
                    {isDownloadComplete ? 'Download Complete' : 'Downloading archive...'}
                  </span>
                  <span className="text-[10px] text-white/50 font-mono">
                    Project_Raw_Footage_4K.zip
                  </span>
                </div>
              </div>

              {/* Speed / Percentage Badge */}
              <div className="text-right">
                <span
                  className={`text-[13px] font-mono font-bold ${
                    isDownloadComplete ? 'text-[#34A853]' : 'text-[#8AB4F8]'
                  }`}
                >
                  {percent}%
                </span>
              </div>
            </div>

            {/* Smooth Linear Progress Bar */}
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                className={`h-full rounded-full ${
                  isDownloadComplete
                    ? 'bg-[#34A853]'
                    : 'bg-gradient-to-r from-[#8AB4F8] to-[#60A5FA]'
                }`}
                style={{ width: `${percent}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            {/* Speed & Size Stats Row */}
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span>
                {currentMB} MB / {totalMB} MB
              </span>
              <span>
                {isDownloadComplete ? '4.82 GB Saved' : `${currentSpeed} MB/s`}
              </span>
            </div>

            {/* Action: Show in Finder */}
            {isDownloadComplete && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 5 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: isShowInFinderHovered ? 1.02 : 1.0,
                  backgroundColor: isShowInFinderHovered
                    ? 'rgba(52, 168, 83, 0.25)'
                    : 'rgba(255, 255, 255, 0.08)',
                }}
                onClick={onShowInFinderClick}
                className="w-full mt-1 py-1.5 px-3 rounded-lg border border-white/20 text-[12px] font-medium text-white flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34A853" strokeWidth="2.5">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
                <span>Show in Finder</span>
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
