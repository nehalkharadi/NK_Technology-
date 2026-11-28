'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Disable scroll while preloader is active
    document.body.style.overflow = 'hidden';

    // Hold time to allow N, K, and TECHNOLOGIES to animate and shine
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = '';
    }, 2600);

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
          onClick={() => {
            setIsLoading(false);
            document.body.style.overflow = '';
          }}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#050505] p-6 select-none overflow-hidden cursor-pointer"
        >
          {/* Subtle Ambient Film Grain & Architectural Grid */}
          <div className="absolute inset-0 pointer-events-none opacity-30">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(245, 245, 242, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(245, 245, 242, 0.035) 1px, transparent 1px)',
                backgroundSize: '56px 56px',
              }}
            />
          </div>

          {/* Center Stage: High-Impact, Sequential Kinetic Logo Presentation */}
          <div className="relative flex flex-col items-center justify-center z-20 w-full max-w-5xl">
            {/* 1. Concentric Tech Orbital Rings (Slowly Rotating) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
              {/* Outer Dashed Orbit */}
              <div className="size-[420px] sm:size-[620px] md:size-[800px] lg:size-[920px] rounded-full border border-white/5 border-dashed animate-[spin_50s_linear_infinite]" />
              {/* Inner Delicate Cyan Hairline Orbit */}
              <div className="size-[300px] sm:size-[460px] md:size-[600px] lg:size-[700px] rounded-full border border-[var(--color-signal)]/10 animate-[spin_35s_linear_infinite_reverse]" />
            </div>

            {/* 2. Soft Breathing Radial Glow Aura */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{
                scale: [0.95, 1.2, 0.95],
                opacity: [0.35, 0.8, 0.35],
              }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
              }}
              className="absolute size-[420px] sm:size-[620px] md:size-[800px] lg:size-[920px] rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(41,217,255,0.24) 0%, rgba(139,92,246,0.12) 42%, transparent 72%)',
                filter: 'blur(50px)',
              }}
            />

            {/* 3. The Grand Animated Monogram: 'N' first, then 'K' */}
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
                className="inline-block font-black text-[var(--color-signal)] text-[clamp(4.2rem,18vw,14.5rem)] tracking-[-0.04em] drop-shadow-[0_0_45px_rgba(41,217,255,0.75)]"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
              >
                K
              </motion.span>
            </div>

            {/* 4. Third: TECHNOLOGIES wordmark animates up */}
            <motion.div
              initial={{ opacity: 0, y: 35, letterSpacing: '0.35em', filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.2em', filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 sm:mt-2 font-black uppercase text-[clamp(1.1rem,4.2vw,3.35rem)] leading-none select-none flex items-center justify-center z-10"
              style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
            >
              <span className="text-white">TECHNO</span>
              <span className="text-[var(--color-signal)] drop-shadow-[0_0_25px_rgba(41,217,255,0.55)]">LOGIES</span>
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
