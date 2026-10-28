'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function IntroStatement() {
  const containerRef = useRef(null);

  // Parallax scroll tracking across entire section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Smooth responsive spring for fluid tactile motion as the user scrolls
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.001,
  });

  // Top headline opposing horizontal kinetic motion on scroll (starts cleanly at 0% from gutter)
  const headX1 = useTransform(smoothProgress, [0.08, 0.55], ['0%', '10%']);
  const headX2 = useTransform(smoothProgress, [0.08, 0.55], ['6%', '-2%']);

  // Middle kinetic words: starts cleanly at 0% from margin, flows dynamically in opposing directions
  const x1 = useTransform(smoothProgress, [0.15, 0.75], ['0%', '12%']);
  const x2 = useTransform(smoothProgress, [0.15, 0.75], ['0%', '-12%']);
  const x3 = useTransform(smoothProgress, [0.15, 0.75], ['0%', '12%']);
  const x4 = useTransform(smoothProgress, [0.15, 0.75], ['0%', '-12%']);

  // Bottom statement opposing horizontal kinetic motion on scroll (starts cleanly at 0% from gutter)
  const botX1 = useTransform(smoothProgress, [0.35, 0.9], ['0%', '10%']);
  const botX2 = useTransform(smoothProgress, [0.35, 0.9], ['6%', '-2%']);
  const botX3 = useTransform(smoothProgress, [0.35, 0.9], ['0%', '8%']);

  return (
    <section
      ref={containerRef}
      aria-labelledby="intro-title"
      className="relative overflow-clip bg-[var(--color-ink)] pt-16 pb-20 md:pt-28 md:pb-32 border-b border-white/10"
    >
      <div className="gutter">
        <p className="label mb-6 text-[var(--color-silver)] md:mb-10">
          [ 02 // Engineering Philosophy ]
        </p>

        {/* Big Headline - Perfectly proportioned, structured typography */}
        <h2
          id="intro-title"
          className="text-[clamp(2.4rem,5.8vw,5.5rem)] font-extrabold tracking-[-0.035em] leading-[0.95] relative z-20 uppercase select-none flex flex-col gap-2"
        >
          {/* Line 1: We don't just - Slides Right on Scroll */}
          <motion.div
            style={{ x: headX1 }}
            className="block will-change-transform"
          >
            <span className="text-dual-gradient inline-block">
              We don&apos;t just
            </span>
          </motion.div>

          {/* Line 2: write code. - Slides Left on Scroll */}
          <motion.div
            style={{ x: headX2 }}
            className="block pl-6 md:pl-16 will-change-transform"
          >
            <span className="text-dual-gradient inline-block">
              write code<span className="text-[var(--color-signal)]">.</span>
            </span>
          </motion.div>
        </h2>
      </div>

      {/* Kinetic Opposing Flowing Words Band - Scaled to structured, readable proportion */}
      <div className="my-10 select-none md:my-16 overflow-hidden flex flex-col gap-1.5 md:gap-3 px-4 sm:px-8 md:px-12" aria-hidden="true">
        {/* Row 1: DISCOVER. flows right on scroll */}
        <motion.div
          style={{ x: x1 }}
          className="text-[clamp(3rem,7.5vw,7.2rem)] leading-[0.95] font-extrabold tracking-[-0.04em] whitespace-nowrap uppercase will-change-transform text-outline [--stroke-c:rgba(245,245,242,0.7)] [--stroke-w:1.25px] md:[--stroke-w:2px]"
        >
          <span className="inline-block">
            Discover<span>.</span>
          </span>
        </motion.div>

        {/* Row 2: ARCHITECT. flows left on scroll with dual gradient */}
        <motion.div
          style={{ x: x2 }}
          className="text-[clamp(3rem,7.5vw,7.2rem)] leading-[0.95] font-extrabold tracking-[-0.04em] whitespace-nowrap uppercase will-change-transform text-right pr-2 md:pr-6 text-dual-gradient"
        >
          <span className="inline-block">
            Architect<span className="text-[var(--color-signal)]">.</span>
          </span>
        </motion.div>

        {/* Row 3: OPTIMIZE. flows right on scroll */}
        <motion.div
          style={{ x: x3 }}
          className="text-[clamp(3rem,7.5vw,7.2rem)] leading-[0.95] font-extrabold tracking-[-0.04em] whitespace-nowrap uppercase will-change-transform text-outline [--stroke-c:rgba(245,245,242,0.7)] [--stroke-w:1.25px] md:[--stroke-w:2px]"
        >
          <span className="inline-block">
            Optimize<span>.</span>
          </span>
        </motion.div>

        {/* Row 4: SCALE. flows left on scroll */}
        <motion.div
          style={{ x: x4 }}
          className="text-[clamp(3rem,7.5vw,7.2rem)] leading-[0.95] font-extrabold tracking-[-0.04em] whitespace-nowrap uppercase will-change-transform text-right pr-2 md:pr-8 text-outline [--stroke-c:rgba(245,245,242,0.7)] [--stroke-w:1.25px] md:[--stroke-w:2px]"
        >
          <span className="inline-block">
            Scale<span>.</span>
          </span>
        </motion.div>
      </div>

      {/* Follow-up statement - Scaled to match headline proportion */}
      <div className="gutter grid gap-8 md:grid-cols-12 items-end">
        <div className="text-[clamp(2.4rem,5.8vw,5.5rem)] font-extrabold tracking-[-0.035em] leading-[0.95] relative z-20 uppercase md:col-span-12 select-none flex flex-col gap-2">
          {/* Sub-line 1 */}
          <motion.div
            style={{ x: botX1 }}
            className="block will-change-transform"
          >
            <span className="text-dual-gradient inline-block">
              We engineer what
            </span>
          </motion.div>

          {/* Sub-line 2 */}
          <motion.div
            style={{ x: botX2 }}
            className="block pl-6 md:pl-16 will-change-transform"
          >
            <span className="text-dual-gradient inline-block">
              your business
            </span>
          </motion.div>

          {/* Sub-line 3 */}
          <motion.div
            style={{ x: botX3 }}
            className="block pl-4 md:pl-10 will-change-transform"
          >
            <span className="relative inline-block text-[var(--color-signal)]">
              truly
              <span className="absolute -bottom-1 left-0 h-1 w-full bg-[var(--color-signal)]" />
            </span>{' '}
            <span className="text-dual-gradient inline-block">
              requires.
            </span>
          </motion.div>
        </div>

        <p className="max-w-md text-base leading-relaxed text-[var(--color-silver)] md:col-span-6 md:text-lg">
          From customer-facing Next.js platforms to automated industrial ERPs, field sales CRMs, and high-throughput backend APIs, NK Technologies turns operational friction into streamlined digital power.
        </p>
      </div>
    </section>
  );
}
