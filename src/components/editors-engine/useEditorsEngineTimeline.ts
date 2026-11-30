import { useState, useEffect, useRef, useCallback } from 'react';
import { soundEngine } from './SoundEngine';

export interface CameraState {
  scale: number;
  x: number;
  y: number;
}

export interface CursorState {
  x: number;
  y: number;
  isClicking: boolean;
  clickRippleKey: number;
  label?: string;
  visible: boolean;
}

// Smooth cubic easing helper
function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function smoothLerp(a: number, b: number, t: number): number {
  return a + (b - a) * easeInOutCubic(Math.max(0, Math.min(1, t)));
}

export function useEditorsEngineTimeline() {
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const lastTimeRef = useRef<number>(performance.now());
  const soundPlayedRef = useRef<{ [key: string]: boolean }>({});

  // Reset sound trigger caches when seeking backward
  const resetSoundTriggers = useCallback(() => {
    soundPlayedRef.current = {};
  }, []);

  const toggleSound = () => {
    const nextVal = !soundEnabled;
    setSoundEnabled(nextVal);
    soundEngine.setEnabled(nextVal);
  };

  // Playback Loop via requestAnimationFrame
  useEffect(() => {
    let animId: number;

    const tick = (now: number) => {
      const delta = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isPlaying) {
        setCurrentTime((prev) => {
          const next = prev + delta * speed;
          if (next >= 60) {
            // Loop automatically back to 0
            resetSoundTriggers();
            return 0;
          }
          return next;
        });
      }

      animId = requestAnimationFrame(tick);
    };

    lastTimeRef.current = performance.now();
    animId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animId);
  }, [isPlaying, speed, resetSoundTriggers]);

  // Direct Seek
  const seek = (seconds: number) => {
    const clamped = Math.max(0, Math.min(60, seconds));
    setCurrentTime(clamped);
    resetSoundTriggers();
  };

  const replay = () => {
    seek(0);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
    lastTimeRef.current = performance.now();
  };

  // Sound triggers at exact keyframe moments
  useEffect(() => {
    if (!soundEnabled) return;

    // Notification arrival (0.6s)
    if (currentTime >= 0.6 && currentTime < 1.2 && !soundPlayedRef.current['notif']) {
      soundEngine.playNotification();
      soundPlayedRef.current['notif'] = true;
    }
    // Notification click (4.3s)
    if (currentTime >= 4.3 && currentTime < 4.8 && !soundPlayedRef.current['click_notif']) {
      soundEngine.playClick(1.1);
      soundPlayedRef.current['click_notif'] = true;
    }
    // WhatsApp Drive link click (11.5s)
    if (currentTime >= 11.5 && currentTime < 12.0 && !soundPlayedRef.current['click_link']) {
      soundEngine.playClick(1.0);
      soundPlayedRef.current['click_link'] = true;
    }
    // Drive Download click (17.8s)
    if (currentTime >= 17.8 && currentTime < 18.4 && !soundPlayedRef.current['click_download']) {
      soundEngine.playClick(0.9);
      soundPlayedRef.current['click_download'] = true;
    }
    // Download completion chime (22.5s)
    if (currentTime >= 22.5 && currentTime < 23.2 && !soundPlayedRef.current['dl_done']) {
      soundEngine.playDownloadComplete();
      soundPlayedRef.current['dl_done'] = true;
    }
    // Show in Finder click (25.1s)
    if (currentTime >= 25.1 && currentTime < 25.6 && !soundPlayedRef.current['click_finder']) {
      soundEngine.playClick(1.2);
      soundPlayedRef.current['click_finder'] = true;
    }
    // Zip double click (28.0s)
    if (currentTime >= 28.0 && currentTime < 28.5 && !soundPlayedRef.current['click_zip']) {
      soundEngine.playClick(1.1);
      setTimeout(() => soundEngine.playClick(1.3), 120);
      soundPlayedRef.current['click_zip'] = true;
    }
    // 4 Folders pop (33s, 34.8s, 36.6s, 38.4s)
    if (currentTime >= 33.0 && !soundPlayedRef.current['folder_1']) {
      soundEngine.playFolderPop(0);
      soundPlayedRef.current['folder_1'] = true;
    }
    if (currentTime >= 34.8 && !soundPlayedRef.current['folder_2']) {
      soundEngine.playFolderPop(1);
      soundPlayedRef.current['folder_2'] = true;
    }
    if (currentTime >= 36.6 && !soundPlayedRef.current['folder_3']) {
      soundEngine.playFolderPop(2);
      soundPlayedRef.current['folder_3'] = true;
    }
    if (currentTime >= 38.4 && !soundPlayedRef.current['folder_4']) {
      soundEngine.playFolderPop(3);
      soundPlayedRef.current['folder_4'] = true;
    }
    // Drop clips into Folder 1 (42.5s)
    if (currentTime >= 42.5 && !soundPlayedRef.current['drop_clips']) {
      soundEngine.playFolderPop(4);
      soundPlayedRef.current['drop_clips'] = true;
    }
    // Razor cut slice (47.0s)
    if (currentTime >= 47.0 && !soundPlayedRef.current['razor_cut']) {
      soundEngine.playRazorCut();
      soundPlayedRef.current['razor_cut'] = true;
    }
  }, [currentTime, soundEnabled]);

  // ==========================================================================
  // CAMERA COMPUTE: scale, x, y
  // ==========================================================================
  const t = currentTime;
  let camScale = 1.0;
  let camX = 0;
  let camY = 0;

  if (t < 4.0) {
    // 00s–04s: Camera Zoom 1.6x on Top-Right Corner (macOS Notification)
    camScale = 1.6;
    camX = -260;
    camY = 140;
  } else if (t < 6.0) {
    // 04s–06s: Smooth pan/zoom transition to Center WhatsApp window
    const progress = (t - 4.0) / 2.0;
    camScale = smoothLerp(1.6, 1.15, progress);
    camX = smoothLerp(-260, 0, progress);
    camY = smoothLerp(140, 0, progress);
  } else if (t < 12.0) {
    // 06s–12s: Camera at WhatsApp window scale: 1.15
    camScale = 1.15;
    camX = 0;
    camY = 0;
  } else if (t < 14.0) {
    // 12s–14s: Transition into Google Drive Window
    const progress = (t - 12.0) / 2.0;
    camScale = smoothLerp(1.15, 1.1, progress);
    camX = 0;
    camY = smoothLerp(0, -10, progress);
  } else if (t < 18.0) {
    // 14s–18s: Focus on Drive window & ZIP card
    camScale = 1.1;
    camX = 0;
    camY = -10;
  } else if (t < 20.0) {
    // 18s–20s: Camera zooms 1.45x towards Bottom-Right Download Toast
    const progress = (t - 18.0) / 2.0;
    camScale = smoothLerp(1.1, 1.45, progress);
    camX = smoothLerp(0, -260, progress);
    camY = smoothLerp(-10, -130, progress);
  } else if (t < 25.5) {
    // 20s–25.5s: Hold on Download Toast
    camScale = 1.45;
    camX = -260;
    camY = -130;
  } else if (t < 27.5) {
    // 25.5s–27.5s: Camera pans to center Finder window scale 1.08
    const progress = (t - 25.5) / 2.0;
    camScale = smoothLerp(1.45, 1.08, progress);
    camX = smoothLerp(-260, 0, progress);
    camY = smoothLerp(-130, 0, progress);
  } else if (t < 32.0) {
    // 27.5s–32s: Center Finder Window
    camScale = 1.08;
    camX = 0;
    camY = 0;
  } else if (t < 34.0) {
    // 32s–34s: Zooms 1.3x on Finder Grid for rapid folder creation
    const progress = (t - 32.0) / 2.0;
    camScale = smoothLerp(1.08, 1.3, progress);
    camX = smoothLerp(0, 30, progress);
    camY = smoothLerp(0, -25, progress);
  } else if (t < 44.0) {
    // 34s–44s: Zoomed on Finder Grid and Clip Drag
    camScale = 1.3;
    camX = 30;
    camY = -25;
  } else if (t < 46.5) {
    // 44s–46.5s: Transition to NLE Timeline & Storyboard Workspace
    const progress = (t - 44.0) / 2.5;
    camScale = smoothLerp(1.3, 1.12, progress);
    camX = smoothLerp(30, 0, progress);
    camY = smoothLerp(-25, -10, progress);
  } else if (t < 54.0) {
    // 46.5s–54s: NLE Timeline & Storyboard preview
    camScale = 1.12;
    camX = 0;
    camY = -10;
  } else {
    // 54s–60s: Smooth zoom out to scale: 1.0 showing entire pipeline
    const progress = Math.min(1, (t - 54.0) / 3.0);
    camScale = smoothLerp(1.12, 1.0, progress);
    camX = smoothLerp(0, 0, progress);
    camY = smoothLerp(-10, 0, progress);
  }

  // ==========================================================================
  // CURSOR COMPUTE: x, y, isClicking, label, rippleKey
  // ==========================================================================
  let curX = 640;
  let curY = 500;
  let isClicking = false;
  let clickRippleKey = 0;
  let label: string | undefined = undefined;

  // Center coordinate reference base (approx 1280x720 internal canvas)
  if (t < 4.0) {
    // Glides toward notification banner in top-right
    const progress = Math.min(1, t / 3.6);
    curX = smoothLerp(640, 1070, progress);
    curY = smoothLerp(500, 75, progress);
    if (t > 2.5) label = 'Alex Rivera (Client)';
  } else if (t < 5.0) {
    // Clicks notification banner
    curX = 1070;
    curY = 75;
    if (t >= 4.2 && t <= 4.6) {
      isClicking = true;
      clickRippleKey = 1;
    }
  } else if (t < 8.0) {
    // Cursor glides towards WhatsApp center window
    const progress = (t - 5.0) / 3.0;
    curX = smoothLerp(1070, 605, progress);
    curY = smoothLerp(75, 340, progress);
  } else if (t < 11.2) {
    // Cursor approaches Google Drive link card inside WhatsApp
    const progress = (t - 8.0) / 3.2;
    curX = smoothLerp(605, 605, progress);
    curY = smoothLerp(340, 395, progress);
    if (t > 9.5) label = 'Open Drive Link';
  } else if (t < 12.2) {
    // Clicks Google Drive link at 11.5s
    curX = 605;
    curY = 395;
    if (t >= 11.4 && t <= 11.8) {
      isClicking = true;
      clickRippleKey = 2;
    }
  } else if (t < 16.0) {
    // Glides into Google Drive window towards the Download action button
    const progress = (t - 12.2) / 3.8;
    curX = smoothLerp(605, 975, progress);
    curY = smoothLerp(395, 215, progress);
  } else if (t < 17.6) {
    // Hovers on download button
    curX = 975;
    curY = 215;
    label = 'Download 4.82 GB';
  } else if (t < 18.5) {
    // Clicks download button at 17.8s
    curX = 975;
    curY = 215;
    if (t >= 17.7 && t <= 18.2) {
      isClicking = true;
      clickRippleKey = 3;
    }
  } else if (t < 22.5) {
    // Glides towards bottom-right download toast
    const progress = (t - 18.5) / 4.0;
    curX = smoothLerp(975, 870, progress);
    curY = smoothLerp(215, 530, progress);
    label = 'Ingesting 4.82 GB...';
  } else if (t < 24.5) {
    // Hovers on 'Show in Finder' button
    const progress = (t - 22.5) / 2.0;
    curX = smoothLerp(870, 870, progress);
    curY = smoothLerp(530, 565, progress);
    label = 'Show in Finder';
  } else if (t < 25.5) {
    // Clicks 'Show in Finder' at 25.0s
    curX = 870;
    curY = 565;
    if (t >= 24.9 && t <= 25.3) {
      isClicking = true;
      clickRippleKey = 4;
    }
  } else if (t < 27.5) {
    // Moves to Finder window ZIP icon
    const progress = (t - 25.5) / 2.0;
    curX = smoothLerp(870, 430, progress);
    curY = smoothLerp(565, 480, progress);
  } else if (t < 28.5) {
    // Double clicks ZIP archive at 28.0s
    curX = 430;
    curY = 480;
    if (t >= 27.9 && t <= 28.3) {
      isClicking = true;
      clickRippleKey = 5;
    }
    label = 'Archive Expanding...';
  } else if (t < 33.0) {
    // Moves slightly aside as folders spawn
    const progress = (t - 28.5) / 4.5;
    curX = smoothLerp(430, 720, progress);
    curY = smoothLerp(480, 200, progress);
  } else if (t < 39.5) {
    // Observing folder typing
    curX = 720;
    curY = 200;
  } else if (t < 40.5) {
    // Moves down to grab extracted raw media clips
    const progress = (t - 39.5) / 1.0;
    curX = smoothLerp(720, 560, progress);
    curY = smoothLerp(200, 480, progress);
    label = 'Select 4 Clips';
  } else if (t < 42.5) {
    // Drags clips up into 01_RAW FOOTAGE
    const progress = (t - 40.5) / 2.0;
    curX = smoothLerp(560, 450, progress);
    curY = smoothLerp(480, 200, progress);
    label = 'Drop in 01_RAW FOOTAGE';
    isClicking = true;
  } else if (t < 43.5) {
    // Drops clips onto 01_RAW FOOTAGE
    curX = 450;
    curY = 200;
    if (t >= 42.4 && t <= 42.7) {
      clickRippleKey = 6;
    }
  } else if (t < 46.0) {
    // Moves to center timeline
    const progress = (t - 43.5) / 2.5;
    curX = smoothLerp(450, 640, progress);
    curY = smoothLerp(200, 460, progress);
  } else if (t < 54.0) {
    // Inspects timeline & cuts
    const progress = (t - 46.0) / 8.0;
    curX = smoothLerp(640, 780, progress);
    curY = smoothLerp(460, 430, progress);
    if (t >= 47.0 && t <= 49.0) label = 'Razor Cut & Ripple Delete';
  } else {
    // Rests at bottom showing full view
    const progress = Math.min(1, (t - 54.0) / 4.0);
    curX = smoothLerp(780, 640, progress);
    curY = smoothLerp(430, 520, progress);
    label = 'Pipeline Ready';
  }

  // ==========================================================================
  // APPLICATION STATES DERIVATION
  // ==========================================================================
  // Phase 1: Notification & WhatsApp
  const notificationVisible = t < 5.0;
  const whatsAppVisible = t >= 4.5 && t < 12.8;
  const isWhatsAppLinkHovered = t >= 9.5 && t <= 11.8;

  // Phase 2: Google Drive & Download
  const driveVisible = t >= 12.0 && t < 26.5;
  const isDownloadBtnHovered = t >= 16.5 && t <= 18.2;
  const isDownloadActive = t >= 18.0 && t < 22.5;
  const downloadProgress = t < 18.0 ? 0 : t >= 22.5 ? 1.0 : (t - 18.0) / 4.5;
  const isDownloadComplete = t >= 22.5 && driveVisible;
  const isShowInFinderHovered = t >= 23.5 && t <= 25.4;

  // Phase 3: macOS Finder & Folders
  const finderVisible = t >= 25.5 && t < 45.0;
  const isExpandingZip = t >= 28.0 && t < 30.5;
  const zipExpansionProgress = t < 28.0 ? 0 : t >= 30.5 ? 1.0 : (t - 28.0) / 2.5;
  const zipExtracted = t >= 30.5;

  const showShortcutHUD = t >= 32.5 && t <= 39.0;

  // 4 Folders Typing Computations:
  // Folder 1: '01_RAW FOOTAGE' (14 chars)
  const f1_spawned = t >= 33.0;
  const f1_typing = t >= 33.2 && t < 34.4;
  const f1_progress = f1_typing ? (t - 33.2) / 1.2 : t >= 34.4 ? 1 : 0;
  const f1_len = Math.round(f1_progress * 14);

  // Folder 2: '02_ASSETS & SFX' (15 chars)
  const f2_spawned = t >= 34.8;
  const f2_typing = t >= 35.0 && t < 36.2;
  const f2_progress = f2_typing ? (t - 35.0) / 1.2 : t >= 36.2 ? 1 : 0;
  const f2_len = Math.round(f2_progress * 15);

  // Folder 3: '03_STORYBOARD' (13 chars)
  const f3_spawned = t >= 36.6;
  const f3_typing = t >= 36.8 && t < 38.0;
  const f3_progress = f3_typing ? (t - 36.8) / 1.2 : t >= 38.0 ? 1 : 0;
  const f3_len = Math.round(f3_progress * 13);

  // Folder 4: '04_FINAL RENDER' (15 chars)
  const f4_spawned = t >= 38.4;
  const f4_typing = t >= 38.6 && t < 39.8;
  const f4_progress = f4_typing ? (t - 38.6) / 1.2 : t >= 39.8 ? 1 : 0;
  const f4_len = Math.round(f4_progress * 15);

  const isDraggingClips = t >= 40.5 && t < 42.5;
  const clipsDropped = t >= 42.5;
  const f1_isDropTarget = (t >= 42.0 && t <= 43.5) || clipsDropped;

  const folders = [
    {
      id: 'f1',
      name: '01_RAW FOOTAGE',
      icon: 'film' as const,
      isSpawned: f1_spawned,
      isTyping: f1_typing,
      typedLength: f1_len,
      isDropTarget: f1_isDropTarget,
      itemCount: clipsDropped ? 4 : undefined,
    },
    {
      id: 'f2',
      name: '02_ASSETS & SFX',
      icon: 'audio' as const,
      isSpawned: f2_spawned,
      isTyping: f2_typing,
      typedLength: f2_len,
    },
    {
      id: 'f3',
      name: '03_STORYBOARD',
      icon: 'storyboard' as const,
      isSpawned: f3_spawned,
      isTyping: f3_typing,
      typedLength: f3_len,
    },
    {
      id: 'f4',
      name: '04_FINAL RENDER',
      icon: 'render' as const,
      isSpawned: f4_spawned,
      isTyping: f4_typing,
      typedLength: f4_len,
    },
  ];

  // Phase 4: NLE Timeline Workspace
  const nleVisible = t >= 44.0;
  const nleProgress = t < 44.0 ? 0 : Math.min(1, (t - 44.0) / 16.0);
  const showRazorCut = t >= 47.0;
  const showStoryboardCards = t >= 48.0;
  const isPipelineLocked = t >= 53.5;

  // Active App for Dock
  let activeDockApp: 'finder' | 'whatsapp' | 'drive' | 'nle' | 'none' = 'none';
  if (t < 5.0) activeDockApp = 'whatsapp';
  else if (t < 12.0) activeDockApp = 'whatsapp';
  else if (t < 26.0) activeDockApp = 'drive';
  else if (t < 44.0) activeDockApp = 'finder';
  else activeDockApp = 'nle';

  return {
    currentTime,
    duration: 60,
    isPlaying,
    speed,
    soundEnabled,
    togglePlay,
    seek,
    replay,
    setSpeed,
    toggleSound,

    // Camera & Cursor
    camera: { scale: camScale, x: camX, y: camY } as CameraState,
    cursor: {
      x: curX,
      y: curY,
      isClicking,
      clickRippleKey,
      label,
      visible: true,
    } as CursorState,

    // UI States
    notificationVisible,
    whatsAppVisible,
    isWhatsAppLinkHovered,
    driveVisible,
    isDownloadBtnHovered,
    downloadProgress,
    isDownloadActive,
    isDownloadComplete,
    isShowInFinderHovered,
    finderVisible,
    zipExtracted,
    isExpandingZip,
    zipExpansionProgress,
    showShortcutHUD,
    folders,
    isDraggingClips,
    clipsDropped,
    nleVisible,
    nleProgress,
    showRazorCut,
    showStoryboardCards,
    isPipelineLocked,
    activeDockApp,
  };
}
