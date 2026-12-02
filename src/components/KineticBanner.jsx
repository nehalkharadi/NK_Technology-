'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function KineticBanner() {
  const bannerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['15%', '-15%']);
  const x3 = useTransform(scrollYProgress, [0, 1], ['-10%', '18%']);

  return (
    <section
      ref={bannerRef}
      aria-label="High-velocity digital engineering"
      className="relative overflow-clip bg-[var(--color-ink)] py-16 sm:py-24 md:py-44 border-b border-white/10"
    >
      <div className="gutter flex flex-col gap-8 text-center select-none overflow-hidden">
        <p className="label text-[var(--color-signal)]">
          {'//'} Velocity &amp; Execution
        </p>

        <div className="display-xl uppercase leading-[0.84] flex flex-col gap-2">
          {/* Row 1 flows right */}
          <motion.div style={{ x: x1 }} className="block will-change-transform">
            <span className="text-dual-gradient">ARCHITECTED FOR</span>
          </motion.div>

          {/* Row 2 flows left */}
          <motion.div style={{ x: x2 }} className="block will-change-transform">
            <span className="text-outline [--stroke-c:rgba(245,245,242,0.8)] [--stroke-w:1.5px] md:[--stroke-w:2.5px]">
              VELOCITY
            </span>
          </motion.div>

          {/* Row 3 flows right */}
          <motion.div style={{ x: x3 }} className="block will-change-transform">
            <span className="text-dual-gradient">
              ENGINEERED TO WIN<span className="text-[var(--color-signal)]">.</span>
            </span>
          </motion.div>
        </div>

        <p className="mx-auto max-w-xl text-sm md:text-base text-[var(--color-silver)] pt-4 leading-relaxed">
          Zero template shortcuts. Zero technical debt. We construct resilient software systems engineered around real database schemas, sub-second latency, and intuitive operational design.
        </p>
      </div>
    </section>
  );
}
