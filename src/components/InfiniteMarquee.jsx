'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function InfiniteMarquee() {
  const containerRef = useRef(null);

  // Track scroll strictly across this marquee section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Ultra-calm physics spring: high dampening, no bounce, very steady
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 30,
    restDelta: 0.001,
  });

  // Row 1 slides left with an ultra-slow, very subtle drift on scroll
  const x1 = useTransform(smoothProgress, [0, 1], ['0%', '-3%']);

  // Row 2 slides right with an ultra-slow, very subtle drift on scroll
  const x2 = useTransform(smoothProgress, [0, 1], ['-3%', '0%']);

  const line1 = [
    { text: 'Web Experiences', filled: true },
    { text: 'Custom ERPs', filled: false },
    { text: 'CRM Platforms', filled: true },
    { text: 'Custom Software', filled: false },
    { text: 'Mobile Apps', filled: true },
    { text: 'SaaS Systems', filled: false },
  ];

  const line2 = [
    { text: 'Scalable Architecture', filled: false },
    { text: 'Real-Time Workflows', filled: true },
    { text: 'Cloud Infrastructure', filled: false },
    { text: 'Business Automation', filled: true },
    { text: 'Enterprise Security', filled: false },
    { text: 'Database Engines', filled: true },
  ];

  const renderItems = (items) => (
    <div className="flex shrink-0 items-center">
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center">
          <span
            className={`text-[11vw] leading-[1] font-extrabold tracking-[-0.04em] uppercase md:text-[7.5vw] px-[0.25em] whitespace-nowrap select-none ${
              item.filled
                ? 'text-[var(--color-paper)]'
                : 'text-outline [--stroke-c:rgba(245,245,242,0.8)] [--stroke-w:1px] md:[--stroke-w:1.5px]'
            }`}
          >
            {item.text}
          </span>
          <span
            className="text-[11vw] leading-[1] font-extrabold tracking-[-0.04em] md:text-[7.5vw] text-[var(--color-signal)] px-2 select-none"
            aria-hidden="true"
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <section
      ref={containerRef}
      aria-label="What we build"
      className="relative overflow-clip bg-[var(--color-ink)] py-12 md:py-20 border-b border-white/10"
    >
      {/* Row 1: Moves strictly with scroll (Leftward flow) */}
      <div className="overflow-clip flex">
        <motion.div style={{ x: x1 }} className="flex w-max will-change-transform">
          {renderItems(line1)}
          {renderItems(line1)}
          {renderItems(line1)}
          {renderItems(line1)}
        </motion.div>
      </div>

      {/* Row 2: Moves strictly with scroll (Rightward flow) */}
      <div className="overflow-clip flex mt-4 md:mt-6">
        <motion.div style={{ x: x2 }} className="flex w-max will-change-transform">
          {renderItems(line2)}
          {renderItems(line2)}
          {renderItems(line2)}
          {renderItems(line2)}
        </motion.div>
      </div>
    </section>
  );
}
