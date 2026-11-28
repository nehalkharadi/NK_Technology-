'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import CutButton from './CutButton';

export default function Hero() {
  const heroRef = useRef(null);

  // Parallax scroll tracking for hero headline
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Opposing subtle horizontal drifts on scroll
  const heroX1 = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);
  const heroX2 = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const svgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const svgRotate = useTransform(scrollYProgress, [0, 1], [0, 6]);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-title"
      className="relative h-svh min-h-[46rem] overflow-clip bg-[var(--color-coal)] flex flex-col justify-between pt-32 pb-8 md:pt-36 md:pb-12"
    >
      {/* Background Architectural Grid and Fine Hairline Polygons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
        <div
          className="absolute -inset-8 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(rgba(245, 245, 242, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245, 245, 242, 0.04) 1px, transparent 1px)',
            backgroundSize: 'clamp(56px, 7vw, 120px) clamp(56px, 7vw, 120px)',
            maskImage: 'radial-gradient(ellipse 70% 60% at 60% 45%, #000 20%, transparent 75%)',
          }}
        />

        {/* Floating Architectural Vector */}
        <motion.svg
          style={{ y: svgY, rotate: svgRotate }}
          viewBox="0 0 333 320"
          className="absolute top-[6%] right-[-14%] h-[115%] w-auto md:right-[-4%] pointer-events-none opacity-40 will-change-transform"
          fill="none"
          stroke="rgba(245, 245, 242, 0.08)"
          strokeWidth="0.75"
        >
          <polygon points="0,0 83,0 83,117 0,196" />
          <polygon points="223,0 333,0 0,320 0,214" />
          <polygon points="175,170 320,318 215,318 121,223" />
        </motion.svg>
      </div>

      {/* Top Metadata Row */}
      <div className="gutter flex items-start justify-between gap-6 z-10 relative">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="label text-[var(--color-silver)]"
        >
          [ 01 // Digital Engineering Studio ]
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="label hidden text-right text-[var(--color-mute)] md:block"
        >
          [ Custom ERP · Sales CRM · Web Platforms · Automation ]
        </motion.p>
      </div>

      {/* Massive Kinetic Headline with Scroll Parallax Flow */}
      <div className="relative z-20 my-auto">
        <h1 id="hero-title" className="uppercase select-none">
          {/* Line 1: ENGINEERING with Upper White to Bottom Electric Blue Gradient & Flow Left on Scroll */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ x: heroX1 }}
            className="gutter block will-change-transform"
          >
            <span className="text-[clamp(2.5rem,12vw,13.2vw)] leading-[0.8] font-extrabold tracking-[-0.045em] text-dual-gradient">
              Engineering
            </span>
          </motion.div>

          {/* Spacer */}
          <div className="h-[clamp(1rem,3vw,3.25rem)]" />

          {/* Line 2: IN MOTION. Flows Right on Scroll */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ x: heroX2 }}
            className="gutter flex justify-end gap-[0.22em] text-[clamp(2.5rem,12vw,13.2vw)] leading-[0.8] font-extrabold tracking-[-0.045em] will-change-transform"
          >
            <span
              className="text-outline select-none"
              style={{
                '--knock': 'var(--color-coal)',
                '--stroke-c': 'rgba(245, 245, 242, 0.9)',
                '--stroke-w': '1.5px',
              }}
            >
              In
            </span>
            <span className="text-dual-gradient">
              Motion<span className="text-[var(--color-signal)]">.</span>
            </span>
          </motion.div>
        </h1>
      </div>

      {/* Bottom 3-Column Info & Action Bar */}
      <div className="gutter grid items-end gap-8 md:grid-cols-12 z-10 relative">
        {/* Left Column: Mission pitch */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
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
        <div className="relative flex justify-center md:col-span-2">
          <div className="hidden flex-col items-center gap-3 md:flex">
            <span className="label text-[var(--color-mute)] [writing-mode:vertical-rl]">Scroll</span>
            <span className="relative h-12 w-px overflow-hidden bg-white/15">
              <span className="absolute inset-x-0 top-0 h-1/3 animate-scroll-dot bg-[var(--color-signal)] shadow-[0_0_8px_var(--color-signal)]" />
            </span>
          </div>
        </div>

        {/* Right Column: Cut-Corner Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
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
