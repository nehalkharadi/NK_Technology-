'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const N_PATH =
  'M 220 490 L 220 110 L 306 110 L 474 345 L 474 110 L 560 110 L 560 490 L 474 490 L 306 255 L 306 490 Z';
const K_PATH =
  'M 630 490 L 630 110 L 716 110 L 716 265 L 860 110 L 972 110 L 792 292 L 980 490 L 866 490 L 716 336 L 716 490 Z';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  const finishPreloader = () => {
    setIsLoading(false);
    document.body.style.overflow = '';
    if (typeof window !== 'undefined') {
      window.__nkPreloaderDone = true;
      window.dispatchEvent(new Event('nk:preloader-done'));
    }
  };

  useEffect(() => {
    // Disable scroll while preloader is active
    document.body.style.overflow = 'hidden';

    // Hold time to allow NK background lines and logo to animate cleanly
    const timer = setTimeout(() => {
      finishPreloader();
    }, 2800);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
          }}
          onClick={finishPreloader}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#000000] p-6 select-none overflow-hidden cursor-pointer"
        >
          {/* Animated Background: Giant NK Wireframe Lines & Kinetic Trace Motion on Pure Black */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            {/* Subtle Kinetic Horizontal Speed Lines (Full Viewport Width Sweep) */}
            <div className="absolute inset-0 flex flex-col justify-between py-12 sm:py-16 opacity-55">
              {[0, 1, 2, 3, 4].map((row) => (
                <div key={row} className="relative w-full h-px bg-white/[0.04] overflow-hidden">
                  <motion.div
                    initial={{ x: row % 2 === 0 ? '-30vw' : '115vw' }}
                    animate={{ x: row % 2 === 0 ? '115vw' : '-30vw' }}
                    transition={{
                      duration: 2.2 + row * 0.35,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className={`h-full w-44 sm:w-72 will-change-transform ${
                      row % 2 === 0
                        ? 'bg-gradient-to-r from-transparent via-[var(--color-signal)]/65 to-transparent'
                        : 'bg-gradient-to-r from-transparent via-white/40 to-transparent'
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Primary Giant NK Architectural Line-Art SVG with Motion */}
            <motion.svg
              viewBox="0 0 1200 600"
              fill="none"
              initial={{ scale: 0.94, opacity: 0.85 }}
              animate={{ scale: 1.05, opacity: 1 }}
              transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-[125vw] sm:w-[95vw] max-w-[1380px] h-auto will-change-transform"
            >
              <defs>
                <filter id="nk-line-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Outer Echo Wireframe (Subtle Scaled NK Silhouette) */}
              <g transform="translate(600 300) scale(1.1) translate(-600 -300)">
                <motion.path
                  d={N_PATH}
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.path
                  d={K_PATH}
                  stroke="rgba(41, 217, 255, 0.12)"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                />
              </g>

              {/* Main Crisp NK Base Wireframe Lines */}
              <motion.path
                d={N_PATH}
                stroke="rgba(255, 255, 255, 0.18)"
                strokeWidth="1.5"
                strokeLinejoin="miter"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d={K_PATH}
                stroke="rgba(41, 217, 255, 0.25)"
                strokeWidth="1.5"
                strokeLinejoin="miter"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.15, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Continuous Kinetic Laser Trace Moving Along N and K Lines */}
              <motion.path
                d={N_PATH}
                stroke="rgba(255, 255, 255, 0.65)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="280 1872"
                filter="url(#nk-line-glow)"
                initial={{ strokeDashoffset: 2152 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
              <motion.path
                d={K_PATH}
                stroke="#29d9ff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="280 1763"
                filter="url(#nk-line-glow)"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: -2043 }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* Architectural Horizontal Guide Lines Aligned With N & K Geometry */}
              <motion.line
                x1="80"
                y1="110"
                x2="1120"
                y2="110"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.line
                x1="80"
                y1="490"
                x2="1120"
                y2="490"
                stroke="rgba(41, 217, 255, 0.1)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.svg>
          </div>

          {/* Center Foreground Stage: Sequential Kinetic Logo Presentation */}
          <div className="relative flex flex-col items-center justify-center z-20 w-full max-w-5xl">
            {/* The Grand Animated Monogram: 'N' first, then 'K' */}
            <div className="relative flex items-center justify-center leading-[0.86] select-none z-10">
              {/* First: N slides & scales in */}
              <motion.span
                initial={{ opacity: 0, y: 70, scale: 0.75, filter: 'blur(16px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block font-black text-white text-[clamp(4.2rem,18vw,14.5rem)] tracking-[-0.04em]"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
              >
                N
              </motion.span>

              {/* Second: K drops in with electric cyan glow */}
              <motion.span
                initial={{ opacity: 0, y: 70, scale: 0.75, filter: 'blur(16px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.85, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block font-black text-[var(--color-signal)] text-[clamp(4.2rem,18vw,14.5rem)] tracking-[-0.04em] drop-shadow-[0_0_28px_rgba(41,217,255,0.45)]"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
              >
                K
              </motion.span>
            </div>

            {/* Third: TECHNOLOGIES wordmark animates up */}
            <motion.div
              initial={{ opacity: 0, y: 35, letterSpacing: '0.35em', filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.2em', filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 sm:mt-2 font-black uppercase text-[clamp(1.1rem,4.2vw,3.35rem)] leading-none select-none flex items-center justify-center z-10"
              style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
            >
              <span className="text-white">TECHNO</span>
              <span className="text-[var(--color-signal)] drop-shadow-[0_0_18px_rgba(41,217,255,0.4)]">LOGIES</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
