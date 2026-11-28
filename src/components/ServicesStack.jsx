'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Link from 'next/link';
import CutButton from './CutButton';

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

  // Track scroll through the 450vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smooth out the progress for silky 60fps animations
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 24,
    restDelta: 0.001,
  });

  // Horizontal motion of the giant words reel as you scroll
  // Moves from 0% to -68% across the 5 giant titles
  const reelX = useTransform(smoothProgress, [0, 1], ['2%', '-66%']);

  // Sync active index based on scroll position
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const step = Math.min(
        capabilities.length - 1,
        Math.floor(latest * capabilities.length)
      );
      setActiveIndex(step);
    });
    return () => unsubscribe();
  }, [scrollYProgress, capabilities.length]);

  return (
    <section
      ref={containerRef}
      id="capabilities"
      aria-labelledby="services-title"
      className="relative bg-[var(--color-ink)] text-[var(--color-paper)]"
      style={{ height: '420vh' }}
    >
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 min-h-[100dvh] md:h-screen w-full flex flex-col justify-between overflow-hidden bg-[var(--color-ink)] pt-20 pb-5 md:pt-28 md:pb-12 z-20">
        
        {/* Top Header Bar with Live Indicator Ticks */}
        <div className="gutter flex items-center justify-between border-b border-white/10 pb-5 z-20">
          <div className="flex items-center gap-4">
            <span className="label text-[var(--color-silver)]">
              [ 03 {'//'} Core Capabilities ]
            </span>
            <span className="hidden sm:inline text-xs font-mono text-[var(--color-mute)]">
              {'//'} Scroll to explore architecture
            </span>
          </div>

          {/* 5 Step Indicator Ticks */}
          <div className="flex items-center gap-2" aria-label="Capabilities progress indicator">
            {capabilities.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (containerRef.current) {
                    const top = containerRef.current.offsetTop;
                    const height = containerRef.current.offsetHeight - window.innerHeight;
                    window.scrollTo({
                      top: top + (idx / (capabilities.length - 1)) * height,
                      behavior: 'smooth',
                    });
                  }
                }}
                className="group relative h-8 w-1.5 md:h-9 md:w-2 bg-white/15 overflow-hidden transition-all duration-300"
                aria-label={`Jump to capability ${idx + 1}`}
              >
                <div
                  className={`absolute inset-0 transition-all duration-300 ${
                    activeIndex === idx
                      ? 'bg-[var(--color-signal)] scale-y-100 shadow-[0_0_12px_var(--color-signal)]'
                      : activeIndex > idx
                      ? 'bg-white/40 scale-y-100'
                      : 'scale-y-0 bg-transparent'
                  }`}
                  style={{ transformOrigin: 'top' }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Middle Stage: Giant Words Sliding Horizontally To The Side On Scroll */}
        <div className="relative my-auto w-full overflow-hidden select-none py-6 md:py-10">
          {/* Subtle Background Ghost Line Indicator */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-white/5 pointer-events-none" />

          {/* Horizontal Sliding Words Reel */}
          <motion.div
            style={{ x: reelX }}
            className="flex items-center gap-8 md:gap-16 w-max will-change-transform cursor-grab active:cursor-grabbing pl-4 md:pl-10"
          >
            {capabilities.map((cap, idx) => {
              const isActive = activeIndex === idx;

              return (
                <div
                  key={cap.num}
                  className="flex items-baseline gap-4 md:gap-8 transition-opacity duration-500"
                >
                  {/* Category Index Number */}
                  <span
                    className={`font-mono text-xl md:text-3xl font-bold transition-colors duration-500 ${
                      isActive
                        ? 'text-[var(--color-signal)]'
                        : 'text-white/20'
                    }`}
                  >
                    {cap.num}
                  </span>

                  {/* Giant Title */}
                  <h3
                    className={`text-[15vw] md:text-[11vw] font-black leading-none uppercase tracking-[-0.05em] whitespace-nowrap transition-all duration-500 ${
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
                    className="text-[8vw] md:text-[5vw] text-[var(--color-signal)]/40 px-4 md:px-8 select-none"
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
        <div className="gutter z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-end bg-[#080808]/90 backdrop-blur-md border border-white/10 p-4 sm:p-6 md:p-8 relative">
            
            {/* Top Accent Line */}
            <div
              className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[var(--color-signal)] to-transparent transition-all duration-500"
              style={{
                width: `${((activeIndex + 1) / capabilities.length) * 100}%`,
              }}
            />

            {/* Left Column: Number & Title */}
            <div className="lg:col-span-5 flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[var(--color-signal)] tracking-widest">
                  [ STEP {capabilities[activeIndex].num} OF 05 ]
                </span>
                <span className="size-1.5 rounded-full bg-[var(--color-signal)] animate-ping" />
              </div>

              <h4 className="text-xl md:text-3xl font-extrabold uppercase tracking-tight text-[var(--color-paper)]">
                {capabilities[activeIndex].title}
              </h4>

              <p className="text-xs md:text-sm text-[var(--color-silver)] leading-relaxed pt-1">
                {capabilities[activeIndex].desc}
              </p>
            </div>

            {/* Center Column: Feature Tags */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <p className="label text-[var(--color-mute)]">
                Key Engineering Highlights
              </p>
              <div className="flex flex-wrap gap-2">
                {capabilities[activeIndex].features.map((feat, i) => (
                  <span
                    key={i}
                    className="text-[0.6875rem] font-semibold uppercase tracking-wider px-2.5 py-1 bg-white/5 border border-white/10 text-[var(--color-silver)]"
                  >
                    {feat}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-1 text-xs font-mono text-[var(--color-signal)]">
                <span>⚡ Impact:</span>
                <span className="text-[var(--color-paper)] font-semibold">
                  {capabilities[activeIndex].metric}
                </span>
              </div>
            </div>

            {/* Right Column: Interactive Link & Navigation */}
            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4">
              <Link
                href={capabilities[activeIndex].href}
                data-cursor="Explore"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-paper)] hover:text-[var(--color-signal)] transition-colors border-b border-[var(--color-signal)] pb-1"
              >
                Deep-Dive Capability →
              </Link>

              <div className="text-[0.6875rem] font-mono text-[var(--color-mute)]">
                Scroll down to advance [{activeIndex + 1}/5]
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
