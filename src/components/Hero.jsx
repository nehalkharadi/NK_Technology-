'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import CutButton from './CutButton';

const FRAME_PATH =
  'M 140 160 L 980 160 L 1280 460 L 1280 660 L 440 660 L 140 360 Z';
const CHEVRON_PATH =
  'M 620 40 L 1060 40 L 1380 360 L 1060 680 L 620 680 L 940 360 Z';
const N_GUIDE_PATH =
  'M 140 680 L 140 160 L 520 660 L 520 120';

export default function Hero() {
  const heroRef = useRef(null);
  const [ready, setReady] = useState(false);

  // Wait for Preloader exit so Hero lines & "BUILDING THE FUTURE." animate cleanly as home opens
  useEffect(() => {
    if (typeof window !== 'undefined' && window.__nkPreloaderDone) {
      const immediate = setTimeout(() => setReady(true), 0);
      return () => clearTimeout(immediate);
    }

    const handleDone = () => setReady(true);
    window.addEventListener('nk:preloader-done', handleDone);

    // Safety fallback if navigated directly or event missed
    const fallback = setTimeout(() => setReady(true), 3100);

    return () => {
      window.removeEventListener('nk:preloader-done', handleDone);
      clearTimeout(fallback);
    };
  }, []);

  // Parallax scroll tracking for hero headline & background vectors
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Opposing subtle horizontal drifts on scroll
  const heroX1 = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);
  const heroX2 = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const svgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-title"
      className="relative h-svh min-h-[46rem] overflow-clip bg-[#000000] flex flex-col justify-between pt-32 pb-8 md:pt-36 md:pb-12"
    >
      {/* New Pure Black Kinetic Architectural Line-Motion Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden select-none"
        aria-hidden="true"
      >
        {/* Subtle Kinetic Horizontal Laser Sweep Tracks (Full Viewport Width) */}
        <div className="absolute inset-0 flex flex-col justify-evenly opacity-50">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="relative w-full h-px bg-white/[0.035] overflow-hidden">
              <motion.div
                initial={{ x: row % 2 === 0 ? '-30vw' : '115vw' }}
                animate={
                  ready
                    ? { x: row % 2 === 0 ? '115vw' : '-30vw' }
                    : { x: row % 2 === 0 ? '-30vw' : '115vw' }
                }
                transition={{
                  duration: 3.2 + row * 0.5,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: row * 0.25,
                }}
                className={`h-full w-44 sm:w-72 will-change-transform ${row % 2 === 0
                  ? 'bg-gradient-to-r from-transparent via-[var(--color-signal)]/55 to-transparent'
                  : 'bg-gradient-to-r from-transparent via-white/35 to-transparent'
                  }`}
              />
            </div>
          ))}
        </div>

        {/* Architectural Chamfered Frame & Forward Velocity Chevron Blueprint */}
        <motion.div
          style={{ y: svgY }}
          className="absolute inset-0 flex items-center justify-center will-change-transform"
        >
          <motion.svg
            viewBox="0 0 1440 800"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={ready ? { scale: 1, opacity: 1 } : { scale: 0.96, opacity: 0 }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full min-w-[960px]"
          >
            <defs>
              <filter id="hero-line-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* N-Geometry Architectural Guide Trace (Left-Center Anchor) */}
            <motion.path
              d={N_GUIDE_PATH}
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1.25"
              initial={{ pathLength: 0 }}
              animate={ready ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.25, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Chamfered Architectural Frame Base Line */}
            <motion.path
              d={FRAME_PATH}
              stroke="rgba(255, 255, 255, 0.11)"
              strokeWidth="1.25"
              strokeLinejoin="miter"
              initial={{ pathLength: 0 }}
              animate={ready ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.4, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Forward K-Inspired Velocity Chevron Base Line */}
            <motion.path
              d={CHEVRON_PATH}
              stroke="rgba(41, 217, 255, 0.18)"
              strokeWidth="1.5"
              strokeLinejoin="miter"
              initial={{ pathLength: 0 }}
              animate={ready ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.35, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Traveling Cyan Laser Pulse Along Chamfered Frame */}
            {ready && (
              <motion.path
                d={FRAME_PATH}
                stroke="#29d9ff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="340 2589"
                filter="url(#hero-line-glow)"
                initial={{ strokeDashoffset: 2929, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 0.85 }}
                transition={{
                  strokeDashoffset: { duration: 4.8, repeat: Infinity, ease: 'linear' },
                  opacity: { duration: 0.6, delay: 0.4 },
                }}
              />
            )}

            {/* Traveling White Laser Pulse Along Forward Chevron */}
            {ready && (
              <motion.path
                d={CHEVRON_PATH}
                stroke="rgba(255, 255, 255, 0.65)"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeDasharray="300 2390"
                filter="url(#hero-line-glow)"
                initial={{ strokeDashoffset: 0, opacity: 0 }}
                animate={{ strokeDashoffset: -2690, opacity: 0.8 }}
                transition={{
                  strokeDashoffset: { duration: 4.2, repeat: Infinity, ease: 'linear' },
                  opacity: { duration: 0.6, delay: 0.5 },
                }}
              />
            )}

            {/* Precision Center Horizon Line & Cyan Node Accents */}
            <motion.line
              x1="0"
              y1="360"
              x2="1440"
              y2="360"
              stroke="rgba(41, 217, 255, 0.08)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={ready ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.circle
              cx="940"
              cy="360"
              r="3.5"
              fill="#29d9ff"
              initial={{ scale: 0, opacity: 0 }}
              animate={ready ? { scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] } : { scale: 0, opacity: 0 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            />
            <motion.circle
              cx="1380"
              cy="360"
              r="3.5"
              fill="#ffffff"
              initial={{ scale: 0, opacity: 0 }}
              animate={ready ? { scale: [1, 1.4, 1], opacity: [0.35, 0.85, 0.35] } : { scale: 0, opacity: 0 }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            />
          </motion.svg>
        </motion.div>
      </div>

      {/* Top Metadata Row */}
      <div className="gutter flex items-start justify-between gap-6 z-10 relative">
        <motion.p
          initial={{ opacity: 0, y: -12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="label text-[var(--color-silver)]"
        >
          1 // Digital Engineering Studio
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: -12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="label hidden text-right text-[var(--color-mute)] md:block"
        >
          Custom ERP · Sales CRM · Web Platforms · Automation
        </motion.p>
      </div>

      {/* Massive Kinetic Headline: Opposing Horizontal Slide-In on Open + Scroll Parallax */}
      <div className="relative z-20 my-auto">
        <h1 id="hero-title" className="uppercase select-none">
          {/* Line 1: BUILDING glides in cleanly from Left -> Right into place */}
          <motion.div
            style={{ x: heroX1 }}
            className="gutter block will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, x: '-26vw', skewX: 5, filter: 'blur(10px)' }}
              animate={
                ready
                  ? { opacity: 1, x: '0vw', skewX: 0, filter: 'blur(0px)' }
                  : { opacity: 0, x: '-26vw', skewX: 5, filter: 'blur(10px)' }
              }
              transition={{ duration: 1.15, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block will-change-transform"
            >
              <span className="text-[clamp(2.5rem,12vw,13.2vw)] leading-[0.8] font-extrabold tracking-[-0.045em] text-dual-gradient">
                BUILDING
              </span>
            </motion.div>
          </motion.div>

          {/* Spacer */}
          <div className="h-[clamp(1rem,3vw,3.25rem)]" />

          {/* Line 2: THE FUTURE. glides in cleanly from Right -> Left into place */}
          <motion.div
            style={{ x: heroX2 }}
            className="gutter flex justify-end will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, x: '26vw', skewX: -5, filter: 'blur(10px)' }}
              animate={
                ready
                  ? { opacity: 1, x: '0vw', skewX: 0, filter: 'blur(0px)' }
                  : { opacity: 0, x: '26vw', skewX: -5, filter: 'blur(10px)' }
              }
              transition={{ duration: 1.2, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-end gap-[0.22em] text-[clamp(2.5rem,12vw,13.2vw)] leading-[0.8] font-extrabold tracking-[-0.045em] will-change-transform"
            >
              <span
                className="text-outline select-none"
                style={{
                  '--knock': '#000000',
                  '--stroke-c': 'rgba(245, 245, 242, 0.9)',
                  '--stroke-w': '1.5px',
                }}
              >
                THE
              </span>
              <span className="text-dual-gradient">
                FUTURE
                <motion.span
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={
                    ready
                      ? { scale: [0.4, 1.25, 1], opacity: 1 }
                      : { scale: 0.4, opacity: 0 }
                  }
                  transition={{ duration: 0.65, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block text-[var(--color-signal)]"
                >
                  .
                </motion.span>
              </span>
            </motion.div>
          </motion.div>
        </h1>
      </div>

      {/* Bottom 3-Column Info & Action Bar */}
      <div className="gutter grid items-end gap-8 md:grid-cols-12 z-10 relative">
        {/* Left Column: Mission pitch */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5"
        >
          <p className="text-[clamp(1.15rem,2vw,1.65rem)] leading-[1.2] font-semibold tracking-[-0.01em] text-[var(--color-paper)]">
            Intelligent digital systems engineered <br className="hidden sm:inline" />
            to accelerate modern enterprise.
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--color-silver)] font-normal">
            NK Technologies architects custom industrial software, ERP platforms, sales CRMs, and high-concurrency web applications built around your authentic operations.
          </p>
        </motion.div>

        {/* Center Column: Animated Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="relative flex justify-center md:col-span-2"
        >
          <div className="hidden flex-col items-center gap-3 md:flex">
            <span className="label text-[var(--color-mute)] [writing-mode:vertical-rl]">Scroll</span>
            <span className="relative h-12 w-px overflow-hidden bg-white/15">
              <span className="absolute inset-x-0 top-0 h-1/3 animate-scroll-dot bg-[var(--color-signal)] shadow-[0_0_8px_var(--color-signal)]" />
            </span>
          </div>
        </motion.div>

        {/* Right Column: Cut-Corner Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-3 md:col-span-5 md:justify-end"
        >
          <CutButton href="/contact" variant="primary" dataCursor="Start">
            Start a Project
          </CutButton>
          <CutButton href="/work" variant="outline" dataCursor="View">
            Explore Portfolio
          </CutButton>
        </motion.div>
      </div>
    </section>
  );
}
