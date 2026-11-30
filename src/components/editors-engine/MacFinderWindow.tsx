import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MacTrafficLights } from './MacTrafficLights';
import { MacFolderIcon } from './MacFolderIcon';

export interface FolderState {
  id: string;
  name: string;
  icon: 'film' | 'audio' | 'storyboard' | 'render';
  isSpawned: boolean;
  isTyping: boolean;
  typedLength: number;
  isDropTarget?: boolean;
  itemCount?: number;
}

export interface MacFinderWindowProps {
  visible: boolean;
  zipExtracted: boolean;
  isExpandingZip: boolean;
  zipExpansionProgress: number; // 0 to 1
  folders: FolderState[];
  showShortcutHUD: boolean;
  isDraggingClips: boolean;
  clipsDropped: boolean;
  onZipDoubleClick?: () => void;
  className?: string;
}

export const MacFinderWindow: React.FC<MacFinderWindowProps> = ({
  visible,
  zipExtracted,
  isExpandingZip,
  zipExpansionProgress,
  folders,
  showShortcutHUD,
  isDraggingClips,
  clipsDropped,
  onZipDoubleClick,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ scale: 0.92, opacity: 0, y: 20 }}
      animate={{
        scale: visible ? 1 : 0.92,
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 20,
      }}
      transition={{
        type: 'spring',
        stiffness: 240,
        damping: 24,
      }}
      className={`w-[920px] h-[550px] rounded-2xl overflow-hidden flex flex-col relative select-none ${className}`}
      style={{
        background: 'rgba(24, 24, 28, 0.92)',
        backdropFilter: 'blur(40px)',
        WebkitBackdropFilter: 'blur(40px)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow:
          '0 30px 90px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
      }}
    >
      {/* 1. Authentic Finder Titlebar / Toolbar */}
      <div className="h-12 px-4 flex items-center justify-between border-b border-white/[0.08] bg-black/25 shrink-0">
        <div className="flex items-center gap-4">
          <MacTrafficLights />
          <div className="h-4 w-[1px] bg-white/10 mx-1" />

          {/* Navigation Arrows */}
          <div className="flex items-center gap-1 text-white/50">
            <button type="button" className="w-6 h-6 rounded flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button type="button" className="w-6 h-6 rounded flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors opacity-40">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          {/* Breadcrumb Path Bar */}
          <div className="flex items-center gap-2 text-[12.5px] text-white/70 font-medium">
            <span className="text-white/40">Workspace</span>
            <span className="text-white/30">/</span>
            <span className="text-white">Client_Project_01</span>
          </div>
        </div>

        {/* View Mode Segmented Controls & Search */}
        <div className="flex items-center gap-3">
          {/* Segmented View Mode Toggle */}
          <div className="h-7 p-0.5 rounded-lg bg-black/40 border border-white/10 flex items-center gap-0.5">
            {/* Grid View (Active) */}
            <div className="h-full px-2 rounded-md bg-white/15 text-white flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            </div>
            {/* List View */}
            <div className="h-full px-2 rounded-md text-white/40 hover:text-white flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            </div>
            {/* Column View */}
            <div className="h-full px-2 rounded-md text-white/40 hover:text-white flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="3" y="3" width="5" height="18" />
                <rect x="11" y="3" width="5" height="18" />
                <rect x="19" y="3" width="2" height="18" />
              </svg>
            </div>
          </div>

          {/* Search Bar */}
          <div className="h-7 w-36 rounded-lg bg-black/30 border border-white/10 px-2.5 flex items-center gap-1.5 text-white/40 text-[11px]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span>Search</span>
          </div>
        </div>
      </div>

      {/* 2. Finder Body: Left Vibrant Sidebar + File Canvas */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Vibrancy Sidebar */}
        <div className="w-[185px] border-r border-white/[0.08] bg-black/20 p-3 flex flex-col justify-between shrink-0 text-[12px]">
          <div className="flex flex-col gap-3">
            {/* Favorites Section */}
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 px-2 mb-1.5 font-semibold">
                Favorites
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="h-7 px-2.5 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.05] flex items-center gap-2.5 transition-colors">
                  <span className="text-[#5AC8FA]">✦</span>
                  <span>AirDrop</span>
                </div>
                <div className="h-7 px-2.5 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.05] flex items-center gap-2.5 transition-colors">
                  <span className="text-[#FF9500]">◷</span>
                  <span>Recents</span>
                </div>
                <div className="h-7 px-2.5 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.05] flex items-center gap-2.5 transition-colors">
                  <span className="text-[#007AFF]">⌘</span>
                  <span>Applications</span>
                </div>
                <div className="h-7 px-2.5 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.05] flex items-center gap-2.5 transition-colors">
                  <span className="text-[#34C759]">▤</span>
                  <span>Desktop</span>
                </div>
                {/* Active Selected Folder: Client_Project_01 */}
                <div className="h-7 px-2.5 rounded-lg bg-[#0A84FF] text-white font-medium flex items-center gap-2.5 shadow-sm">
                  <span>⬇</span>
                  <span>Downloads</span>
                </div>
              </div>
            </div>

            {/* iCloud Section */}
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 px-2 mb-1.5 font-semibold">
                iCloud
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="h-7 px-2.5 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.05] flex items-center gap-2.5 transition-colors">
                  <span className="text-[#5AC8FA]">☁</span>
                  <span>iCloud Drive</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex items-center gap-2 px-2 pt-2 border-t border-white/[0.06]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF3B30]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF9500]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFCC00]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#34C759]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#007AFF]" />
          </div>
        </div>

        {/* Right Finder File Canvas */}
        <div className="flex-1 p-6 relative overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#15141B] to-[#111016]">
          {/* Main Grid: 4-Folder Architecture & Extracted Media */}
          <div className="grid grid-cols-4 gap-6 items-start">
            {/* 4 Sequentially Spawned macOS 3D Folders */}
            {folders.map((folder) => (
              <div key={folder.id} className="flex justify-center">
                {folder.isSpawned ? (
                  <motion.div
                    initial={{ scale: 0.2, opacity: 0, y: -20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 22,
                    }}
                  >
                    <MacFolderIcon
                      label={folder.name}
                      categoryIcon={folder.icon}
                      isTyping={folder.isTyping}
                      typedLength={folder.typedLength}
                      isSelected={folder.isTyping}
                      isDropTarget={folder.isDropTarget}
                      itemCount={folder.itemCount}
                      size={86}
                    />
                  </motion.div>
                ) : (
                  // Invisible placeholder slot
                  <div className="w-[110px] h-[100px] border border-dashed border-white/[0.05] rounded-xl" />
                )}
              </div>
            ))}
          </div>

          {/* Media Items Area: Downloaded Zip / Extracted Clips */}
          <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center gap-5 min-h-[110px]">
            {/* INITIAL STATE: Downloaded ZIP File */}
            {!zipExtracted && (
              <motion.div
                onDoubleClick={onZipDoubleClick}
                animate={{
                  scale: isExpandingZip ? 0.95 : 1,
                  opacity: isExpandingZip ? 0.7 : 1,
                }}
                className="flex flex-col items-center cursor-pointer group select-none p-2 rounded-xl hover:bg-white/[0.05] transition-colors"
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#FF9800]/25 to-[#F57C00]/15 border border-[#FF9800]/40 flex flex-col items-center justify-center shadow-lg relative">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFA726" strokeWidth="2">
                    <path d="M21 8V21a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h8l8 7z" />
                    <line x1="10" y1="1" x2="10" y2="7" />
                    <line x1="14" y1="4" x2="14" y2="7" />
                  </svg>
                  <span className="text-[8px] font-bold text-[#FFA726] mt-0.5">ZIP</span>
                </div>
                <span className="text-[11px] text-white/90 font-medium mt-1.5 text-center max-w-[130px] truncate">
                  Project_Raw_Footage_4K.zip
                </span>
                <span className="text-[9.5px] text-white/40 font-mono">4.82 GB</span>
              </motion.div>
            )}

            {/* EXTRACTED RAW CLIPS (Appears once zip extracted, disappears/moves when dropped into folder 1) */}
            {zipExtracted && !clipsDropped && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: isDraggingClips ? -140 : 0,
                  x: isDraggingClips ? 40 : 0,
                  scale: isDraggingClips ? 0.85 : 1,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 220,
                  damping: 24,
                }}
                className={`flex items-center gap-4 ${
                  isDraggingClips
                    ? 'p-3 rounded-2xl bg-[#0A84FF]/20 border border-[#0A84FF]/50 shadow-[0_15px_40px_rgba(10,132,255,0.4)] backdrop-blur-md'
                    : ''
                }`}
              >
                {/* Clip 1 */}
                <div className="flex flex-col items-center p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] w-24">
                  <div className="w-12 h-12 rounded-lg bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
                      <line x1="7" y1="2" x2="7" y2="22" />
                      <line x1="17" y1="2" x2="17" y2="22" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                    </svg>
                  </div>
                  <span className="text-[10px] text-white/90 font-mono mt-1 truncate max-w-full">
                    A001_C001.mov
                  </span>
                  <span className="text-[8.5px] text-white/40 font-mono">1.42 GB</span>
                </div>

                {/* Clip 2 */}
                <div className="flex flex-col items-center p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] w-24">
                  <div className="w-12 h-12 rounded-lg bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
                      <line x1="7" y1="2" x2="7" y2="22" />
                      <line x1="17" y1="2" x2="17" y2="22" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                    </svg>
                  </div>
                  <span className="text-[10px] text-white/90 font-mono mt-1 truncate max-w-full">
                    A001_C002.mov
                  </span>
                  <span className="text-[8.5px] text-white/40 font-mono">1.80 GB</span>
                </div>

                {/* Clip 3 */}
                <div className="flex flex-col items-center p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] w-24">
                  <div className="w-12 h-12 rounded-lg bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
                      <line x1="7" y1="2" x2="7" y2="22" />
                      <line x1="17" y1="2" x2="17" y2="22" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                    </svg>
                  </div>
                  <span className="text-[10px] text-white/90 font-mono mt-1 truncate max-w-full">
                    B002_C001.mov
                  </span>
                  <span className="text-[8.5px] text-white/40 font-mono">1.20 GB</span>
                </div>

                {/* Audio Stem */}
                <div className="flex flex-col items-center p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] w-24">
                  <div className="w-12 h-12 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18V5l12-2v13" />
                      <circle cx="6" cy="18" r="3" />
                      <circle cx="18" cy="16" r="3" />
                    </svg>
                  </div>
                  <span className="text-[10px] text-white/90 font-mono mt-1 truncate max-w-full">
                    Boom_96k.wav
                  </span>
                  <span className="text-[8.5px] text-white/40 font-mono">420 MB</span>
                </div>
              </motion.div>
            )}

            {/* Ingest confirmation once dropped */}
            {clipsDropped && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-4 py-2 rounded-xl bg-[#34A853]/15 border border-[#34A853]/35 text-[#34A853] text-[12px] font-mono flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-[#34A853] animate-pulse" />
                <span>All 4 clips ingested into 01_RAW FOOTAGE • Architecture synced</span>
              </motion.div>
            )}
          </div>

          {/* 3. Floating HUD Shortcut Badge (⌘ + Shift + N) */}
          <AnimatePresence>
            {showShortcutHUD && (
              <motion.div
                initial={{ opacity: 0, y: -15, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.9 }}
                className="absolute top-4 right-6 px-3.5 py-1.5 rounded-full bg-black/80 border border-white/20 backdrop-blur-xl text-white shadow-2xl flex items-center gap-2 z-30"
              >
                <span className="w-2 h-2 rounded-full bg-[#0A84FF] animate-ping" />
                <span className="text-[11px] font-mono text-white/80 font-medium">New Folder:</span>
                <div className="flex items-center gap-1 font-mono text-[10px] text-white">
                  <kbd className="px-1.5 py-0.5 rounded bg-white/15 border border-white/20">⌘</kbd>
                  <kbd className="px-1.5 py-0.5 rounded bg-white/15 border border-white/20">⇧</kbd>
                  <kbd className="px-1.5 py-0.5 rounded bg-white/15 border border-white/20">N</kbd>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 4. Archive Utility Expansion Modal Dialog */}
          <AnimatePresence>
            {isExpandingZip && (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                className="absolute inset-0 m-auto w-[380px] h-[130px] rounded-2xl p-4 flex flex-col justify-between shadow-[0_25px_60px_rgba(0,0,0,0.85)] z-40"
                style={{
                  background: 'rgba(28, 28, 34, 0.96)',
                  backdropFilter: 'blur(30px)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FF9800]/25 flex items-center justify-center text-[#FFA726]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 8V21a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h8l8 7z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[12.5px] font-semibold text-white">
                      Archive Utility
                    </div>
                    <div className="text-[10.5px] text-white/50 truncate max-w-[260px]">
                      Expanding &ldquo;Project_Raw_Footage_4K.zip&rdquo;...
                    </div>
                  </div>
                </div>

                {/* Striped macOS animated progress bar */}
                <div className="w-full h-2.5 bg-black/40 rounded-full overflow-hidden border border-white/10 p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#007AFF] to-[#5AC8FA] transition-all duration-150"
                    style={{ width: `${Math.round(zipExpansionProgress * 100)}%` }}
                  />
                </div>

                <div className="flex justify-between text-[10px] font-mono text-white/40">
                  <span>{(zipExpansionProgress * 4.82).toFixed(2)} GB of 4.82 GB</span>
                  <span>{Math.round(zipExpansionProgress * 100)}%</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 5. Authentic macOS Status Bar at bottom */}
      <div className="h-7 px-4 border-t border-white/[0.08] bg-black/35 flex items-center justify-between text-[11px] font-mono text-white/40 shrink-0">
        <span>4 folders, 4 items</span>
        <span>4.82 GB available on Macintosh HD</span>
      </div>
    </motion.div>
  );
};
