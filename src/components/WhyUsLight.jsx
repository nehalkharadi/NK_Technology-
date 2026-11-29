'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';

export default function WhyUsLight() {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const points = [
    {
      num: '01',
      total: '04',
      badge: 'Bespoke Architecture',
      title: 'Engineered for your DNA.',
      desc: 'Off-the-shelf software forces your company to twist its operations to fit rigid boxes. We build custom software that molds seamlessly to your exact business rules.',
    },
    {
      num: '02',
      total: '04',
      badge: 'Code Integrity',
      title: 'Zero bloat, zero templates.',
      desc: 'No heavy third-party plugins, low-code shortcuts, or bloated frameworks. Every line of TypeScript, SQL query, and animation is purposefully handcrafted.',
    },
    {
      num: '03',
      total: '04',
      badge: 'Direct Access',
      title: 'Direct engineer collaboration.',
      desc: 'Work directly with the software architects designing and building your platform — without bureaucratic middlemen or communication delays.',
    },
    {
      num: '04',
      total: '04',
      badge: 'Performance First',
      title: 'Industrial design meets speed.',
      desc: 'Aesthetics and raw processing performance belong together. We pair high-end interactive aesthetics with sub-second queries and airtight data security.',
    },
  ];

  // Pinned scroll tracking across 360vh
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    restDelta: 0.001,
  });

  // Track active index for stepper and indicator ticks
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (latest < 0.25) {
      setActiveIdx(0);
    } else if (latest < 0.52) {
      setActiveIdx(1);
    } else if (latest < 0.78) {
      setActiveIdx(2);
    } else {
      setActiveIdx(3);
    }
  });

  // Point 01: Active 0..0.20, exits up (-55px) by 0.28
  const opacity0 = useTransform(smoothProgress, [0, 0.20, 0.28], [1, 1, 0]);
  const y0 = useTransform(smoothProgress, [0, 0.20, 0.28], ['0px', '0px', '-55px']);
  const scale0 = useTransform(smoothProgress, [0.20, 0.28], [1, 0.96]);

  // Point 02: Enters from bottom (+55px) 0.22..0.28, holds to 0.48, exits up (-55px) by 0.55
  const opacity1 = useTransform(smoothProgress, [0.22, 0.28, 0.48, 0.55], [0, 1, 1, 0]);
  const y1 = useTransform(smoothProgress, [0.22, 0.28, 0.48, 0.55], ['55px', '0px', '0px', '-55px']);
  const scale1 = useTransform(smoothProgress, [0.22, 0.28, 0.48, 0.55], [0.96, 1, 1, 0.96]);

  // Point 03: Enters from bottom (+55px) 0.49..0.55, holds to 0.74, exits up (-55px) by 0.81
  const opacity2 = useTransform(smoothProgress, [0.49, 0.55, 0.74, 0.81], [0, 1, 1, 0]);
  const y2 = useTransform(smoothProgress, [0.49, 0.55, 0.74, 0.81], ['55px', '0px', '0px', '-55px']);
  const scale2 = useTransform(smoothProgress, [0.49, 0.55, 0.74, 0.81], [0.96, 1, 1, 0.96]);

  // Point 04: Enters from bottom (+55px) 0.75..0.81, holds to 1.0
  const opacity3 = useTransform(smoothProgress, [0.75, 0.81, 1], [0, 1, 1]);
  const y3 = useTransform(smoothProgress, [0.75, 0.81, 1], ['55px', '0px', '0px']);
  const scale3 = useTransform(smoothProgress, [0.75, 0.81, 1], [0.96, 1, 1]);

  const opacities = [opacity0, opacity1, opacity2, opacity3];
  const ys = [y0, y1, y2, y3];
  const scales = [scale0, scale1, scale2, scale3];

  const progressWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const jumpToPoint = (idx) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const top = scrollTop + rect.top;
    const scrollableDist = rect.height - window.innerHeight;
    const targetFraction = idx === 0 ? 0.05 : idx === 1 ? 0.35 : idx === 2 ? 0.65 : 0.95;
    window.scrollTo({
      top: top + targetFraction * scrollableDist,
      behavior: 'smooth',
    });
  };

  const handlePrev = () => {
    if (activeIdx > 0) jumpToPoint(activeIdx - 1);
  };

  const handleNext = () => {
    if (activeIdx < points.length - 1) jumpToPoint(activeIdx + 1);
  };

  return (
    <section
      ref={containerRef}
      id="standard"
      aria-labelledby="why-title"
      className="relative bg-[var(--color-paper)] text-[var(--color-ink)] select-none"
      style={{ height: '360vh' }}
    >
      {/* Sticky Fullscreen Pinned Viewport Container */}
      <div className="sticky top-0 h-[100dvh] max-h-screen w-full flex flex-col justify-between overflow-hidden bg-[var(--color-paper)] pt-16 pb-5 sm:pt-20 sm:pb-7 md:pt-24 md:pb-9 z-20">
        
        {/* Top Slim Cyan Progress Track */}
        <div className="w-full h-[2px] bg-[#050505]/10 absolute top-0 left-0 right-0 z-30">
          <motion.div
            style={{ width: progressWidth }}
            className="h-full bg-[#00beea] shadow-[0_0_10px_#00beea]"
          />
        </div>

        {/* Section Header Bar */}
        <header className="gutter flex items-center justify-between pb-3 sm:pb-5 border-b border-[#050505]/15 z-20">
          <div>
            <p className="label mb-1 text-[#777b82]">
              [ 06 {'//'} The Studio Standard ]
            </p>
            <h2 id="why-title" className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-[#050505]">
              Focused talent<span className="text-[#00beea]">.</span> Relentless execution<span className="text-[#00beea]">.</span>
            </h2>
          </div>

          {/* Stepper + Ticks + Up/Down Arrows */}
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="font-mono text-xs sm:text-sm text-[#777b82] tracking-wider">
              <span className="text-[#00beea] font-bold">0{activeIdx + 1}</span>
              <span className="mx-1">/</span>
              <span>0{points.length}</span>
            </div>

            {/* 4 Step Ticks */}
            <div className="flex items-center gap-1.5 md:gap-2">
              {points.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => jumpToPoint(idx)}
                  className="group relative h-7 w-1.5 md:h-8 md:w-2 bg-[#050505]/10 overflow-hidden transition-all duration-300 hover:bg-[#050505]/20"
                  aria-label={`Jump to point ${idx + 1}`}
                >
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      activeIdx === idx
                        ? 'bg-[#00beea] scale-y-100 shadow-[0_0_10px_#00beea]'
                        : activeIdx > idx
                        ? 'bg-[#050505]/40 scale-y-100'
                        : 'scale-y-0 bg-transparent'
                    }`}
                    style={{ transformOrigin: 'top' }}
                  />
                </button>
              ))}
            </div>

            {/* Up / Down Navigation Buttons */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeIdx === 0}
                aria-label="Previous standard"
                className="size-7 sm:size-8 flex items-center justify-center rounded-lg border border-[#050505]/15 bg-[#050505]/5 text-[#050505]/60 hover:text-[#050505] hover:border-[#00beea] transition-colors disabled:opacity-25 disabled:pointer-events-none text-xs"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={activeIdx === points.length - 1}
                aria-label="Next standard"
                className="size-7 sm:size-8 flex items-center justify-center rounded-lg border border-[#050505]/15 bg-[#050505]/5 text-[#050505]/60 hover:text-[#050505] hover:border-[#00beea] transition-colors disabled:opacity-25 disabled:pointer-events-none text-xs"
              >
                ↓
              </button>
            </div>
          </div>
        </header>

        {/* Middle Stage: The 4 Points Transitioning In-Place (Up-Down Motion) */}
        <div className="relative w-full flex-1 flex items-center overflow-hidden my-auto gutter">
          {points.map((pt, idx) => (
            <motion.div
              key={pt.num}
              style={{
                opacity: opacities[idx],
                y: ys[idx],
                scale: scales[idx],
                pointerEvents: activeIdx === idx ? 'auto' : 'none',
              }}
              className="absolute inset-x-[var(--gutter)] flex items-center"
            >
              <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-center py-4 sm:py-8">
                {/* Left Column: Number & Pillar Badge */}
                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between gap-3">
                  <div className="font-mono text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-[#050505]/15 leading-none select-none">
                    {pt.num}
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00beea]/10 border border-[#00beea]/30 text-[#00beea] text-xs font-mono font-semibold uppercase tracking-wider">
                    <span className="size-1.5 rounded-full bg-[#00beea] animate-pulse" />
                    <span>{pt.badge}</span>
                  </div>
                </div>

                {/* Middle Column: Giant Title */}
                <div className="lg:col-span-5">
                  <h3 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-[#050505] leading-[1.05]">
                    {pt.title}
                  </h3>
                </div>

                {/* Right Column: Detailed Explanatory Paragraph */}
                <div className="lg:col-span-4">
                  <p className="text-sm sm:text-base md:text-lg leading-relaxed text-[#444] font-normal border-l-2 border-[#00beea] pl-4 sm:pl-5">
                    {pt.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Interactive Navigation & Stepper Bar */}
        <div className="gutter flex items-center justify-between pt-3 sm:pt-4 border-t border-[#050505]/15 z-20">
          {/* Clickable Quick Tabs */}
          <div className="flex items-center gap-2 sm:gap-3">
            {points.map((p, i) => (
              <button
                key={p.num}
                type="button"
                onClick={() => jumpToPoint(i)}
                className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border transition-all text-xs font-mono uppercase tracking-wider ${
                  activeIdx === i
                    ? 'bg-[#00beea]/15 border-[#00beea] text-[#050505] font-bold shadow-[0_0_12px_rgba(0,190,234,0.25)]'
                    : 'bg-[#050505]/5 border-[#050505]/10 text-[#777b82] hover:text-[#050505] hover:border-[#050505]/20'
                }`}
              >
                <span>{p.num}</span>
                <span className="hidden md:inline text-[0.6875rem]">{p.badge}</span>
              </button>
            ))}
          </div>

          <div className="text-[0.6875rem] font-mono text-[#777b82]">
            [ SCROLL VERTICALLY // UP-DOWN TRANSITION {activeIdx + 1} OF 4 ]
          </div>
        </div>
      </div>
    </section>
  );
}
