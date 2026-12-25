'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import CutButton from './CutButton';

function StackingCard({ proj, idx, total, progress }) {
  const isLast = idx === total - 1;
  const startStep = idx / total;
  const endStep = 1;
  const targetScale = 1 - (total - 1 - idx) * 0.045;

  // Gently scale down underlying cards as newer cards stack over them
  const scale = useTransform(progress, [startStep, endStep], [1, targetScale]);
  // Subtle recede overlay for depth on lower cards in the stack
  const dimOpacity = useTransform(
    progress,
    [startStep, Math.min(1, startStep + 0.38)],
    [0, isLast ? 0 : 0.42]
  );

  return (
    <div
      className="sticky [--stack-base:94px] [--stack-step:12px] sm:[--stack-base:108px] sm:[--stack-step:14px] md:[--stack-base:120px] md:[--stack-step:18px]"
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
        className="w-full rounded-2xl sm:rounded-3xl border border-white/15 bg-[#080808] p-4 sm:p-7 md:p-9 shadow-[0_-24px_60px_rgba(0,0,0,0.92)] relative overflow-hidden group will-change-transform transition-colors duration-500 hover:border-[var(--color-signal)]/50"
      >
        {/* Subtle Ambient Radial Highlight */}
        <div className="absolute top-0 right-0 size-72 sm:size-96 bg-[radial-gradient(circle_at_70%_20%,rgba(41,217,255,0.08),transparent_70%)] pointer-events-none" />

        {/* Depth Recede Overlay when buried beneath next card */}
        {!isLast && (
          <motion.div
            style={{ opacity: dimOpacity }}
            className="absolute inset-0 bg-[#000000] pointer-events-none z-30"
            aria-hidden="true"
          />
        )}

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 md:gap-10 items-center relative z-10">
          {/* Left Column: Project Details */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-2.5 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span className="font-mono text-xs font-semibold text-[var(--color-signal)] shrink-0">
                {proj.id} {'//'}
              </span>
              <span className="label text-[var(--color-mute)] text-[0.625rem] sm:text-xs truncate">
                {proj.category}
              </span>
            </div>

            <h3 className="text-lg sm:text-2xl md:text-3xl lg:text-[2.1rem] font-extrabold uppercase tracking-tight text-[var(--color-paper)] leading-[1.08] group-hover:text-[var(--color-signal)] transition-colors duration-300">
              {proj.title}
            </h3>

            <p className="text-xs sm:text-sm md:text-[0.9375rem] leading-relaxed text-[var(--color-silver)] line-clamp-3 md:line-clamp-none">
              {proj.description}
            </p>

            {/* Rounded Pill Tags */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5">
              {proj.tags.map((tag, i) => (
                <span
                  key={i}
                  className={`text-[0.625rem] sm:text-[0.6875rem] font-semibold uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[var(--color-silver)] ${i >= 3 ? 'hidden sm:inline-block' : 'inline-block'
                    }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Metric Callout & Action */}
            <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/10">
              <div className="flex items-center gap-2">
                <span className="size-1.5 sm:size-2 rounded-full bg-[var(--color-signal)] animate-pulse" />
                <span className="text-[0.6875rem] sm:text-xs font-bold uppercase tracking-wider text-[var(--color-paper)]">
                  {proj.metric}
                </span>
              </div>

              {proj.href.startsWith('http') ? (
                <a
                  href={proj.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Visit"
                  className="inline-flex items-center gap-1 text-[0.6875rem] sm:text-xs font-bold uppercase tracking-wider text-[var(--color-signal)] hover:underline whitespace-nowrap"
                >
                  Visit Live Site ↗
                </a>
              ) : (
                <Link
                  href={proj.href}
                  data-cursor="Explore"
                  className="inline-flex items-center gap-1 text-[0.6875rem] sm:text-xs font-bold uppercase tracking-wider text-[var(--color-signal)] hover:underline whitespace-nowrap"
                >
                  Explore →
                </Link>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Mockup Frame */}
          <div className="order-1 lg:order-2 lg:col-span-7 w-full shrink-0">
            <Link
              href={proj.href}
              target={proj.href.startsWith('http') ? '_blank' : undefined}
              rel={proj.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              data-cursor="View"
              className="block relative w-full aspect-[16/9] sm:aspect-[16/10] overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#050505] group-hover:border-[var(--color-signal)]/60 transition-colors duration-500 shadow-2xl"
            >
              <Image
                src={proj.image}
                alt={proj.title}
                fill
                priority={idx === 0}
                sizes="(max-width: 1024px) 92vw, 55vw"
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />

              {/* Deployed Asset Tag */}
              <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-[#050505]/85 backdrop-blur-md border border-white/15 text-[0.5625rem] sm:text-[0.625rem] font-mono font-semibold text-[var(--color-signal)] uppercase tracking-wider">
                {proj.badge}
              </div>
            </Link>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function SelectedWork() {
  const stackRef = useRef(null);

  const projects = [
    {
      id: '01',
      title: 'The Poonam Hair Salon',
      category: 'Luxury Salon Web Platform & Booking System',
      description:
        'Bespoke Next.js web application built for Bharuch’s premier salon in Zadeshwar, featuring 7 hair & skin service suites, a 4-stage photo gallery, instant WhatsApp appointment booking, and full local SEO.',
      tags: ['Next.js 16', 'Online Booking', 'WhatsApp API', '7 Service Suites', 'Local SEO'],
      image: '/assets/images/poonam-salon-panel.jpg',
      badge: '[ 01 // POONAM SALON ]',
      metric: 'Bharuch No.01 Salon · Live Booking',
      href: 'https://www.thepoonamsalon.shop/',
    },
    {
      id: '02',
      title: 'AuraChem Plant Operations ERP',
      category: 'Batch Manufacturing & Multi-Warehouse ERP',
      description:
        'Unified chemical plant operations connecting recipe formulations, GST invoice generations, batch yield calculations, inventory expiry alerts, and barcode dispatch logistics.',
      tags: ['Chemical ERP', 'Batch Tracking', 'GST Billing', 'Warehouse Sync', 'Audit Vault'],
      image: '/assets/images/aurachem-erp-panel.jpg',
      badge: '[ 02 // AURACHEM ERP ]',
      metric: '99.4% stock reconciliation accuracy',
      href: '/work',
    },
    {
      id: '03',
      title: 'Nexus Prime Real Estate Portal',
      category: 'High-Conversion Web App & Broker CRM',
      description:
        'Interactive property catalogue with 3D floorplan tours, automated brochure download gates, lead source attribution, and instant agent assignment algorithms.',
      tags: ['Real Estate', 'Next.js Web App', 'Lead Routing', 'Brochure Gating', 'Interactive Tours'],
      image: '/assets/images/nexus-realestate-panel.jpg',
      badge: '[ 03 // NEXUS PORTAL ]',
      metric: '42% increase in qualified inquiries',
      href: '/work',
    },
  ];

  // Track vertical scroll progress across the stacking deck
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
      id="work"
      aria-labelledby="work-title"
      className="relative bg-[var(--color-ink)] border-b border-white/10 py-16 sm:py-24 md:py-28"
    >
      {/* Top Section Header Bar */}
      <div className="gutter flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 sm:pb-12 mb-6 sm:mb-10 border-b border-white/10">
        <div className="min-w-0">
          <p className="label text-[var(--color-silver)] mb-2">
            2 {'//'} Flagship Deployments
          </p>
          <h2
            id="work-title"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold uppercase tracking-tight"
          >
            <span className="text-dual-gradient">Engineered for real</span>{' '}
            <span className="whitespace-nowrap inline-flex items-baseline">
              <span className="text-dual-gradient">scale</span>
              <span className="text-[var(--color-signal)]">.</span>
            </span>
          </h2>
        </div>

        <CutButton href="/work" variant="outline" dataCursor="Explore" className="self-start sm:self-auto">
          View All Case Studies
        </CutButton>
      </div>

      {/* Sticky Stacking Cards Container */}
      <div
        ref={stackRef}
        className="gutter relative flex flex-col gap-[16vh] sm:gap-[22vh] md:gap-[26vh] pb-4 sm:pb-8"
      >
        {projects.map((proj, idx) => (
          <StackingCard
            key={proj.id}
            proj={proj}
            idx={idx}
            total={projects.length}
            progress={smoothProgress}
          />
        ))}
      </div>
    </section>
  );
}
