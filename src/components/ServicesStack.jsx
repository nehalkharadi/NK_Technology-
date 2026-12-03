'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import CutButton from './CutButton';

function CapabilityStackCard({ cap, idx, total, progress }) {
  const isLast = idx === total - 1;
  const startStep = idx / total;
  const targetScale = 1 - (total - 1 - idx) * 0.032;

  // Gently scale down underlying cards as newer cards stack over them
  const scale = useTransform(progress, [startStep, 1], [1, targetScale]);
  // Subtle depth recede overlay while keeping stacked card rims clearly visible
  const dimOpacity = useTransform(
    progress,
    [startStep, Math.min(1, startStep + 0.28)],
    [0, isLast ? 0 : 0.34]
  );

  const stepLabel = cap.num.padStart(2, '0');

  return (
    <div
      className="sticky [--stack-base:92px] [--stack-step:12px] sm:[--stack-base:104px] sm:[--stack-step:16px] md:[--stack-base:114px] md:[--stack-step:20px]"
      style={{
        top: `calc(var(--stack-base) + ${idx} * var(--stack-step))`,
        zIndex: (idx + 1) * 10,
      }}
    >
      <motion.article
        style={{
          scale,
          transformOrigin: 'top center',
        }}
        className="w-full rounded-2xl sm:rounded-3xl border border-white/20 bg-[#080808] p-4 sm:p-6 md:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_-24px_60px_rgba(0,0,0,0.92)] relative overflow-hidden group will-change-transform transition-colors duration-500 hover:border-[var(--color-signal)]/55"
      >
        {/* Top Progressive Cyan Accent Line */}
        <div
          className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[var(--color-signal)] via-[var(--color-signal)]/60 to-transparent z-20"
          style={{ width: `${((idx + 1) / total) * 100}%` }}
        />

        {/* Subtle Ambient Radial Highlight */}
        <div className="absolute -top-16 right-0 size-80 sm:size-[28rem] bg-[radial-gradient(circle_at_70%_25%,rgba(41,217,255,0.1),transparent_70%)] pointer-events-none" />

        {/* Depth Recede Overlay when buried beneath next card */}
        {!isLast && (
          <motion.div
            style={{ opacity: dimOpacity }}
            className="absolute inset-0 bg-[#000000] pointer-events-none z-30"
            aria-hidden="true"
          />
        )}

        <div className="relative z-10 flex flex-col gap-4 sm:gap-5">
          {/* Card Top Bar */}
          <div className="flex items-center justify-start border-b border-white/10 pb-2.5 sm:pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="size-1.5 rounded-full bg-[var(--color-signal)] animate-pulse" />
              <span className="font-mono text-[0.6875rem] sm:text-xs font-bold text-[var(--color-silver)] tracking-wider uppercase">
                {stepLabel} {'//'} CORE MODULE
              </span>
            </div>
          </div>

          {/* Balanced 2-Column Content Grid (Zero Empty Void) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 md:gap-9 items-stretch">
            {/* Left Stage (7 cols): Giant Wordmark, Title, Description & CTA */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4 sm:gap-5">
              <div>
                <div className="flex items-baseline gap-2.5 sm:gap-4 mb-2 sm:mb-3">
                  <span className="font-mono text-base sm:text-2xl font-bold text-[var(--color-signal)]">
                    {stepLabel}
                  </span>
                  <h3 className="text-[9vw] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-black leading-[0.94] uppercase tracking-[-0.04em] text-dual-gradient whitespace-nowrap">
                    {cap.tickerTitle}
                    <span
                      className="text-[var(--color-signal)]"
                      style={{ WebkitTextFillColor: 'var(--color-signal)' }}
                    >
                      .
                    </span>
                  </h3>
                </div>

                <h4 className="text-lg sm:text-2xl md:text-[1.7rem] font-extrabold uppercase tracking-tight text-[var(--color-paper)] group-hover:text-[var(--color-signal)] transition-colors duration-300 leading-tight">
                  {cap.title}
                </h4>

                <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm md:text-[0.9375rem] text-[var(--color-silver)] leading-relaxed max-w-2xl">
                  {cap.desc}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-signal)]/10 border border-[var(--color-signal)]/30">
                  <span className="size-1.5 rounded-full bg-[var(--color-signal)] animate-pulse" />
                  <span className="font-mono text-[0.6875rem] sm:text-xs font-semibold text-[var(--color-paper)]">
                    {cap.metric}
                  </span>
                </div>

                <Link
                  href={cap.href}
                  data-cursor="Explore"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-paper)] hover:text-[var(--color-signal)] transition-colors border-b border-[var(--color-signal)] pb-1 whitespace-nowrap"
                >
                  Deep-Dive Capability →
                </Link>
              </div>
            </div>

            {/* Right Stage (5 cols): Structured Architectural Deliverables Panel */}
            <div className="lg:col-span-5 rounded-xl sm:rounded-2xl border border-white/10 bg-[#0d0d0d]/90 p-4 sm:p-5 md:p-6 flex flex-col justify-between gap-4 relative overflow-hidden">
              {/* Subtle Architectural Grid inside Blueprint Box */}
              <div
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />

              {/* Giant Ghost Module Index in Corner */}
              <span
                className="absolute -top-3 right-3 font-mono text-6xl sm:text-7xl font-black text-white/[0.04] select-none pointer-events-none leading-none"
                aria-hidden="true"
              >
                {stepLabel}
              </span>

              <div className="relative z-10 flex items-center justify-between">
                <p className="label text-[var(--color-signal)]">
                  Key Engineering Highlights
                </p>

              </div>

              <ul className="relative z-10 flex flex-col divide-y divide-white/10">
                {cap.features.map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between gap-3 py-2 sm:py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-[0.6875rem] text-[var(--color-signal)] font-bold shrink-0">
                        0{i + 1}
                      </span>
                      <span className="text-xs sm:text-[0.8125rem] font-semibold uppercase tracking-wider text-[var(--color-paper)] truncate">
                        {feat}
                      </span>
                    </div>
                    <span className="text-[var(--color-signal)]/70 text-xs shrink-0">
                      ✦
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ServicesStack() {
  const stackRef = useRef(null);

  const capabilities = [
    {
      num: '1',
      tickerTitle: 'WEB APPS',
      title: 'High-Performance Web Architecture',
      desc: 'High-speed Next.js platforms, corporate flagships, and headless web experiences engineered for sub-second load times and flawless mobile responsiveness.',
      features: ['Next.js 16 & Turbopack', 'Headless CMS Architecture', 'Conversion-Optimized UI', 'Sub-second Hydration'],
      metric: '99/100 Core Web Vitals',
      href: '/services/web-development',
    },
    {
      num: '2',
      tickerTitle: 'CUSTOM ERP',
      title: 'Batch Production & Operations ERP',
      desc: 'Complete industrial ERP platforms linking multi-warehouse inventory, batch manufacturing cycles, automated GST invoicing, and real-time dispatch manifests.',
      features: ['Multi-Warehouse Tracking', 'Automated GST Invoicing', 'Batch Recipe Formulations', 'Barcode Dispatch Scanners'],
      metric: '99.4% Stock Reconciliation',
      href: '/services/erp-development',
    },
    {
      num: '3',
      tickerTitle: 'SMART CRM',
      title: 'Sales Pipelines & Operations CRM',
      desc: 'Custom customer relationship platforms with visual deal stages, automated WhatsApp follow-ups, lead routing, and granular team commissions.',
      features: ['Kanban Visual Funnels', 'WhatsApp Business APIs', 'Instant Quotation Engines', 'Field Agent Geo-Tracking'],
      metric: '3.4x Faster Pipeline Velocity',
      href: '/services/crm-development',
    },
    {
      num: '4',
      tickerTitle: 'SAAS ENGINE',
      title: 'Scalable Cloud SaaS Products',
      desc: 'Multi-tenant cloud applications built with robust role-based access control, automated recurring subscription billing, and enterprise security vaults.',
      features: ['Multi-Tenant Database Design', 'Stripe & Razorpay Billing', 'Granular Role-Based Access', 'Automated Onboarding Flows'],
      metric: '99.98% High-Availability SLA',
      href: '/services',
    },
    {
      num: '5',
      tickerTitle: 'AUTOMATION',
      title: 'API Integrations & Workflows',
      desc: 'Resilient backend engines that bridge fragmented software, eliminate error-prone manual spreadsheets, and automate high-volume data operations.',
      features: ['High-Throughput REST APIs', 'Spreadsheet Data Ingestion', 'Automated PDF/Excel Reports', 'Webhook Event Buses'],
      metric: '100% Manual Data Entry Eliminated',
      href: '/services/custom-software',
    },
  ];

  // Track vertical scroll progress across the 5-card stacking container
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start 20%', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="capabilities"
      aria-labelledby="services-title"
      className="relative bg-[var(--color-ink)] text-[var(--color-paper)] border-b border-white/10 py-16 sm:py-24 md:py-28"
    >
      {/* Top Section Header Bar */}
      <div className="gutter flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 sm:pb-10 mb-6 sm:mb-8 border-b border-white/10">
        <div className="min-w-0">
          <p className="label text-[var(--color-silver)] mb-2">
            {'//'} Core Capabilities
          </p>
          <h2
            id="services-title"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold uppercase tracking-tight"
          >
            <span className="text-dual-gradient">Systems built for</span>{' '}
            <span className="whitespace-nowrap inline-flex items-baseline">
              <span className="text-dual-gradient">scale</span>
              <span className="text-[var(--color-signal)]">.</span>
            </span>
          </h2>
        </div>

        <CutButton href="/services" variant="outline" dataCursor="Explore" className="self-start sm:self-auto">
          Explore All Services
        </CutButton>
      </div>

      {/* Sticky Stacking Cards Container */}
      <div
        ref={stackRef}
        className="gutter relative flex flex-col gap-[12vh] sm:gap-[16vh] md:gap-[20vh] pb-4 sm:pb-8"
      >
        {capabilities.map((cap, idx) => (
          <CapabilityStackCard
            key={cap.num}
            cap={cap}
            idx={idx}
            total={capabilities.length}
            progress={smoothProgress}
          />
        ))}
      </div>
    </section>
  );
}
