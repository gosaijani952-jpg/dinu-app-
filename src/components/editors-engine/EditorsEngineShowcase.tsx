import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEditorsEngineTimeline } from './useEditorsEngineTimeline';
import { MacCursor } from './MacCursor';
import { MacNotification } from './MacNotification';
import { WhatsAppWindow } from './WhatsAppWindow';
import { GoogleDriveWindow } from './GoogleDriveWindow';
import { MacFinderWindow } from './MacFinderWindow';
import { NLETimelineWorkspace } from './NLETimelineWorkspace';
import { MacDock } from './MacDock';
import { PlaybackScrubber } from './PlaybackScrubber';

export interface EditorsEngineShowcaseProps {
  onSwitchToPortfolio?: () => void;
  className?: string;
}

export const EditorsEngineShowcase: React.FC<EditorsEngineShowcaseProps> = ({
  onSwitchToPortfolio,
  className = '',
}) => {
  const timeline = useEditorsEngineTimeline();
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Compute cursor position scaled/offset to screen space relative to stage
  // Stage base resolution: 1280 x 720 (16:9 cinema viewport)
  return (
    <div
      ref={stageRef}
      className={`relative w-full min-h-screen bg-[#07040C] text-white flex flex-col justify-between overflow-hidden select-none ${className}`}
    >
      {/* 1. Ambient Lighting: Obsidian-Violet Deep Stage Canvas Glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, #140B26 0%, #0A0614 55%, #07040C 100%)',
        }}
      />

      {/* 2. 4% Matte Noise Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none bg-noise-overlay opacity-[0.04] z-[1]" />

      {/* 3. Cinema Edge Vignette */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[2]"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 55%, rgba(4, 2, 8, 0.6) 85%, rgba(2, 1, 4, 0.9) 100%)',
        }}
      />

      {/* ==================================================================== */}
      {/* TOP BAR / SHOWCASE HEADER                                            */}
      {/* ==================================================================== */}
      <header className="relative z-30 w-full px-6 py-4 flex items-center justify-between border-b border-white/[0.08] bg-[#07040C]/60 backdrop-blur-xl">
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.5)] border border-white/20">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-bold tracking-tight text-white font-sans">
                THE EDITOR&apos;S ENGINE
              </span>
              <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 text-[9.5px] font-mono font-semibold border border-violet-500/30">
                macOS AUTOMATION
              </span>
            </div>
            <span className="text-[11px] text-white/50 font-mono">
              60s Cinema-Grade Workflow • 4K Raw Ingestion to Locked Timeline
            </span>
          </div>
        </div>

        {/* Center Phase Pills */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono">
          <span
            className={`transition-colors ${
              timeline.currentTime < 12 ? 'text-violet-300 font-bold' : 'text-white/40'
            }`}
          >
            01_Ingest
          </span>
          <span className="text-white/20">→</span>
          <span
            className={`transition-colors ${
              timeline.currentTime >= 12 && timeline.currentTime < 26
                ? 'text-blue-300 font-bold'
                : 'text-white/40'
            }`}
          >
            02_Drive
          </span>
          <span className="text-white/20">→</span>
          <span
            className={`transition-colors ${
              timeline.currentTime >= 26 && timeline.currentTime < 44
                ? 'text-cyan-300 font-bold'
                : 'text-white/40'
            }`}
          >
            03_Finder Architecture
          </span>
          <span className="text-white/20">→</span>
          <span
            className={`transition-colors ${
              timeline.currentTime >= 44 ? 'text-emerald-300 font-bold' : 'text-white/40'
            }`}
          >
            04_NLE Pipeline Locked
          </span>
        </div>

        {/* Right Switcher to Portfolio */}
        {onSwitchToPortfolio && (
          <button
            type="button"
            onClick={onSwitchToPortfolio}
            className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[12px] font-medium text-white transition-all cursor-pointer flex items-center gap-2 shadow-sm"
          >
            <span>View Portfolio Grid</span>
            <span className="text-white/50">→</span>
          </button>
        )}
      </header>

      {/* ==================================================================== */}
      {/* 2D CAMERA RIG & VIEWPORT CANVAS (1280 x 720 Virtual Plane)           */}
      {/* ==================================================================== */}
      <main className="relative z-10 flex-1 w-full flex items-center justify-center p-4 min-h-[640px] overflow-hidden">
        {/* Scaled & Panned Camera World Container */}
        <motion.div
          animate={{
            scale: timeline.camera.scale,
            x: timeline.camera.x,
            y: timeline.camera.y,
          }}
          transition={{
            type: 'spring',
            stiffness: 95,
            damping: 24,
            mass: 0.9,
          }}
          style={{
            transformOrigin: 'center center',
          }}
          className="relative w-[1280px] h-[720px] max-w-full max-h-full flex items-center justify-center"
        >
          {/* TOP-RIGHT CORNER: macOS Notification Banner (Phase 1) */}
          <div className="absolute top-8 right-8 z-40">
            <MacNotification
              visible={timeline.notificationVisible}
              onClick={() => timeline.seek(4.5)}
              isHovered={timeline.currentTime >= 3.5 && timeline.currentTime < 4.5}
            />
          </div>

          {/* CENTER STAGE: Windows Stack */}
          <div className="relative w-full h-full flex items-center justify-center">
            {/* 1. WhatsApp macOS Dark Window (Phase 1: 04s – 12s) */}
            <AnimatePresence>
              {timeline.whatsAppVisible && (
                <div className="absolute z-20">
                  <WhatsAppWindow
                    visible={timeline.whatsAppVisible}
                    isLinkHovered={timeline.isWhatsAppLinkHovered}
                    onLinkClick={() => timeline.seek(12)}
                  />
                </div>
              )}
            </AnimatePresence>

            {/* 2. Google Drive Dark UI Window (Phase 2: 12s – 26s) */}
            <AnimatePresence>
              {timeline.driveVisible && (
                <div className="absolute z-20">
                  <GoogleDriveWindow
                    visible={timeline.driveVisible}
                    downloadProgress={timeline.downloadProgress}
                    isDownloadActive={timeline.isDownloadActive}
                    isDownloadComplete={timeline.isDownloadComplete}
                    isDownloadBtnHovered={timeline.isDownloadBtnHovered}
                    isShowInFinderHovered={timeline.isShowInFinderHovered}
                    onDownloadClick={() => timeline.seek(18)}
                    onShowInFinderClick={() => timeline.seek(26)}
                  />
                </div>
              )}
            </AnimatePresence>

            {/* 3. macOS Finder Window & 4-Folder Architecture (Phase 3: 26s – 44s) */}
            <AnimatePresence>
              {timeline.finderVisible && (
                <div className="absolute z-20">
                  <MacFinderWindow
                    visible={timeline.finderVisible}
                    zipExtracted={timeline.zipExtracted}
                    isExpandingZip={timeline.isExpandingZip}
                    zipExpansionProgress={timeline.zipExpansionProgress}
                    folders={timeline.folders}
                    showShortcutHUD={timeline.showShortcutHUD}
                    isDraggingClips={timeline.isDraggingClips}
                    clipsDropped={timeline.clipsDropped}
                    onZipDoubleClick={() => timeline.seek(28)}
                  />
                </div>
              )}
            </AnimatePresence>

            {/* 4. NLE Timeline & Storyboard Workspace (Phase 4: 44s – 60s) */}
            <AnimatePresence>
              {timeline.nleVisible && (
                <div className="absolute z-20">
                  <NLETimelineWorkspace
                    visible={timeline.nleVisible}
                    timelineProgress={timeline.nleProgress}
                    showRazorCut={timeline.showRazorCut}
                    showStoryboardCards={timeline.showStoryboardCards}
                    isPipelineLocked={timeline.isPipelineLocked}
                  />
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* DOCK AT BOTTOM */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30">
            <MacDock activeApp={timeline.activeDockApp} />
          </div>

          {/* REALISTIC MACOS POINTER CURSOR */}
          <MacCursor
            x={timeline.cursor.x}
            y={timeline.cursor.y}
            isClicking={timeline.cursor.isClicking}
            clickRippleKey={timeline.cursor.clickRippleKey}
            label={timeline.cursor.label}
            visible={timeline.cursor.visible}
          />
        </motion.div>
      </main>

      {/* ==================================================================== */}
      {/* BOTTOM PLAYBACK SCRUBBER BAR                                         */}
      {/* ==================================================================== */}
      <footer className="relative z-40 w-full max-w-[960px] mx-auto px-4 pb-6">
        <PlaybackScrubber
          currentTime={timeline.currentTime}
          duration={timeline.duration}
          isPlaying={timeline.isPlaying}
          speed={timeline.speed}
          soundEnabled={timeline.soundEnabled}
          onTogglePlay={timeline.togglePlay}
          onSeek={timeline.seek}
          onReplay={timeline.replay}
          onChangeSpeed={timeline.setSpeed}
          onToggleSound={timeline.toggleSound}
        />
      </footer>
    </div>
  );
};
