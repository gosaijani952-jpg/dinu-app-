import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { EditorsEngineShowcase } from './components/editors-engine/EditorsEngineShowcase';

// ============================================================================
// DATA ARRAYS FOR VIDEO EDITOR PORTFOLIO
// Easily drop your own video thumbnails, links, titles, and categories here!
// ============================================================================

export interface ProjectItem {
  id: string;
  tag: string;           // Displayed in top-center (e.g., "PROJECT 01")
  title: string;         // Project name
  category: string;      // Genre / Category (e.g., "Commercial", "Music Video")
  thumbnailSrc?: string; // Optional image thumbnail URL (leave empty for placeholder slot)
  videoSrc?: string;     // Video URL or embed link (e.g., YouTube, Vimeo, MP4)
  duration?: string;     // Duration timestamp (e.g., "04:12")
}

// Exactly 9 Long-Form Projects (3 columns × 3 rows, 16:9 aspect ratio)
export const longFormProjects: ProjectItem[] = [
  {
    id: 'lf-01',
    tag: 'PROJECT 01',
    title: 'Kinetic Horizon',
    category: 'Commercial Film',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '03:45',
  },
  {
    id: 'lf-02',
    tag: 'PROJECT 02',
    title: 'Neon Odyssey',
    category: 'Music Video',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '04:18',
  },
  {
    id: 'lf-03',
    tag: 'PROJECT 03',
    title: 'Velocita GT',
    category: 'Automotive Promo',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '02:30',
  },
  {
    id: 'lf-04',
    tag: 'PROJECT 04',
    title: 'Solitary Echoes',
    category: 'Narrative Short',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '11:24',
  },
  {
    id: 'lf-05',
    tag: 'PROJECT 05',
    title: 'Verve Studio Brand',
    category: 'Brand Manifesto',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '01:50',
  },
  {
    id: 'lf-06',
    tag: 'PROJECT 06',
    title: 'Tokyo Nocturne',
    category: 'Cinematic Travelogue',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '05:12',
  },
  {
    id: 'lf-07',
    tag: 'PROJECT 07',
    title: 'Apex Esports Final',
    category: 'Broadcast Trailer',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '02:15',
  },
  {
    id: 'lf-08',
    tag: 'PROJECT 08',
    title: 'Solaris Launch',
    category: 'Tech Keynote Film',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '06:05',
  },
  {
    id: 'lf-09',
    tag: 'PROJECT 09',
    title: 'Architects of Sound',
    category: 'Mini-Documentary',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '08:40',
  },
];

// Exactly 15 Short-Form Projects (5 columns × 3 rows, 9:16 aspect ratio)
export const shortFormProjects: ProjectItem[] = [
  {
    id: 'sf-01',
    tag: 'PROJECT 01',
    title: 'Cyberpunk Teaser',
    category: 'TikTok / Reel',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:28',
  },
  {
    id: 'sf-02',
    tag: 'PROJECT 02',
    title: 'Sneaker Drop Kinetic',
    category: 'Product Reel',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:15',
  },
  {
    id: 'sf-03',
    tag: 'PROJECT 03',
    title: 'Luxury Watch Macro',
    category: 'Commercial Cut',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:30',
  },
  {
    id: 'sf-04',
    tag: 'PROJECT 04',
    title: 'Hyperlapse Drift',
    category: 'Viral Social',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:18',
  },
  {
    id: 'sf-05',
    tag: 'PROJECT 05',
    title: 'Urban Rhythm',
    category: 'Music Reel',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:45',
  },
  {
    id: 'sf-06',
    tag: 'PROJECT 06',
    title: 'Formula Velocity',
    category: 'Motorsport Social',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:22',
  },
  {
    id: 'sf-07',
    tag: 'PROJECT 07',
    title: 'Glassmorphism UI',
    category: 'SaaS Promo',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:35',
  },
  {
    id: 'sf-08',
    tag: 'PROJECT 08',
    title: 'Night Runner',
    category: 'Fitness Campaign',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:20',
  },
  {
    id: 'sf-09',
    tag: 'PROJECT 09',
    title: 'Audio Visualizer',
    category: 'Beat Drop Reel',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:15',
  },
  {
    id: 'sf-10',
    tag: 'PROJECT 10',
    title: 'Glitch Typography',
    category: 'Title Sequence',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:25',
  },
  {
    id: 'sf-11',
    tag: 'PROJECT 11',
    title: 'Streetwear Capsule',
    category: 'Fashion Lookbook',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:32',
  },
  {
    id: 'sf-12',
    tag: 'PROJECT 12',
    title: 'Cyber Pulse 3D',
    category: 'VFX Showcase',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:19',
  },
  {
    id: 'sf-13',
    tag: 'PROJECT 13',
    title: 'Architectural Shadow',
    category: 'Design Reel',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:40',
  },
  {
    id: 'sf-14',
    tag: 'PROJECT 14',
    title: 'Midnight Coffee',
    category: 'Lifestyle Promo',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:26',
  },
  {
    id: 'sf-15',
    tag: 'PROJECT 15',
    title: 'Neon Drift Finale',
    category: 'Shortform Highlight',
    thumbnailSrc: '',
    videoSrc: '',
    duration: '00:30',
  },
];

// ============================================================================
// DATA ARRAY FOR CLIENT REVIEWS (High-End Agency Testimonial Deck)
// ============================================================================

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  highlightMetric?: string;
}

export const clientReviews: ClientReview[] = [
  {
    id: 'rev-01',
    quote:
      "The retention curves on our YouTube long-forms jumped from 38% to 61% in the first three weeks. The pacing feels effortless, every micro-hook is placed with surgical precision, and the visual rhythm never lets the viewer's attention drop.",
    author: 'Marcus Vance',
    role: 'CEO, Apex Creator Studio',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    highlightMetric: '61% Avg. Retention',
  },
  {
    id: 'rev-02',
    quote:
      'Finding an editor who understands sound design as well as visual storytelling is nearly impossible. Every capacitor pop, subtle riser, and tactile foley hit feels high-budget and intentional. We crossed 14M views on our latest commercial drop.',
    author: 'Elena Rostova',
    role: 'Founder, ViralScale Media',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    highlightMetric: '14.2M Views Gained',
  },
  {
    id: 'rev-03',
    quote:
      'Turned our complex SaaS product explainers into cinematic masterpieces. The custom motion graphics and Apple VisionOS-grade typography elevated our entire brand identity beyond what traditional agency teams delivered.',
    author: 'Julian Thorne',
    role: 'Head of Content, Nova Brands',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    highlightMetric: '3.4x Conversion Lift',
  },
  {
    id: 'rev-04',
    quote:
      'The turnaround speed without sacrificing a single frame of quality is unbelievable. Our documentary mini-series received immediate praise from industry veterans for its color grade and narrative rhythm.',
    author: 'Sarah Chen',
    role: 'Executive Producer, Pulse Network',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    highlightMetric: '100% On-Time Delivery',
  },
  {
    id: 'rev-05',
    quote:
      'Our short-form reels used to stall around 40k views. After restructuring the first 3-second visual hooks and dynamic captions, our average reel is sitting at 850k+ with two surpassing 4 million. Best investment in our media stack.',
    author: 'Liam Kincaid',
    role: 'Creator (4.2M Subscribers)',
    avatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
    highlightMetric: '4.8M Viral Peak',
  },
];

type TabType = 'long' | 'short';

export default function App() {
  const [viewMode, setViewMode] = useState<'showcase' | 'portfolio'>('showcase');
  const [activeTab, setActiveTab] = useState<TabType>('long');
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [cameraTransform, setCameraTransform] = useState<{
    scale: number;
    x: number;
    y: number;
  }>({ scale: 1, x: 0, y: 0 });

  // Custom Cursor Follower & Hover State
  const [isHoveringCard, setIsHoveringCard] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Apple-grade smooth spring physics for cursor follower
  const cursorSpringX = useSpring(mouseX, { stiffness: 250, damping: 28 });
  const cursorSpringY = useSpring(mouseY, { stiffness: 250, damping: 28 });

  // Subtle Flat 2D Cursor Pan Drift (-15px to +15px) when zoomed in
  const driftXTarget = useMotionValue(0);
  const driftYTarget = useMotionValue(0);
  const springDriftX = useSpring(driftXTarget, { stiffness: 120, damping: 24 });
  const springDriftY = useSpring(driftYTarget, { stiffness: 120, damping: 24 });

  // Container & Card Refs for exact 2D center offset calculation
  const gridContainerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const isZoomed = activeCardId !== null;

  // Reset zoom camera smoothly
  const handleResetZoom = useCallback(() => {
    setActiveCardId(null);
    setCameraTransform({ scale: 1, x: 0, y: 0 });
    driftXTarget.set(0);
    driftYTarget.set(0);
  }, [driftXTarget, driftYTarget]);

  // Handle switching tabs
  const handleTabChange = (tab: TabType) => {
    if (tab !== activeTab) {
      handleResetZoom();
      setActiveTab(tab);
    }
  };

  // Keyboard Escape listener to reset camera
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isZoomed) {
        handleResetZoom();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isZoomed, handleResetZoom]);

  // Window resize resets zoom to prevent offset drift
  useEffect(() => {
    const handleResize = () => {
      if (isZoomed) {
        handleResetZoom();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isZoomed, handleResetZoom]);

  // Mouse move listener: Updates cursor follower and calculates flat 2D drift
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cursorVisible) setCursorVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (isZoomed) {
        // Flat 2D pan drift (-15px to +15px on x and y only)
        const normX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
        const normY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
        driftXTarget.set(-normX * 15);
        driftYTarget.set(-normY * 15);
      } else {
        driftXTarget.set(0);
        driftYTarget.set(0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorVisible, isZoomed, mouseX, mouseY, driftXTarget, driftYTarget]);

  // Exact 2D Card Center Calculation
  // Calculates card's unscaled center relative to container center
  const handleCardClick = (projectId: string, index: number) => {
    // If clicking the currently active zoomed card, smoothly reset zoom
    if (activeCardId === projectId) {
      handleResetZoom();
      return;
    }

    const cardEl = cardRefs.current[index];
    const containerEl = gridContainerRef.current;

    if (!cardEl || !containerEl) return;

    // Traverse offset parent chain up to container to get unscaled layout position
    let curr: HTMLElement | null = cardEl;
    let offsetLeft = 0;
    let offsetTop = 0;

    while (curr && curr !== containerEl) {
      offsetLeft += curr.offsetLeft;
      offsetTop += curr.offsetTop;
      curr = curr.offsetParent as HTMLElement | null;
    }

    const cardCenterX = offsetLeft + cardEl.offsetWidth / 2;
    const cardCenterY = offsetTop + cardEl.offsetHeight / 2;

    const containerCenterX = containerEl.clientWidth / 2;
    const containerCenterY = containerEl.clientHeight / 2;

    const dx = cardCenterX - containerCenterX;
    const dy = cardCenterY - containerCenterY;

    // Zoom specifications:
    // Long Form: scale 2.0
    // Short Form: scale 1.7
    const targetScale = activeTab === 'long' ? 2.0 : 1.7;

    // Transform formula for center-origin transform:
    // Target translation to place clicked card dead-center in the viewport
    const targetX = -targetScale * dx;
    const targetY = -targetScale * dy;

    setActiveCardId(projectId);
    setCameraTransform({
      scale: targetScale,
      x: targetX,
      y: targetY,
    });
  };

  if (viewMode === 'showcase') {
    return <EditorsEngineShowcase onSwitchToPortfolio={() => setViewMode('portfolio')} />;
  }

  return (
    <div className="relative min-h-screen w-full bg-[#07040C] text-white selection:bg-purple-600/30 selection:text-white flex flex-col justify-start">
      {/* ==================================================================== */}
      {/* CUSTOM CIRCLE CURSOR FOLLOWER                                        */}
      {/* ==================================================================== */}
      <motion.div
        aria-hidden="true"
        className="w-8 h-8 rounded-full border border-white/35 bg-white/5 backdrop-blur-[2px] pointer-events-none fixed z-50 top-0 left-0"
        style={{
          x: cursorSpringX,
          y: cursorSpringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHoveringCard ? 1.35 : 1.0,
          borderColor: isHoveringCard
            ? 'rgba(255, 255, 255, 0.60)'
            : 'rgba(255, 255, 255, 0.35)',
          opacity: cursorVisible ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
      />

      {/* ==================================================================== */}
      {/* SUBTLE EDGE VIGNETTE OVERLAY (Strictly NO blur on cards)             */}
      {/* ==================================================================== */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 pointer-events-none z-30 transition-opacity duration-500 ease-out ${
          isZoomed ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at center, transparent 48%, rgba(5, 2, 10, 0.45) 78%, rgba(3, 1, 6, 0.78) 100%)',
        }}
      />

      {/* Ambient Lighting: Soft radial gradient in center of viewport */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, #160D29 0%, #0A0612 55%, #060309 100%)',
        }}
      />

      {/* Surface Texture: Subtle noise / grain pattern overlay */}
      <div className="fixed inset-0 pointer-events-none bg-noise-overlay opacity-[0.04] z-[1]" />

      {/* Cinema Mode Floating Exit Badge (Visible only when zoomed in) */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-40"
          >
            <button
              type="button"
              onClick={handleResetZoom}
              className="px-4 py-1.5 rounded-full bg-[#120E1F]/90 border border-white/20 backdrop-blur-md text-xs text-white/80 flex items-center gap-2 shadow-2xl hover:border-white/40 hover:text-white transition-all cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              <span>
                Cinema View • Click empty space or press{' '}
                <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] font-mono border border-white/15">
                  Esc
                </kbd>{' '}
                to exit
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================================================================== */}
      {/* SECTION 1: VIDEO EDITING PORTFOLIO GRID                              */}
      {/* ==================================================================== */}
      <main className="relative z-10 w-full flex flex-col items-center pt-10 sm:pt-14 pb-20 px-4 sm:px-6 lg:px-8">
        {/* TOP HEADER & APPLE-STYLE SEGMENTED PILL SWITCHER */}
        <header className="flex flex-col items-center w-full max-w-[1400px]">
          {/* Showcase Switcher Bar */}
          <div className="w-full flex items-center justify-between mb-8 px-2">
            <button
              type="button"
              onClick={() => setViewMode('showcase')}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-violet-600/30 to-indigo-600/30 hover:from-violet-600/50 hover:to-indigo-600/50 border border-violet-400/40 text-violet-200 text-xs font-mono font-medium flex items-center gap-2.5 shadow-lg transition-all cursor-pointer group"
            >
              <span className="w-2 h-2 rounded-full bg-violet-400 group-hover:animate-ping" />
              <span>← Return to The Editor&apos;s Engine (60s macOS Showcase)</span>
            </button>
            <div className="text-xs text-white/40 font-mono hidden sm:block">
              Portfolio Archive &amp; Reviews Deck
            </div>
          </div>

          {/* Apple-Style Segmented Control */}
          <div
            role="tablist"
            aria-label="Portfolio Category Toggle"
            className="relative flex items-center p-[4px] rounded-full bg-[#0A0714] border border-[rgba(139,92,246,0.22)] shadow-[inset_0_1px_4px_rgba(0,0,0,0.8)]"
          >
            {/* Long Form Button */}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'long'}
              onClick={() => handleTabChange('long')}
              className={`relative z-10 px-6 py-2 text-sm transition-colors duration-200 select-none outline-none focus-visible:ring-1 focus-visible:ring-purple-400 rounded-full cursor-pointer ${
                activeTab === 'long'
                  ? 'text-[#FFFFFF] font-medium'
                  : 'text-[#7E7B8C] font-normal hover:text-[#A8A5B7]'
              }`}
            >
              {activeTab === 'long' && (
                <motion.div
                  layoutId="applePillBubble"
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 32,
                  }}
                  className="absolute inset-0 bg-[#252230] border border-[rgba(255,255,255,0.08)] rounded-full -z-10 shadow-sm"
                />
              )}
              Long Form
            </button>

            {/* Short Form Button */}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'short'}
              onClick={() => handleTabChange('short')}
              className={`relative z-10 px-6 py-2 text-sm transition-colors duration-200 select-none outline-none focus-visible:ring-1 focus-visible:ring-purple-400 rounded-full cursor-pointer ${
                activeTab === 'short'
                  ? 'text-[#FFFFFF] font-medium'
                  : 'text-[#7E7B8C] font-normal hover:text-[#A8A5B7]'
              }`}
            >
              {activeTab === 'short' && (
                <motion.div
                  layoutId="applePillBubble"
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 32,
                  }}
                  className="absolute inset-0 bg-[#252230] border border-[rgba(255,255,255,0.08)] rounded-full -z-10 shadow-sm"
                />
              )}
              Short Form
            </button>
          </div>
        </header>

        {/* Section Separation Line */}
        <div
          aria-hidden="true"
          className="w-full max-w-[1400px] h-[1px] my-8"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.18) 50%, transparent 100%)',
          }}
        />

        {/* VIEWPORT STAGE & FLAT 2D CAMERA ZOOM/PAN STAGE */}
        <div
          onClick={(e) => {
            // Clicking empty background space on the stage resets camera zoom
            if (e.target === e.currentTarget && isZoomed) {
              handleResetZoom();
            }
          }}
          className="w-full relative overflow-hidden py-4 flex items-center justify-center select-none"
        >
          <AnimatePresence mode="wait">
            {activeTab === 'long' ? (
              <motion.section
                key="long-form-section"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{
                  duration: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full max-w-[1400px] mx-auto flex items-center justify-center"
              >
                {/* FLAT 2D CAMERA ZOOM & PAN CONTAINER (ZERO 3D TILT) */}
                <motion.div
                  animate={{
                    scale: cameraTransform.scale,
                    x: cameraTransform.x,
                    y: cameraTransform.y,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 105,
                    damping: 24,
                    mass: 0.95,
                  }}
                  style={{
                    transformOrigin: 'center center',
                  }}
                  className="w-full"
                >
                  {/* Flat 2D Cursor Pan Drift Wrapper (-15px to +15px) */}
                  <motion.div
                    style={{
                      x: springDriftX,
                      y: springDriftY,
                    }}
                    ref={gridContainerRef}
                    className="relative grid grid-cols-3 gap-6 w-full"
                  >
                    {longFormProjects.map((project, index) => (
                      <StaticVideoCard
                        key={project.id}
                        project={project}
                        aspectRatioClass="aspect-video"
                        slotLabel="16:9 VIDEO SLOT"
                        isActive={activeCardId === project.id}
                        isZoomed={isZoomed}
                        onClick={() => handleCardClick(project.id, index)}
                        onResetZoom={handleResetZoom}
                        onHoverChange={setIsHoveringCard}
                        ref={(el) => {
                          cardRefs.current[index] = el;
                        }}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              </motion.section>
            ) : (
              <motion.section
                key="short-form-section"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{
                  duration: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full max-w-[1300px] mx-auto flex items-center justify-center"
              >
                {/* FLAT 2D CAMERA ZOOM & PAN CONTAINER (ZERO 3D TILT) */}
                <motion.div
                  animate={{
                    scale: cameraTransform.scale,
                    x: cameraTransform.x,
                    y: cameraTransform.y,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 105,
                    damping: 24,
                    mass: 0.95,
                  }}
                  style={{
                    transformOrigin: 'center center',
                  }}
                  className="w-full"
                >
                  {/* Flat 2D Cursor Pan Drift Wrapper (-15px to +15px) */}
                  <motion.div
                    style={{
                      x: springDriftX,
                      y: springDriftY,
                    }}
                    ref={gridContainerRef}
                    className="relative grid grid-cols-5 gap-5 w-full"
                  >
                    {shortFormProjects.map((project, index) => (
                      <StaticVideoCard
                        key={project.id}
                        project={project}
                        aspectRatioClass="aspect-[9/16]"
                        slotLabel="9:16 REEL SLOT"
                        isActive={activeCardId === project.id}
                        isZoomed={isZoomed}
                        onClick={() => handleCardClick(project.id, index)}
                        onResetZoom={handleResetZoom}
                        onHoverChange={setIsHoveringCard}
                        ref={(el) => {
                          cardRefs.current[index] = el;
                        }}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* ==================================================================== */}
      {/* SECTION 2: SCROLL-TRIGGERED "WHAT CLIENTS SAY." REVIEWS SECTION      */}
      {/* ==================================================================== */}
      <ClientReviewsSection onHoverChange={setIsHoveringCard} />
    </div>
  );
}

// ============================================================================
// STATIC VIDEO CARD SHELL & HOVER HIGHLIGHTS (ZERO 3D TILT & NO BLUR)
// Razor-sharp 100% 2D plane with Apple VisionOS Play button & Hover Glow
// ============================================================================

interface StaticVideoCardProps {
  project: ProjectItem;
  aspectRatioClass: string;
  slotLabel: string;
  isActive: boolean;
  isZoomed: boolean;
  onClick: () => void;
  onResetZoom: () => void;
  onHoverChange: (isHovering: boolean) => void;
  ref: (el: HTMLDivElement | null) => void;
}

function StaticVideoCard({
  project,
  aspectRatioClass,
  slotLabel,
  isActive,
  isZoomed: _isZoomed,
  onClick,
  onResetZoom,
  onHoverChange,
  ref,
}: StaticVideoCardProps) {
  return (
    <div
      ref={ref}
      data-project-id={project.id}
      data-video-src={project.videoSrc || ''}
      data-thumbnail-src={project.thumbnailSrc || ''}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      className={`group relative w-full ${aspectRatioClass} rounded-[16px] overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-300 ease-out select-none ${
        isActive
          ? 'border border-purple-400/80 shadow-[0_0_35px_rgba(139,92,246,0.32),inset_0_0_20px_rgba(255,255,255,0.06)]'
          : 'border border-[rgba(255,255,255,0.22)] hover:border-white/55 hover:shadow-[0_0_30px_rgba(139,92,246,0.18),inset_0_0_20px_rgba(255,255,255,0.04)]'
      }`}
      style={{
        background: 'linear-gradient(145deg, #161224 0%, #0C0914 100%)',
      }}
    >
      {/* Subtle surface brightness lift on hover */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.03] transition-colors duration-300 pointer-events-none z-[1]" />

      {/* Optional User Image/Video Thumbnail Layer (if provided) */}
      {project.thumbnailSrc ? (
        <img
          src={project.thumbnailSrc}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
      ) : null}

      {/* Internal Card Chrome */}
      {/* Top Bar: p-3.5 flex items-center justify-between */}
      <div className="p-3.5 flex items-center justify-between z-10 relative">
        {/* Top-Left: Minimal geometric brand mark/icon (14px, white at 80% opacity) */}
        <div
          className="w-[14px] h-[14px] flex items-center justify-center shrink-0"
          style={{ color: 'rgba(255, 255, 255, 0.8)' }}
          title="Brand Mark"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[14px] h-[14px]"
          >
            <path
              d="M7 1.5L12.5 7L7 12.5L1.5 7L7 1.5Z"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <circle cx="7" cy="7" r="1.5" fill="currentColor" />
          </svg>
        </div>

        {/* Top-Center: Subtle uppercase category tag (10px, tracking-widest, text-white/50) */}
        <span
          className={`text-[10px] tracking-widest uppercase font-mono font-medium transition-colors duration-200 ${
            isActive ? 'text-purple-300' : 'text-white/50 group-hover:text-white/75'
          }`}
        >
          {project.tag}
        </span>

        {/* Top-Right: Minimal two-line menu icon (=, two small parallel horizontal bars) */}
        <div
          className="flex flex-col justify-center items-end gap-[3px] w-[14px] h-[14px] shrink-0"
          title="Menu"
        >
          <span className="w-[12px] h-[1.5px] bg-white/70 group-hover:bg-white rounded-full block transition-colors" />
          <span className="w-[12px] h-[1.5px] bg-white/70 group-hover:bg-white rounded-full block transition-colors" />
        </div>
      </div>

      {/* Center Area: Clean empty video slot with Apple VisionOS Play / Close Button */}
      <div className="flex-1 flex flex-col items-center justify-center relative p-4 z-10">
        {/* Apple VisionOS Frosted-Glass Circular Play Button */}
        <div className="relative flex items-center justify-center">
          {isActive ? (
            /* Active / Playing State: Close/Pause control button */
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onResetZoom();
              }}
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-xl border border-white/40 flex items-center justify-center text-white transition-all duration-200 shadow-xl cursor-pointer"
              title="Close Cinema View"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          ) : (
            /* Idle Hover State: Reveals on group-hover */
            <div
              className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-xl border border-white/30 flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-xl"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-white ml-0.5"
              >
                <path d="M7 4.5V19.5L19 12L7 4.5Z" />
              </svg>
            </div>
          )}
        </div>

        {/* Subtle centered slot label */}
        <div className="mt-2.5 opacity-35 group-hover:opacity-55 transition-opacity">
          <span className="text-[10px] font-mono tracking-widest text-white/70 uppercase">
            {slotLabel}
          </span>
        </div>
      </div>

      {/* Bottom Area: Bottom-Right Badge (26px circular dark glass pill with three tiny horizontal dots) */}
      <div className="absolute bottom-3 right-3 z-10">
        <div
          className="w-[26px] h-[26px] rounded-full bg-black/50 border border-white/15 backdrop-blur-sm flex items-center justify-center select-none group-hover:border-white/30 transition-colors"
          title="More options"
        >
          <span className="inline-flex gap-[2.5px] items-center">
            <span className="w-[2.5px] h-[2.5px] rounded-full bg-white/75" />
            <span className="w-[2.5px] h-[2.5px] rounded-full bg-white/75" />
            <span className="w-[2.5px] h-[2.5px] rounded-full bg-white/75" />
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SECTION 2 COMPONENT: "WHAT CLIENTS SAY." CLIENT REVIEWS DECK
// Scroll-Triggered Clip-Mask Unblur, Stacked Tilted Card Deck & Tactile Shuffle
// ============================================================================

interface ClientReviewsSectionProps {
  onHoverChange: (isHovering: boolean) => void;
}

function ClientReviewsSection({ onHoverChange }: ClientReviewsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalReviews = clientReviews.length;
  const currentReview = clientReviews[currentIndex];
  const nextReview = clientReviews[(currentIndex + 1) % totalReviews];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % totalReviews);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + totalReviews) % totalReviews);
  };

  // Card shuffle animation variants matching physical card deck peel physics
  const cardVariants: Record<string, any> = {
    enter: (dir: number) => ({
      rotate: dir > 0 ? -2.6 : 2.6,
      scale: 0.97,
      opacity: 0.65,
    }),
    center: {
      rotate: 0,
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 210,
        damping: 24,
        mass: 0.85,
      },
    },
    exit: (dir: number) => ({
      rotate: dir > 0 ? 3.2 : -3.2,
      scale: 0.96,
      opacity: 0,
      transition: {
        duration: 0.42,
        ease: [0.32, 0, 0.67, 0],
      },
    }),
  };

  return (
    <section className="min-h-screen w-full relative flex flex-col items-center justify-center py-28 px-6 overflow-hidden select-none">
      {/* ==================================================================== */}
      {/* 1. SEAMLESS SCROLL TRANSITION GLOW & SYMMETRICAL RADIAL BLOOMS       */}
      {/* ==================================================================== */}
      {/* Top Section Divider Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-transparent via-[#140D25]/30 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 max-w-[900px] h-[1px] bg-gradient-to-r from-transparent via-violet-500/25 to-transparent pointer-events-none"
      />

      {/* Symmetrical Side Radial Blooms (Amethyst / Violet atmosphere) */}
      <div
        aria-hidden="true"
        className="absolute left-[-12%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-violet-600/20 blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-[-12%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-purple-600/20 blur-[130px] pointer-events-none"
      />

      {/* ==================================================================== */}
      {/* 2. SCROLL-TRIGGERED HEADER & SIGNATURE CLIP-MASK UNBLUR TEXT REVEAL  */}
      {/* ==================================================================== */}
      <div className="flex flex-col items-center text-center relative z-20">
        {/* Eyebrow Label (PARTNER LOVE) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.35, once: false }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] font-mono uppercase tracking-[0.28em] text-violet-300/70 mb-4"
        >
          PARTNER LOVE
        </motion.div>

        {/* Main Heading (What clients say.) inside bottom clip-mask container */}
        <div className="overflow-hidden pb-3 mb-14">
          <motion.h2
            initial={{
              y: '75%',
              opacity: 0.15,
              filter: 'blur(14px)',
              scale: 0.98,
            }}
            whileInView={{
              y: '0%',
              opacity: 1,
              filter: 'blur(0px)',
              scale: 1,
            }}
            viewport={{ amount: 0.35, once: false }}
            transition={{
              duration: 0.85,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-5xl md:text-[64px] font-medium tracking-[-0.03em] text-white leading-[1.08] text-center"
          >
            What clients say.
          </motion.h2>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 3. STACKED TILTED REVIEW CARD DECK & 5. FLANKING NAVIGATION BUTTONS  */}
      {/* ==================================================================== */}
      <div className="relative w-full max-w-[650px] min-h-[390px] flex items-center justify-center z-20">
        {/* Back Card Layer 2 (Deepest Stack Card) */}
        <motion.div
          animate={{
            rotate: direction > 0 ? [2.1, 2.7, 2.1] : [2.1, 1.5, 2.1],
            scale: 0.985,
            y: 6,
          }}
          transition={{
            duration: 0.45,
            ease: 'easeOut',
          }}
          className="absolute inset-0 rounded-[16px] bg-[#120C1F]/70 border border-white/[0.10] shadow-xl pointer-events-none z-10"
        />

        {/* Back Card Layer 1 (Middle Peek Card — Holds the Next Upcoming Review) */}
        <motion.div
          animate={{
            rotate: direction > 0 ? [-2.4, -3.0, -2.4] : [-2.4, -1.8, -2.4],
            scale: 0.992,
            y: 3,
          }}
          transition={{
            duration: 0.45,
            ease: 'easeOut',
          }}
          className="absolute inset-0 rounded-[16px] bg-[#160F26]/90 border border-white/[0.15] shadow-2xl pointer-events-none z-20 overflow-hidden p-9 md:p-11 opacity-70"
        >
          {/* Faint preview of next upcoming review content */}
          <div className="flex flex-col justify-between h-full opacity-35">
            <div className="grid grid-cols-[44px_1fr] gap-5 items-start">
              <div className="w-9 h-9 rounded-full bg-violet-500/25 flex items-center justify-center text-violet-300 text-lg font-serif">
                “
              </div>
              <p className="text-[14.5px] leading-[1.6] text-white/60 line-clamp-3">
                {nextReview.quote}
              </p>
            </div>
            <div className="flex items-center gap-4 pt-8 mt-auto">
              <div className="w-12 h-12 rounded-[10px] bg-white/10" />
              <div>
                <div className="text-[14px] font-semibold text-white/50">{nextReview.author}</div>
                <div className="text-[12px] text-white/30">{nextReview.role}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Front Active Card (z-30) */}
        <div className="relative w-full z-30">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={currentReview.id}
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              onMouseEnter={() => onHoverChange(true)}
              onMouseLeave={() => onHoverChange(false)}
              className="w-full min-h-[390px] rounded-[16px] bg-gradient-to-b from-[#1A132B] to-[#110C1D] border border-white/22 shadow-[0_28px_80px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.12)] p-9 md:p-11 flex flex-col justify-between relative backdrop-blur-sm"
            >
              {/* Top Content Row (Quote Icon + Review Paragraph) */}
              <div className="grid grid-cols-[44px_1fr] gap-5 items-start">
                {/* Left Quote Mark (“) */}
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-9 h-9 text-violet-400 drop-shadow-[0_0_12px_rgba(167,139,250,0.35)] shrink-0 mt-0.5"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

                {/* Right Review Copy */}
                <div>
                  <p className="text-[15px] md:text-[15.5px] leading-[1.68] text-white/88 font-normal tracking-[-0.005em]">
                    {currentReview.quote}
                  </p>
                  {currentReview.highlightMetric && (
                    <div className="inline-flex items-center gap-1.5 mt-3 px-2.5 py-1 rounded-md bg-violet-900/30 border border-violet-500/20 text-[11px] font-mono text-violet-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                      {currentReview.highlightMetric}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom-Left Client Profile Row */}
              <div className="flex items-center justify-between pt-10 mt-auto border-t border-white/[0.06]">
                <div className="flex items-center gap-4">
                  {/* Client Avatar */}
                  <img
                    src={currentReview.avatar}
                    alt={currentReview.author}
                    className="w-12 h-12 rounded-[10px] object-cover border border-white/20 shadow-md"
                    loading="lazy"
                  />
                  {/* Client Metadata */}
                  <div className="flex flex-col">
                    <span className="text-[14px] font-semibold text-white leading-tight">
                      {currentReview.author}
                    </span>
                    <span className="text-[12.5px] text-white/50 mt-0.5">
                      {currentReview.role}
                    </span>
                  </div>
                </div>

                {/* Counter indicator */}
                <div className="text-[11px] font-mono tracking-widest text-white/40">
                  <span className="text-white font-medium">0{currentIndex + 1}</span>
                  <span className="mx-1">/</span>
                  <span>0{totalReviews}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ================================================================== */}
        {/* 5. FLANKING CIRCULAR ARROW BUTTONS & HOVER INVERSION               */}
        {/* ================================================================== */}
        {/* Left Arrow Button */}
        <motion.button
          type="button"
          aria-label="Previous Review"
          onClick={handlePrev}
          whileTap={{ scale: 0.92 }}
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
          className="hidden md:flex w-12 h-12 rounded-full items-center justify-center bg-white/10 border border-white/25 text-white backdrop-blur-md shadow-lg transition-all duration-300 hover:bg-white hover:text-[#090510] hover:border-white hover:scale-108 hover:shadow-[0_0_25px_rgba(167,139,250,0.45)] cursor-pointer group absolute -left-20 bottom-16 z-30"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </motion.button>

        {/* Right Arrow Button */}
        <motion.button
          type="button"
          aria-label="Next Review"
          onClick={handleNext}
          whileTap={{ scale: 0.92 }}
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
          className="hidden md:flex w-12 h-12 rounded-full items-center justify-center bg-white/10 border border-white/25 text-white backdrop-blur-md shadow-lg transition-all duration-300 hover:bg-white hover:text-[#090510] hover:border-white hover:scale-108 hover:shadow-[0_0_25px_rgba(167,139,250,0.45)] cursor-pointer group absolute -right-20 bottom-16 z-30"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>

      {/* Mobile Flanking Arrow Buttons (Visible below md) */}
      <div className="flex md:hidden items-center justify-center gap-5 mt-10 z-30">
        <motion.button
          type="button"
          aria-label="Previous Review"
          onClick={handlePrev}
          whileTap={{ scale: 0.92 }}
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-white/10 border border-white/25 text-white backdrop-blur-md shadow-lg transition-all duration-300 hover:bg-white hover:text-[#090510] hover:border-white hover:scale-108 hover:shadow-[0_0_25px_rgba(167,139,250,0.45)] cursor-pointer group"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </motion.button>

        {/* Mini dot indicators for mobile */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
          {clientReviews.map((rev, i) => (
            <button
              key={rev.id}
              onClick={() => {
                setDirection(i > currentIndex ? 1 : -1);
                setCurrentIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentIndex ? 'w-5 bg-violet-400' : 'w-1.5 bg-white/30'
              }`}
              aria-label={`Jump to review ${i + 1}`}
            />
          ))}
        </div>

        <motion.button
          type="button"
          aria-label="Next Review"
          onClick={handleNext}
          whileTap={{ scale: 0.92 }}
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-white/10 border border-white/25 text-white backdrop-blur-md shadow-lg transition-all duration-300 hover:bg-white hover:text-[#090510] hover:border-white hover:scale-108 hover:shadow-[0_0_25px_rgba(167,139,250,0.45)] cursor-pointer group"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>
    </section>
  );
}
