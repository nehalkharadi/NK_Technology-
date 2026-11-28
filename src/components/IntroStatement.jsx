'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function IntroStatement() {
  const containerRef = useRef(null);
  const stage1Ref = useRef(null);
  const stage2Ref = useRef(null);
  const stage3Ref = useRef(null);

  // Parallax scroll tracking for Stage 1
  const { scrollYProgress: stage1Scroll } = useScroll({
    target: stage1Ref,
    offset: ['start end', 'end start'],
  });
  const smoothStage1 = useSpring(stage1Scroll, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.001,
  });
  const headX1 = useTransform(smoothStage1, [0.15, 0.85], ['-3%', '10%']);
  const headX2 = useTransform(smoothStage1, [0.15, 0.85], ['6%', '-4%']);

  // Dedicated scroll tracking for Stage 2 (Kinetic 4 words reel)
  const { scrollYProgress: stage2Scroll } = useScroll({
    target: stage2Ref,
    offset: ['start end', 'end start'],
  });
  const smoothStage2 = useSpring(stage2Scroll, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.001,
  });

  // Row 1 (DISCOVER) & Row 3 (OPTIMIZE):
  // Starts outward on left (-10%), converges to center (0%), glides past to (+10%)
  const x1 = useTransform(smoothStage2, [0.1, 0.5, 0.9], ['-10%', '0%', '10%']);
  const x3 = useTransform(smoothStage2, [0.1, 0.5, 0.9], ['-10%', '0%', '10%']);

  // Row 2 (ARCHITECT) & Row 4 (SCALE):
  // Starts outward on right (+10%), converges to center (0%), glides past to (-10%)
  const x2 = useTransform(smoothStage2, [0.1, 0.5, 0.9], ['10%', '0%', '-10%']);
  const x4 = useTransform(smoothStage2, [0.1, 0.5, 0.9], ['10%', '0%', '-10%']);

  // Parallax scroll tracking for Stage 3
  const { scrollYProgress: stage3Scroll } = useScroll({
    target: stage3Ref,
    offset: ['start end', 'end start'],
  });
  const smoothStage3 = useSpring(stage3Scroll, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.001,
  });
  const botX1 = useTransform(smoothStage3, [0.15, 0.85], ['-3%', '8%']);
  const botX2 = useTransform(smoothStage3, [0.15, 0.85], ['5%', '-3%']);
  const botX3 = useTransform(smoothStage3, [0.15, 0.85], ['0%', '7%']);

  return (
    <section
      ref={containerRef}
      id="philosophy"
      aria-labelledby="intro-title"
      className="relative overflow-clip bg-[var(--color-ink)] border-b border-white/10"
    >
      {/* ======================================================== */}
      {/* PART 1 OF 3: WE DON'T JUST WRITE CODE.                  */}
      {/* Dedicated full-viewport stage                          */}
      {/* ======================================================== */}
      <div
        ref={stage1Ref}
        className="min-h-[75vh] md:min-h-screen flex flex-col justify-center gutter py-16 sm:py-20 md:py-32 relative border-b border-white/5"
      >
        <div className="flex items-center justify-between mb-6 md:mb-14">
          <p className="label text-[var(--color-silver)]">
            [ 02 {'//'} Engineering Philosophy ]
          </p>
          <span className="font-mono text-xs text-[var(--color-mute)] tracking-wider">
            [ 01 / 03 ]
          </span>
        </div>

        {/* Big Headline - Massive, commanding typography */}
        <h2
          id="intro-title"
          className="text-[clamp(2.1rem,7.5vw,8.5rem)] font-extrabold tracking-[-0.04em] leading-[0.92] relative z-20 uppercase select-none flex flex-col gap-2.5 md:gap-5"
        >
          {/* Line 1: We don't just - Slides Right on Scroll */}
          <motion.div style={{ x: headX1 }} className="block will-change-transform">
            <span className="text-dual-gradient inline-block">
              We don&apos;t just
            </span>
          </motion.div>

          {/* Line 2: write code. - Slides Left on Scroll */}
          <motion.div style={{ x: headX2 }} className="block pl-3 sm:pl-10 md:pl-20 will-change-transform">
            <span className="text-dual-gradient inline-block">
              write code<span className="text-[var(--color-signal)]">.</span>
            </span>
          </motion.div>
        </h2>
      </div>

      {/* ======================================================== */}
      {/* PART 2 OF 3: DISCOVER. ARCHITECT. OPTIMIZE. SCALE.     */}
      {/* Dedicated full-viewport stage for opposing kinetic reel*/}
      {/* ======================================================== */}
      <div
        ref={stage2Ref}
        className="min-h-[80vh] md:min-h-screen flex flex-col justify-center py-16 sm:py-20 md:py-32 select-none overflow-hidden relative border-b border-white/5"
        aria-hidden="true"
      >
        <div className="gutter flex items-center justify-between mb-6 md:mb-12">
          <span className="label text-[var(--color-signal)]">
            [ Core Execution Cycle ]
          </span>
          <span className="font-mono text-xs text-[var(--color-mute)] tracking-wider">
            [ 02 / 03 ]
          </span>
        </div>

        <div className="flex flex-col gap-2 md:gap-4 px-4 sm:px-8 md:px-16">
          {/* Row 1: DISCOVER. converges from left to center */}
          <motion.div
            style={{ x: x1 }}
            className="text-[clamp(2rem,7.8vw,9.2rem)] leading-[0.92] font-extrabold tracking-[-0.045em] whitespace-nowrap uppercase will-change-transform text-outline [--stroke-c:rgba(245,245,242,0.7)] [--stroke-w:1.25px] md:[--stroke-w:2.5px]"
          >
            <span className="inline-block">
              Discover<span>.</span>
            </span>
          </motion.div>

          {/* Row 2: ARCHITECT. converges from right to center */}
          <motion.div
            style={{ x: x2 }}
            className="text-[clamp(2rem,7.8vw,9.2rem)] leading-[0.92] font-extrabold tracking-[-0.045em] whitespace-nowrap uppercase will-change-transform text-right text-dual-gradient"
          >
            <span className="inline-block">
              Architect<span className="text-[var(--color-signal)]">.</span>
            </span>
          </motion.div>

          {/* Row 3: OPTIMIZE. converges from left to center */}
          <motion.div
            style={{ x: x3 }}
            className="text-[clamp(2rem,7.8vw,9.2rem)] leading-[0.92] font-extrabold tracking-[-0.045em] whitespace-nowrap uppercase will-change-transform text-outline [--stroke-c:rgba(245,245,242,0.7)] [--stroke-w:1.25px] md:[--stroke-w:2.5px]"
          >
            <span className="inline-block">
              Optimize<span>.</span>
            </span>
          </motion.div>

          {/* Row 4: SCALE. converges from right to center */}
          <motion.div
            style={{ x: x4 }}
            className="text-[clamp(2rem,7.8vw,9.2rem)] leading-[0.92] font-extrabold tracking-[-0.045em] whitespace-nowrap uppercase will-change-transform text-right text-outline [--stroke-c:rgba(245,245,242,0.7)] [--stroke-w:1.25px] md:[--stroke-w:2.5px]"
          >
            <span className="inline-block">
              Scale<span>.</span>
            </span>
          </motion.div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* PART 3 OF 3: WE ENGINEER WHAT YOUR BUSINESS REQUIRES.  */}
      {/* Dedicated full-viewport stage for the concluding punch  */}
      {/* ======================================================== */}
      <div
        ref={stage3Ref}
        className="min-h-[75vh] md:min-h-screen flex flex-col justify-center gutter py-16 sm:py-20 md:py-32 relative"
      >
        <div className="flex items-center justify-between mb-6 md:mb-14">
          <span className="label text-[var(--color-silver)]">
            [ Built For Scale ]
          </span>
          <span className="font-mono text-xs text-[var(--color-mute)] tracking-wider">
            [ 03 / 03 ]
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-end">
          <div className="text-[clamp(2.1rem,7.5vw,8.5rem)] font-extrabold tracking-[-0.04em] leading-[0.92] relative z-20 uppercase lg:col-span-12 select-none flex flex-col gap-2.5 md:gap-5">
            {/* Sub-line 1 */}
            <motion.div style={{ x: botX1 }} className="block will-change-transform">
              <span className="text-dual-gradient inline-block">
                We engineer what
              </span>
            </motion.div>

            {/* Sub-line 2 */}
            <motion.div style={{ x: botX2 }} className="block pl-4 sm:pl-10 md:pl-20 will-change-transform">
              <span className="text-dual-gradient inline-block">
                your business
              </span>
            </motion.div>

            {/* Sub-line 3 */}
            <motion.div style={{ x: botX3 }} className="block pl-3 sm:pl-8 md:pl-16 will-change-transform">
              <span className="relative inline-block text-[var(--color-signal)]">
                truly
                <span className="absolute -bottom-2 left-0 h-1.5 w-full bg-[var(--color-signal)]" />
              </span>{' '}
              <span className="text-dual-gradient inline-block">
                requires<span className="text-[var(--color-signal)]">.</span>
              </span>
            </motion.div>
          </div>

          <div className="lg:col-span-8 pt-4">
            <p className="max-w-2xl text-base md:text-xl text-[var(--color-silver)] font-normal leading-relaxed">
              From customer-facing Next.js platforms to automated industrial ERPs, field sales CRMs, and high-throughput backend APIs, NK Technologies turns operational friction into streamlined digital power.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
