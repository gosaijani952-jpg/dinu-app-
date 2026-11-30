import React from 'react';
import { motion } from 'framer-motion';
import { MacTrafficLights } from './MacTrafficLights';

export interface NLETimelineWorkspaceProps {
  visible: boolean;
  timelineProgress: number; // 0 to 1 relative to Phase 4
  showRazorCut?: boolean;
  showStoryboardCards?: boolean;
  isPipelineLocked?: boolean;
  className?: string;
}

export const NLETimelineWorkspace: React.FC<NLETimelineWorkspaceProps> = ({
  visible,
  timelineProgress,
  showRazorCut = true,
  showStoryboardCards = true,
  isPipelineLocked = false,
  className = '',
}) => {
  // Playhead position along timeline width (0% to 100%)
  const playheadPercent = Math.min(100, Math.max(0, timelineProgress * 100));

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0, y: 30 }}
      animate={{
        scale: visible ? 1 : 0.9,
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 30,
      }}
      transition={{
        type: 'spring',
        stiffness: 220,
        damping: 24,
      }}
      className={`w-[1000px] h-[580px] rounded-2xl overflow-hidden flex flex-col relative select-none ${className}`}
      style={{
        background: 'rgba(16, 14, 22, 0.95)',
        backdropFilter: 'blur(45px)',
        WebkitBackdropFilter: 'blur(45px)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow:
          '0 35px 100px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
      }}
    >
      {/* 1. NLE Top Chrome Bar */}
      <div className="h-12 px-4 flex items-center justify-between border-b border-white/[0.08] bg-[#121018]/80 shrink-0">
        <div className="flex items-center gap-4">
          <MacTrafficLights />
          <div className="h-4 w-[1px] bg-white/10 mx-1" />

          {/* Project Title */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-[13px] font-semibold text-white tracking-tight">
              The Editor&apos;s Engine — Sequence 01 [4K DCI]
            </span>
          </div>
        </div>

        {/* Center Timecode Readout */}
        <div className="px-3 py-1 rounded-lg bg-black/60 border border-white/10 font-mono text-[13px] text-[#A78BFA] font-bold tracking-wider shadow-inner">
          00:00:14:18 <span className="text-white/40 text-[10px]">59.94 FPS</span>
        </div>

        {/* Right Status Badges */}
        <div className="flex items-center gap-2.5">
          <div className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-medium flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>ProRes 4444 XQ</span>
          </div>
          <div className="px-2.5 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-[10px] font-mono font-medium">
            3840 × 2160
          </div>
        </div>
      </div>

      {/* 2. Upper Area: 3 Storyboard Cards with Dynamic Violet Connector Bezier Curves */}
      <div className="h-[210px] px-6 py-3 border-b border-white/[0.08] bg-gradient-to-b from-[#181523]/70 to-[#121019]/60 relative flex flex-col justify-between overflow-hidden">
        {/* Storyboard Header */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <span className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-violet-300/80 font-semibold">
              STORYBOARD ARCHITECTURE & PACING ENGINE
            </span>
          </div>
          <div className="text-[10px] font-mono text-white/40">
            3 Narrative Nodes • Color Grade: Obsidian Violet
          </div>
        </div>

        {/* Storyboard 3 Cards */}
        <div className="grid grid-cols-3 gap-5 relative z-10 my-auto">
          {/* Card 1: Hook */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{
              opacity: showStoryboardCards ? 1 : 0,
              y: showStoryboardCards ? 0 : 15,
            }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="rounded-xl p-3 bg-[#1F1B2C]/90 border border-violet-500/30 shadow-lg relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[9px] font-mono uppercase tracking-wider text-violet-300 font-bold px-1.5 py-0.5 rounded bg-violet-500/20">
                00:00 - 00:03
              </span>
              <span className="text-[9px] font-mono text-white/40">NODE 01</span>
            </div>
            <div className="text-[12.5px] font-semibold text-white tracking-tight mb-1 truncate">
              The 3-Second Hook
            </div>
            <p className="text-[10.5px] text-white/60 leading-tight">
              Kinetic typography, fast snap zoom, and high transient SFX pop to lock viewer retention.
            </p>
            {/* Wave peak indicator */}
            <div className="mt-2 h-1 w-full bg-violet-900/40 rounded-full overflow-hidden">
              <div className="w-[85%] h-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
            </div>
          </motion.div>

          {/* Card 2: Core Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{
              opacity: showStoryboardCards ? 1 : 0,
              y: showStoryboardCards ? 0 : 15,
            }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="rounded-xl p-3 bg-[#1F1B2C]/90 border border-violet-500/30 shadow-lg relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[9px] font-mono uppercase tracking-wider text-violet-300 font-bold px-1.5 py-0.5 rounded bg-violet-500/20">
                00:03 - 00:45
              </span>
              <span className="text-[9px] font-mono text-white/40">NODE 02</span>
            </div>
            <div className="text-[12.5px] font-semibold text-white tracking-tight mb-1 truncate">
              A/B Roll Pacing Core
            </div>
            <p className="text-[10.5px] text-white/60 leading-tight">
              A-Roll dialogue anchored on beat; B-roll inserts cut every 1.8s with rhythmic bass pulse.
            </p>
            <div className="mt-2 h-1 w-full bg-violet-900/40 rounded-full overflow-hidden">
              <div className="w-[65%] h-full bg-gradient-to-r from-violet-500 to-indigo-500" />
            </div>
          </motion.div>

          {/* Card 3: Climax & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{
              opacity: showStoryboardCards ? 1 : 0,
              y: showStoryboardCards ? 0 : 15,
            }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="rounded-xl p-3 bg-[#1F1B2C]/90 border border-violet-500/30 shadow-lg relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[9px] font-mono uppercase tracking-wider text-violet-300 font-bold px-1.5 py-0.5 rounded bg-violet-500/20">
                00:45 - 00:60
              </span>
              <span className="text-[9px] font-mono text-white/40">NODE 03</span>
            </div>
            <div className="text-[12.5px] font-semibold text-white tracking-tight mb-1 truncate">
              Climax & Master CTA
            </div>
            <p className="text-[10.5px] text-white/60 leading-tight">
              Color bloom flare, sound riser release, and clean brand lockup with final render tag.
            </p>
            <div className="mt-2 h-1 w-full bg-violet-900/40 rounded-full overflow-hidden">
              <div className="w-[95%] h-full bg-gradient-to-r from-violet-500 to-emerald-400" />
            </div>
          </motion.div>
        </div>

        {/* SVG Connector Bezier Arrows Linking Storyboard to Timeline Tracks */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          viewBox="0 0 1000 210"
          fill="none"
        >
          <defs>
            <linearGradient id="connectorGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Path 1: Card 1 to Timeline Start */}
          <path
            d="M 180 180 C 180 195, 220 200, 240 210"
            stroke="url(#connectorGlow)"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            className="animate-pulse"
          />
          {/* Path 2: Card 2 to Timeline Middle */}
          <path
            d="M 500 180 C 500 195, 520 200, 540 210"
            stroke="url(#connectorGlow)"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          {/* Path 3: Card 3 to Timeline End */}
          <path
            d="M 820 180 C 820 195, 840 200, 860 210"
            stroke="url(#connectorGlow)"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
        </svg>
      </div>

      {/* 3. Lower Area: Authentic Magnetic NLE Multi-Track Timeline */}
      <div className="flex-1 flex flex-col justify-between p-4 bg-[#0F0D16] relative overflow-hidden">
        {/* Timeline Ruler / Seconds Header */}
        <div className="h-6 flex items-center justify-between border-b border-white/[0.08] text-[9.5px] font-mono text-white/40 px-16 select-none shrink-0">
          <span>00:00:00</span>
          <span>00:00:10</span>
          <span>00:00:20</span>
          <span>00:00:30</span>
          <span>00:00:40</span>
          <span>00:00:50</span>
          <span>00:01:00</span>
        </div>

        {/* Tracks Container */}
        <div className="flex-1 flex flex-col justify-center gap-2 py-2 relative">
          {/* RED PLAYHEAD LINE */}
          <div
            className="absolute top-0 bottom-0 z-30 pointer-events-none transition-all duration-75"
            style={{ left: `calc(70px + (100% - 90px) * ${playheadPercent / 100})` }}
          >
            {/* Top Playhead Scrub Handle */}
            <div className="w-3.5 h-3.5 -ml-[6px] -mt-1 bg-red-500 rounded-sm rotate-45 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
            {/* Vertical Line */}
            <div className="w-[1.5px] h-full bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.9)]" />
          </div>

          {/* TRACK V2: B-Roll Overlay */}
          <div className="h-10 flex items-center gap-2 relative">
            {/* Track Header Label */}
            <div className="w-16 h-full rounded-lg bg-black/40 border border-white/10 flex items-center justify-between px-2 text-[10px] font-mono text-white/60 shrink-0">
              <span className="font-bold text-violet-400">V2</span>
              <span>B-Roll</span>
            </div>

            {/* Clips Strip */}
            <div className="flex-1 h-full bg-black/25 rounded-lg border border-white/[0.05] p-1 flex items-center gap-2 relative overflow-hidden">
              <div className="w-[22%] h-full rounded bg-gradient-to-r from-violet-600/70 to-indigo-600/70 border border-violet-400/50 flex items-center px-2 text-[10px] font-mono text-white truncate shadow-sm">
                B002_Tokyo_Hyperlapse.mov
              </div>
              <div className="w-[30%] h-full rounded bg-gradient-to-r from-violet-600/70 to-indigo-600/70 border border-violet-400/50 flex items-center px-2 text-[10px] font-mono text-white truncate shadow-sm ml-12">
                B002_Macro_Focus.mov
              </div>
            </div>
          </div>

          {/* TRACK V1: A-Roll 4K Raw Master with Magnetic Snap and Razor Cut */}
          <div className="h-14 flex items-center gap-2 relative">
            <div className="w-16 h-full rounded-lg bg-black/40 border border-white/10 flex items-center justify-between px-2 text-[10px] font-mono text-white/60 shrink-0">
              <span className="font-bold text-cyan-400">V1</span>
              <span>4K Master</span>
            </div>

            <div className="flex-1 h-full bg-black/25 rounded-lg border border-white/[0.05] p-1 flex items-center relative overflow-hidden gap-1.5">
              {/* Clip 1 */}
              <div className="w-[28%] h-full rounded-md bg-gradient-to-r from-cyan-900/80 to-blue-900/80 border border-cyan-400/60 p-1.5 flex flex-col justify-between shadow-md relative overflow-hidden">
                <span className="text-[10.5px] font-mono font-medium text-white truncate">
                  A001_C001_4K_RAW.mov
                </span>
                <span className="text-[8.5px] font-mono text-cyan-300">
                  ProRes 4444 • 1.42 GB
                </span>
                {/* Magnetic Snap Guideline */}
                <div className="absolute right-0 top-0 bottom-0 w-0.5 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              </div>

              {/* RAZOR CUT ANIMATION SLICE */}
              {showRazorCut ? (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: '38%', opacity: 1 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="h-full rounded-md bg-gradient-to-r from-cyan-900/80 to-blue-900/80 border border-cyan-400/60 p-1.5 flex flex-col justify-between shadow-md relative"
                >
                  <span className="text-[10.5px] font-mono font-medium text-white truncate">
                    A001_C002_4K_RAW.mov [Clean Cut]
                  </span>
                  <div className="flex items-center gap-2 text-[8.5px] font-mono text-cyan-300">
                    <span>1.80 GB</span>
                    <span className="text-emerald-400 font-bold">• Deadspace Removed</span>
                  </div>
                  {/* Subtle razor blade indicator */}
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.9)] animate-pulse" />
                </motion.div>
              ) : null}

              {/* Clip 3 */}
              <div className="flex-1 h-full rounded-md bg-gradient-to-r from-cyan-900/80 to-blue-900/80 border border-cyan-400/60 p-1.5 flex flex-col justify-between shadow-md">
                <span className="text-[10.5px] font-mono font-medium text-white truncate">
                  A001_C003_Final_Grade.mov
                </span>
                <span className="text-[8.5px] font-mono text-cyan-300">
                  4K Master Render Track
                </span>
              </div>
            </div>
          </div>

          {/* TRACK A1: Boom Audio 96kHz Waveform */}
          <div className="h-11 flex items-center gap-2 relative">
            <div className="w-16 h-full rounded-lg bg-black/40 border border-white/10 flex items-center justify-between px-2 text-[10px] font-mono text-white/60 shrink-0">
              <span className="font-bold text-emerald-400">A1</span>
              <span>96k Boom</span>
            </div>

            <div className="flex-1 h-full bg-black/25 rounded-lg border border-white/[0.05] p-1 flex items-center relative overflow-hidden">
              <div className="w-full h-full rounded bg-emerald-950/40 border border-emerald-500/30 flex items-center px-3 relative overflow-hidden">
                {/* Rich SVG Audio Waveform Peaks */}
                <svg
                  className="w-full h-7 text-emerald-400/80"
                  viewBox="0 0 800 28"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 14 Q 20 2, 40 14 T 80 14 T 120 4 T 160 22 T 200 14 T 240 1 T 280 26 T 320 14 T 360 8 T 400 20 T 440 14 T 480 3 T 520 25 T 560 14 T 600 6 T 640 22 T 680 14 T 720 2 T 760 26 T 800 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M0 14 Q 20 6, 40 14 T 80 14 T 120 8 T 160 18 T 200 14 T 240 5 T 280 21 T 320 14 T 360 10 T 400 17 T 440 14 T 480 7 T 520 21 T 560 14 T 600 9 T 640 18 T 680 14 T 720 6 T 760 22 T 800 14"
                    fill="none"
                    stroke="rgba(52, 211, 153, 0.4)"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Live dB Audio Meter on right */}
                <div className="absolute right-3 flex items-center gap-1">
                  <span className="text-[9px] font-mono text-emerald-400 font-bold">-6 dB</span>
                  <div className="flex gap-0.5 items-end h-4">
                    <span className="w-1 h-2 bg-emerald-400 rounded-sm" />
                    <span className="w-1 h-3 bg-emerald-400 rounded-sm" />
                    <span className="w-1 h-4 bg-emerald-400 rounded-sm" />
                    <span className="w-1 h-3 bg-yellow-400 rounded-sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Bottom Pipeline Locked Notification Bar */}
        <div className="h-9 px-4 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[11px] font-mono font-bold text-white tracking-wider">
                {isPipelineLocked ? 'ENGINE READY • PIPELINE LOCKED' : 'TIMELINE BUILDING...'}
              </span>
            </div>
            <span className="text-white/20">|</span>
            <div className="flex items-center gap-3 text-[10.5px] font-mono text-white/60">
              <span>4.82 GB Ingested</span>
              <span>•</span>
              <span>4 Folders Structured</span>
              <span>•</span>
              <span>Magnetic Snapping Active</span>
            </div>
          </div>

          <div className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            0 FRAMES DROPPED
          </div>
        </div>
      </div>
    </motion.div>
  );
};
