import React, { useState } from 'react';

export interface MacTrafficLightsProps {
  onClose?: () => void;
  onMinimize?: () => void;
  onExpand?: () => void;
  className?: string;
  size?: number; // default 12px
}

export const MacTrafficLights: React.FC<MacTrafficLightsProps> = ({
  onClose,
  onMinimize,
  onExpand,
  className = '',
  size = 12,
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`flex items-center gap-[8px] select-none ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Close Button #FF5F56 */}
      <button
        type="button"
        onClick={onClose}
        style={{ width: `${size}px`, height: `${size}px` }}
        className="rounded-full bg-[#FF5F56] relative flex items-center justify-center border border-[rgba(0,0,0,0.18)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] transition-transform active:scale-90 cursor-default outline-none"
        title="Close"
      >
        {hovered && (
          <svg
            width="6"
            height="6"
            viewBox="0 0 6 6"
            fill="none"
            className="text-[#4D0000]"
          >
            <path
              d="M1 1L5 5M5 1L1 5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>

      {/* Minimize Button #FFBD2E */}
      <button
        type="button"
        onClick={onMinimize}
        style={{ width: `${size}px`, height: `${size}px` }}
        className="rounded-full bg-[#FFBD2E] relative flex items-center justify-center border border-[rgba(0,0,0,0.18)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] transition-transform active:scale-90 cursor-default outline-none"
        title="Minimize"
      >
        {hovered && (
          <svg
            width="6"
            height="2"
            viewBox="0 0 6 2"
            fill="none"
            className="text-[#664300]"
          >
            <path
              d="M1 1H5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>

      {/* Expand Button #27C93F */}
      <button
        type="button"
        onClick={onExpand}
        style={{ width: `${size}px`, height: `${size}px` }}
        className="rounded-full bg-[#27C93F] relative flex items-center justify-center border border-[rgba(0,0,0,0.18)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] transition-transform active:scale-90 cursor-default outline-none"
        title="Zoom / Fullscreen"
      >
        {hovered && (
          <svg
            width="6"
            height="6"
            viewBox="0 0 6 6"
            fill="none"
            className="text-[#004D0D]"
          >
            <path
              d="M1 1L4 4M2 1H4.5V3.5"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
};
