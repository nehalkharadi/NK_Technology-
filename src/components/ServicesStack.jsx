'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import Link from 'next/link';

export default function ServicesStack() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const capabilities = [
    {
      num: '01',
      tickerTitle: 'WEB APPS',
      title: 'High-Performance Web Architecture',
      desc: 'High-speed Next.js platforms, corporate flagships, and headless web experiences engineered for sub-second load times and flawless mobile responsiveness.',
      features: ['Next.js 16 & Turbopack', 'Headless CMS Architecture', 'Conversion-Optimized UI', 'Sub-second Hydration'],
      metric: '99/100 Core Web Vitals',
      href: '/services/web-development',
    },
    {
      num: '02',
      tickerTitle: 'CUSTOM ERPS',
      title: 'Batch Production & Operations ERP',
      desc: 'Complete industrial ERP platforms linking multi-warehouse inventory, batch manufacturing cycles, automated GST invoicing, and real-time dispatch manifests.',
      features: ['Multi-Warehouse Tracking', 'Automated GST Invoicing', 'Batch Recipe Formulations', 'Barcode Dispatch Scanners'],
      metric: '99.4% Stock Reconciliation',
      href: '/services/erp-development',
    },
    {
      num: '03',
      tickerTitle: 'SMART CRMS',
      title: 'Sales Pipelines & Operations CRM',
      desc: 'Custom customer relationship platforms with visual deal stages, automated WhatsApp follow-ups, lead routing, and granular team commissions.',
      features: ['Kanban Visual Funnels', 'WhatsApp Business APIs', 'Instant Quotation Engines', 'Field Agent Geo-Tracking'],
      metric: '3.4x Faster Pipeline Velocity',
      href: '/services/crm-development',
    },
    {
      num: '04',
      tickerTitle: 'SAAS ENGINES',
      title: 'Scalable Cloud SaaS Products',
      desc: 'Multi-tenant cloud applications built with robust role-based access control, automated recurring subscription billing, and enterprise security vaults.',
      features: ['Multi-Tenant Database Design', 'Stripe & Razorpay Billing', 'Granular Role-Based Access', 'Automated Onboarding Flows'],
      metric: '99.98% High-Availability SLA',
      href: '/services',
    },
    {
      num: '05',
      tickerTitle: 'AUTOMATION',
      title: 'API Integrations & Workflows',
      desc: 'Resilient backend engines that bridge fragmented software, eliminate error-prone manual spreadsheets, and automate high-volume data operations.',
      features: ['High-Throughput REST APIs', 'Spreadsheet Data Ingestion', 'Automated PDF/Excel Reports', 'Webhook Event Buses'],
      metric: '100% Manual Data Entry Eliminated',
      href: '/services/custom-software',
    },
  ];

  // Track scroll through the 520vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smooth out the progress for silky 60fps animations
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Horizontal motion of the giant words reel as you scroll
  // Smoothly guides each of the 5 giant titles through the center
  const reelX = useTransform(
    smoothProgress,
    [0, 0.22, 0.48, 0.74, 1],
    ['2%', '-18%', '-38%', '-58%', '-78%']
  );

  // Sync active index based on smoothed scroll position with strict clamping
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (typeof latest !== 'number' || isNaN(latest)) return;
    const rawStep = Math.floor(latest * capabilities.length);
    const clampedStep = Math.max(0, Math.min(capabilities.length - 1, rawStep));
    setActiveIndex(clampedStep);
  });

  const jumpToCapability = (idx) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const top = scrollTop + rect.top;
    const scrollableDist = rect.height - window.innerHeight;
    const targetFraction = idx / (capabilities.length - 1);
    window.scrollTo({
      top: top + targetFraction * scrollableDist,
      behavior: 'smooth',
    });
  };

  const handlePrev = () => {
    if (activeIndex > 0) jumpToCapability(activeIndex - 1);
  };

  const handleNext = () => {
    if (activeIndex < capabilities.length - 1) jumpToCapability(activeIndex + 1);
  };

  const safeIndex = Math.max(0, Math.min(capabilities.length - 1, activeIndex || 0));
  const currentCap = capabilities[safeIndex] || capabilities[0];

  return (
    <section
      ref={containerRef}
      id="capabilities"
      aria-labelledby="services-title"
      className="relative bg-[var(--color-ink)] text-[var(--color-paper)]"
      style={{ height: '520vh' }}
    >
      {/* Pinned Viewport Container - Strictly bound to 100dvh/max-h-screen */}
      <div className="sticky top-0 h-[100dvh] max-h-screen w-full flex flex-col justify-between overflow-hidden bg-[var(--color-ink)] pt-16 pb-2 sm:pt-20 sm:pb-6 md:pt-24 md:pb-8 z-20">
        
        {/* Top Header Bar with Live Indicator Ticks & Arrow Controls */}
        <div className="gutter flex items-center justify-between border-b border-white/10 pb-2.5 sm:pb-4 z-20 shrink-0">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <span className="label text-[var(--color-silver)] text-[0.6875rem] sm:text-xs whitespace-nowrap">
              [ 03 // <span className="hidden xs:inline">Core </span>Capabilities ]
            </span>
            <span className="hidden md:inline text-xs font-mono text-[var(--color-mute)] truncate">
              {'//'} Scroll to explore all 5 architecture modules
            </span>
          </div>

          {/* Stepper + 5 Step Indicator Ticks + Prev/Next Buttons */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0" aria-label="Capabilities progress indicator">
            <div className="font-mono text-xs text-[var(--color-mute)] tracking-wider">
              <span className="text-[var(--color-signal)] font-bold">0{safeIndex + 1}</span>
              <span className="mx-1">/</span>
              <span>0{capabilities.length}</span>
            </div>

            {/* 5 Ticks */}
            <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2">
              {capabilities.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => jumpToCapability(idx)}
                  className="group relative h-5 w-1 sm:h-7 sm:w-1.5 md:h-8 md:w-2 bg-white/15 overflow-hidden transition-all duration-300 hover:bg-white/30"
                  aria-label={`Jump to capability ${idx + 1}`}
                >
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      safeIndex === idx
                        ? 'bg-[var(--color-signal)] scale-y-100 shadow-[0_0_12px_var(--color-signal)]'
                        : safeIndex > idx
                        ? 'bg-white/40 scale-y-100'
                        : 'scale-y-0 bg-transparent'
                    }`}
                    style={{ transformOrigin: 'top' }}
                  />
                </button>
              ))}
            </div>

            {/* Quick Prev / Next Controls */}
            <div className="hidden sm:flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeIndex === 0}
                aria-label="Previous capability"
                className="size-7 flex items-center justify-center border border-white/10 bg-white/5 text-white/60 hover:text-white hover:border-[var(--color-signal)] transition-colors disabled:opacity-30 disabled:pointer-events-none text-xs"
              >
                ←
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={activeIndex === capabilities.length - 1}
                aria-label="Next capability"
                className="size-7 flex items-center justify-center border border-white/10 bg-white/5 text-white/60 hover:text-white hover:border-[var(--color-signal)] transition-colors disabled:opacity-30 disabled:pointer-events-none text-xs"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Middle Stage: Giant Words Sliding Horizontally To The Side On Scroll */}
        <div className="relative w-full overflow-hidden select-none py-2 sm:py-6 md:py-10 my-2 sm:my-auto shrink-0">
          {/* Subtle Background Ghost Line Indicator */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-white/5 pointer-events-none" />

          {/* Horizontal Sliding Words Reel */}
          <motion.div
            style={{ x: reelX }}
            className="flex items-center gap-6 sm:gap-10 md:gap-16 w-max will-change-transform cursor-grab active:cursor-grabbing pl-3 sm:pl-6 md:pl-10"
          >
            {capabilities.map((cap, idx) => {
              const isActive = safeIndex === idx;

              return (
                <div
                  key={cap.num}
                  className="flex items-baseline gap-3 sm:gap-6 md:gap-8 transition-opacity duration-500"
                >
                  {/* Category Index Number */}
                  <span
                    className={`font-mono text-lg sm:text-2xl md:text-3xl font-bold transition-colors duration-500 ${
                      isActive
                        ? 'text-[var(--color-signal)]'
                        : 'text-white/20'
                    }`}
                  >
                    {cap.num}
                  </span>

                  {/* Giant Title */}
                  <h3
                    className={`text-[13vw] sm:text-[13vw] md:text-[11vw] font-black leading-none uppercase tracking-[-0.05em] whitespace-nowrap transition-all duration-500 ${
                      isActive
                        ? 'text-dual-gradient scale-100 drop-shadow-[0_10px_30px_rgba(41,217,255,0.15)]'
                        : 'text-outline opacity-35 scale-95 hover:opacity-60'
                    }`}
                    style={
                      !isActive
                        ? {
                            '--knock': 'var(--color-ink)',
                            '--stroke-c': 'rgba(245, 245, 242, 0.5)',
                            '--stroke-w': '1.5px',
                          }
                        : {}
                    }
                  >
                    {cap.tickerTitle}
                    <span className="text-[var(--color-signal)]">.</span>
                  </h3>

                  {/* Separator Asterisk */}
                  <span
                    className="text-[6vw] sm:text-[7vw] md:text-[5vw] text-[var(--color-signal)]/40 px-3 sm:px-6 md:px-8 select-none"
                    aria-hidden="true"
                  >
                    ✦
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Interactive Spec Deck (Synchronized with active index) */}
        <div className="gutter z-20 pb-1 sm:pb-2 flex-1 flex flex-col justify-end sm:flex-initial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 md:gap-6 items-end bg-[#080808]/95 backdrop-blur-md border border-white/10 p-3.5 sm:p-6 md:p-8 relative">
            
            {/* Top Accent Line */}
            <div
              className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[var(--color-signal)] to-transparent transition-all duration-500"
              style={{
                width: `${((safeIndex + 1) / capabilities.length) * 100}%`,
              }}
            />

            {/* Left Column: Number, Title & Description */}
            <div className="lg:col-span-5 flex flex-col gap-1.5 sm:gap-2">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="font-mono text-[0.65rem] sm:text-xs font-bold text-[var(--color-signal)] tracking-widest">
                  [ STEP {currentCap.num} OF 05 ]
                </span>
                <span className="size-1.5 rounded-full bg-[var(--color-signal)] animate-ping" />
              </div>

              <h4 className="text-base sm:text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-[var(--color-paper)]">
                {currentCap.title}
              </h4>

              <p className="text-[0.8125rem] sm:text-sm text-[var(--color-silver)] leading-relaxed pt-0.5 sm:pt-1">
                {currentCap.desc}
              </p>
            </div>

            {/* Center Column: Feature Tags & Impact */}
            <div className="lg:col-span-4 flex flex-col gap-2 sm:gap-3">
              <p className="label text-[var(--color-mute)] hidden sm:block">
                Key Engineering Highlights
              </p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {currentCap.features.map((feat, i) => (
                  <span
                    key={i}
                    className="text-[0.625rem] sm:text-[0.6875rem] font-semibold uppercase tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 bg-white/5 border border-white/10 text-[var(--color-silver)] inline-block"
                  >
                    {feat}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 text-[0.7rem] sm:text-xs font-mono text-[var(--color-signal)]">
                <span>⚡ Impact:</span>
                <span className="text-[var(--color-paper)] font-semibold">
                  {currentCap.metric}
                </span>
              </div>
            </div>

            {/* Right Column: Interactive Link & Navigation */}
            <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-1.5 lg:pt-0 border-t border-white/5 lg:border-t-0">
              <Link
                href={currentCap.href}
                data-cursor="Explore"
                className="inline-flex items-center gap-1.5 sm:gap-2 text-[0.7rem] sm:text-xs font-bold uppercase tracking-widest text-[var(--color-paper)] hover:text-[var(--color-signal)] transition-colors border-b border-[var(--color-signal)] pb-0.5"
              >
                Deep-Dive Capability →
              </Link>

              <div className="text-[0.65rem] sm:text-[0.6875rem] font-mono text-[var(--color-mute)]">
                Scroll down [{safeIndex + 1}/5]
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
