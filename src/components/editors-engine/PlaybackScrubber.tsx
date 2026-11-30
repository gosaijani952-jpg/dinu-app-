import React, { useRef, useState } from 'react';

export interface PlaybackScrubberProps {
  currentTime: number; // 0 to 60
  duration: number; // 60
  isPlaying: boolean;
  speed: number; // 1, 1.5, 2
  soundEnabled: boolean;
  onTogglePlay: () => void;
  onSeek: (seconds: number) => void;
  onReplay: () => void;
  onChangeSpeed: (speed: number) => void;
  onToggleSound: () => void;
  className?: string;
}

export const PlaybackScrubber: React.FC<PlaybackScrubberProps> = ({
  currentTime,
  duration = 60,
  isPlaying,
  speed,
  soundEnabled,
  onTogglePlay,
  onSeek,
  onReplay,
  onChangeSpeed,
  onToggleSound,
  className = '',
}) => {
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [isHoveringBar, setIsHoveringBar] = useState(false);
  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const [hoverX, setHoverX] = useState<number>(0);

  const formatTime = (secs: number) => {
    const clamped = Math.max(0, Math.min(duration, secs));
    const m = Math.floor(clamped / 60);
    const s = Math.floor(clamped % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = Math.min(100, Math.max(0, (currentTime / duration) * 100));

  // Handle Scrubbing Click & Drag
  const handleBarInteraction = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const ratio = clickX / rect.width;
    const targetSeconds = ratio * duration;
    onSeek(targetSeconds);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const currX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const ratio = currX / rect.width;
    setHoverTime(ratio * duration);
    setHoverX(currX);
  };

  return (
    <div
      className={`flex flex-col gap-2 p-3 rounded-2xl bg-[#14101F]/80 backdrop-blur-2xl border border-white/[0.14] shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.18)] select-none text-white ${className}`}
    >
      {/* 1. Interactive Progress Bar with Hover Tooltip & Phase Markers */}
      <div className="relative w-full group py-1.5 cursor-pointer">
        <div
          ref={progressBarRef}
          onClick={handleBarInteraction}
          onMouseEnter={() => setIsHoveringBar(true)}
          onMouseLeave={() => {
            setIsHoveringBar(false);
            setHoverTime(null);
          }}
          onMouseMove={handleMouseMove}
          className="relative w-full h-2 rounded-full bg-white/[0.12] overflow-hidden border border-white/[0.08]"
        >
          {/* Phase Marker Ticks (12s, 26s, 44s) */}
          <div
            className="absolute top-0 bottom-0 w-[1.5px] bg-white/40 z-10"
            style={{ left: `${(12 / 60) * 100}%` }}
            title="Phase 2 (12s)"
          />
          <div
            className="absolute top-0 bottom-0 w-[1.5px] bg-white/40 z-10"
            style={{ left: `${(26 / 60) * 100}%` }}
            title="Phase 3 (26s)"
          />
          <div
            className="absolute top-0 bottom-0 w-[1.5px] bg-white/40 z-10"
            style={{ left: `${(44 / 60) * 100}%` }}
            title="Phase 4 (44s)"
          />

          {/* Active Filled Gradient Bar */}
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#007AFF] via-[#8B5CF6] to-[#EC4899] transition-[width] duration-75"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Hover Time Tooltip */}
        {isHoveringBar && hoverTime !== null && (
          <div
            className="absolute -top-7 px-2 py-0.5 rounded bg-black/90 border border-white/20 text-[10px] font-mono pointer-events-none transform -translate-x-1/2 shadow-lg z-20"
            style={{ left: `${hoverX}px` }}
          >
            {formatTime(hoverTime)}
          </div>
        )}
      </div>

      {/* 2. Controls & Phase Quick-Jump Row */}
      <div className="flex items-center justify-between gap-4 pt-1">
        {/* Left: Play / Pause, Replay, Timecode */}
        <div className="flex items-center gap-3">
          {/* Play/Pause Button */}
          <button
            type="button"
            onClick={onTogglePlay}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-sm"
            title={isPlaying ? 'Pause Sequence' : 'Play Sequence'}
          >
            {isPlaying ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            )}
          </button>

          {/* Replay Button */}
          <button
            type="button"
            onClick={onReplay}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 flex items-center justify-center transition-all cursor-pointer"
            title="Restart to 00:00"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M1 4v6h6M23 20v-6h-6" />
              <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
            </svg>
          </button>

          {/* Timecode 00:xx / 01:00 */}
          <div className="font-mono text-[12px] tracking-wider text-white/80">
            <span className="text-white font-semibold">{formatTime(currentTime)}</span>
            <span className="text-white/40 mx-1">/</span>
            <span className="text-white/50">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Center: Phase Quick-Jump Chips */}
        <div className="hidden md:flex items-center gap-1.5 text-[11px] font-mono">
          <button
            type="button"
            onClick={() => onSeek(0)}
            className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
              currentTime < 12
                ? 'bg-violet-600/30 border-violet-400 text-white font-semibold shadow-sm'
                : 'bg-white/5 border-white/10 text-white/50 hover:text-white/80'
            }`}
          >
            1. Ingest (0s)
          </button>
          <button
            type="button"
            onClick={() => onSeek(12)}
            className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
              currentTime >= 12 && currentTime < 26
                ? 'bg-blue-600/30 border-blue-400 text-white font-semibold shadow-sm'
                : 'bg-white/5 border-white/10 text-white/50 hover:text-white/80'
            }`}
          >
            2. Drive (12s)
          </button>
          <button
            type="button"
            onClick={() => onSeek(26)}
            className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
              currentTime >= 26 && currentTime < 44
                ? 'bg-cyan-600/30 border-cyan-400 text-white font-semibold shadow-sm'
                : 'bg-white/5 border-white/10 text-white/50 hover:text-white/80'
            }`}
          >
            3. Finder (26s)
          </button>
          <button
            type="button"
            onClick={() => onSeek(44)}
            className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
              currentTime >= 44
                ? 'bg-emerald-600/30 border-emerald-400 text-white font-semibold shadow-sm'
                : 'bg-white/5 border-white/10 text-white/50 hover:text-white/80'
            }`}
          >
            4. Timeline (44s)
          </button>
        </div>

        {/* Right: Speed Multiplier & Sound Toggle */}
        <div className="flex items-center gap-2">
          {/* Speed Selector */}
          <div className="flex items-center rounded-lg bg-white/5 border border-white/10 p-0.5 text-[10px] font-mono">
            {[1, 1.5, 2].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => onChangeSpeed(s)}
                className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                  speed === s
                    ? 'bg-white/20 text-white font-semibold'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>

          {/* Tactile Audio Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
              soundEnabled
                ? 'bg-violet-600/30 border-violet-400/50 text-violet-300'
                : 'bg-white/5 border-white/10 text-white/30 hover:text-white/60'
            }`}
            title={soundEnabled ? 'Mute Sound Effects' : 'Enable Tactile Sound Effects'}
          >
            {soundEnabled ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
