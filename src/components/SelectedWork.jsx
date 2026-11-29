'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import CutButton from './CutButton';

export default function SelectedWork() {
  const targetRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const projects = [
    {
      id: '01',
      title: 'Solarix Energy EPC Suite',
      category: 'Enterprise CRM & Field Workflow System',
      description: 'End-to-end solar project pipeline tracking from lead acquisition and site audit to subsidy document processing, installer scheduling, and automated WhatsApp payment milestones.',
      tags: ['Solar EPC', 'Custom CRM', 'WhatsApp API', 'Field Audits', 'Milestone Invoicing'],
      image: '/assets/images/project-solar.jpg',
      metric: '3.4x faster pipeline velocity',
      href: '/work',
    },
    {
      id: '02',
      title: 'AuraChem Plant Operations ERP',
      category: 'Batch Manufacturing & Multi-Warehouse ERP',
      description: 'Unified chemical plant operations connecting recipe formulations, GST invoice generations, batch yield calculations, inventory expiry alerts, and barcode dispatch logistics.',
      tags: ['Chemical ERP', 'Batch Tracking', 'GST Billing', 'Warehouse Sync', 'Audit Vault'],
      image: '/assets/images/project-chemical.jpg',
      metric: '99.4% stock reconciliation accuracy',
      href: '/work',
    },
    {
      id: '03',
      title: 'Nexus Prime Real Estate Portal',
      category: 'High-Conversion Web App & Broker CRM',
      description: 'Interactive property catalogue with 3D floorplan tours, automated brochure download gates, lead source attribution, and instant agent assignment algorithms.',
      tags: ['Real Estate', 'Next.js Web App', 'Lead Routing', 'Brochure Gating', 'Interactive Tours'],
      image: '/assets/images/project-realestate.jpg',
      metric: '42% increase in qualified inquiries',
      href: '/work',
    },
  ];

  // Vertical Scroll Controlled Horizontal Scroll Pinning (340vh track)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Smooth horizontal slide: glides through all 3 cards from left to right as you scroll down
  const x = useTransform(smoothProgress, [0, 1], ['0%', '-64%']);

  // Progress line width for top scrubber
  const progressWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  // Sync active project index for UI tabs & live indicator
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (latest < 0.36) {
      setActiveIdx(0);
    } else if (latest < 0.72) {
      setActiveIdx(1);
    } else {
      setActiveIdx(2);
    }
  });

  // Jump smoothly to a specific project card
  const scrollToProject = (index) => {
    if (!targetRef.current) return;
    const rect = targetRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const top = scrollTop + rect.top;
    const scrollableDist = rect.height - window.innerHeight;
    const targetFraction = index === 0 ? 0.05 : index === 1 ? 0.48 : 0.92;
    window.scrollTo({
      top: top + targetFraction * scrollableDist,
      behavior: 'smooth',
    });
  };

  const handlePrev = () => {
    if (activeIdx > 0) scrollToProject(activeIdx - 1);
  };

  const handleNext = () => {
    if (activeIdx < projects.length - 1) scrollToProject(activeIdx + 1);
  };

  return (
    <section
      ref={targetRef}
      id="work"
      aria-labelledby="work-title"
      className="relative bg-[var(--color-ink)] border-b border-white/10"
      style={{ height: '340vh' }}
    >
      {/* Sticky Fullscreen Pinned Viewport Container */}
      <div className="sticky top-0 h-[100dvh] max-h-screen w-full flex flex-col justify-between overflow-hidden bg-[var(--color-ink)] pt-16 pb-2 sm:pt-20 sm:pb-6 md:pt-24 md:pb-8 z-20">
        
        {/* Top Slim Cyan Progress Track */}
        <div className="w-full h-[2px] bg-white/10 absolute top-0 left-0 right-0 z-30">
          <motion.div
            style={{ width: progressWidth }}
            className="h-full bg-[var(--color-signal)] shadow-[0_0_12px_var(--color-signal)]"
          />
        </div>

        {/* Section Header Bar */}
        <div className="gutter flex items-center justify-between pb-2.5 sm:pb-4 border-b border-white/10 z-20">
          <div className="min-w-0 pr-2">
            <p className="label text-[var(--color-silver)] text-[0.6875rem] sm:text-xs whitespace-nowrap mb-0.5 sm:mb-1">
              [ 02 {'//'} Flagship Deployments ]
            </p>
            <h2
              id="work-title"
              className="text-base sm:text-2xl md:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight truncate sm:whitespace-normal"
            >
              <span className="text-dual-gradient">Engineered for real scale</span>
              <span className="text-[var(--color-signal)]">.</span>
            </h2>
          </div>

          {/* Stepper & Arrows Controls */}
          <div className="flex items-center gap-2.5 sm:gap-5 shrink-0">
            <div className="font-mono text-xs sm:text-sm text-[var(--color-mute)] tracking-wider">
              <span className="text-[var(--color-signal)] font-bold">0{activeIdx + 1}</span>
              <span className="mx-1">/</span>
              <span>0{projects.length}</span>
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeIdx === 0}
                aria-label="Previous case study"
                className="size-7 sm:size-8 flex items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 hover:text-white hover:border-[var(--color-signal)] transition-colors disabled:opacity-30 disabled:pointer-events-none text-xs"
              >
                ←
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={activeIdx === projects.length - 1}
                aria-label="Next case study"
                className="size-7 sm:size-8 flex items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 hover:text-white hover:border-[var(--color-signal)] transition-colors disabled:opacity-30 disabled:pointer-events-none text-xs"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Pinning Stage: 3 Rounded Cards Flowing Horizontally On Vertical Scroll */}
        <div className="relative w-full flex-1 flex items-center overflow-hidden my-auto select-none py-1 sm:py-4">
          <motion.div
            style={{ x }}
            className="flex items-center gap-4 sm:gap-10 md:gap-14 w-max will-change-transform pl-[var(--gutter)] pr-[var(--gutter)]"
          >
            {projects.map((proj, idx) => {
              const isActive = activeIdx === idx;

              return (
                <article
                  key={proj.id}
                  className={`w-[88vw] sm:w-[80vw] lg:w-[72vw] max-w-[1100px] shrink-0 rounded-2xl sm:rounded-3xl border transition-all duration-500 bg-[#080808]/90 backdrop-blur-xl p-3.5 sm:p-7 md:p-9 shadow-2xl relative overflow-hidden group ${
                    isActive
                      ? 'border-[var(--color-signal)]/50 shadow-[0_10px_40px_rgba(41,217,255,0.12)]'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Subtle Ambient Radial Highlight */}
                  <div className="absolute top-0 right-0 size-72 sm:size-96 bg-[radial-gradient(circle_at_70%_20%,rgba(41,217,255,0.07),transparent_70%)] pointer-events-none" />

                  <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 md:gap-10 items-center relative z-10">
                    {/* Details Column */}
                    <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-2 sm:gap-4 md:gap-5">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <span className="font-mono text-xs font-semibold text-[var(--color-signal)]">
                          {proj.id} {'//'}
                        </span>
                        <span className="label text-[var(--color-mute)] text-[0.625rem] sm:text-xs truncate">
                          {proj.category}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-2xl md:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-[var(--color-paper)] leading-[1.1] group-hover:text-[var(--color-signal)] transition-colors duration-300">
                        {proj.title}
                      </h3>

                      <p className="text-xs sm:text-sm md:text-base leading-relaxed text-[var(--color-silver)] line-clamp-2 sm:line-clamp-3 md:line-clamp-none">
                        {proj.description}
                      </p>

                      {/* Rounded Pill Tags */}
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5 sm:pt-1">
                        {proj.tags.map((tag, i) => (
                          <span
                            key={i}
                            className={`text-[0.625rem] sm:text-[0.6875rem] font-semibold uppercase tracking-wider px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/5 border border-white/10 text-[var(--color-silver)] ${
                              i >= 3 ? 'hidden sm:inline-block' : 'inline-block'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Metric Callout & Action */}
                      <div className="flex items-center justify-between gap-2 pt-1.5 sm:pt-2 border-t border-white/10">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <span className="size-1.5 sm:size-2 rounded-full bg-[var(--color-signal)] animate-pulse" />
                          <span className="text-[0.6875rem] sm:text-xs font-bold uppercase tracking-wider text-[var(--color-paper)]">
                            {proj.metric}
                          </span>
                        </div>

                        <Link
                          href={proj.href}
                          data-cursor="Explore"
                          className="inline-flex items-center gap-1 text-[0.6875rem] sm:text-xs font-bold uppercase tracking-wider text-[var(--color-signal)] hover:underline whitespace-nowrap"
                        >
                          Explore →
                        </Link>
                      </div>
                    </div>

                    {/* Interactive Mockup Frame - Uncropped 16:9 Aspect Ratio with object-contain on mobile */}
                    <div className="order-1 lg:order-2 lg:col-span-7 w-full shrink-0">
                      <Link
                        href={proj.href}
                        data-cursor="View"
                        className="block relative w-full aspect-[16/9] sm:aspect-[16/10] overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#060606] group-hover:border-[var(--color-signal)]/60 transition-all duration-500 shadow-2xl"
                      >
                        <Image
                          src={proj.image}
                          alt={proj.title}
                          fill
                          priority={idx === 0}
                          sizes="(max-width: 1024px) 88vw, 50vw"
                          className="object-contain sm:object-cover sm:object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/40 via-transparent to-transparent opacity-60 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" />
                        
                        {/* Live Deployed Badge */}
                        <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-[#050505]/85 backdrop-blur-md border border-white/15 text-[0.5625rem] sm:text-[0.625rem] font-mono font-semibold text-[var(--color-signal)] uppercase tracking-wider">
                          [ DEPLOYED ASSET ]
                        </div>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* End Cap Sprint Card */}
            <div className="w-[280px] sm:w-[340px] shrink-0 rounded-2xl sm:rounded-3xl border border-dashed border-white/20 bg-white/[0.02] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xl">
              <div>
                <span className="label text-[var(--color-signal)] mb-2 block">
                  [ Open Sprint ]
                </span>
                <h4 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[var(--color-paper)]">
                  Your Custom System Here.
                </h4>
                <p className="text-xs sm:text-sm text-[var(--color-silver)] leading-relaxed pt-2">
                  Ready to architect a tailored digital engine for your enterprise?
                </p>
              </div>

              <CutButton href="/contact" variant="primary" dataCursor="Initiate">
                Initiate Project
              </CutButton>
            </div>
          </motion.div>
        </div>

        {/* Bottom Interactive Navigation & Action Bar */}
        <div className="gutter flex items-center justify-between pt-3 sm:pt-4 border-t border-white/10 z-20">
          {/* Clickable Quick Tabs */}
          <div className="flex items-center gap-2 sm:gap-3">
            {projects.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToProject(i)}
                className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border transition-all text-xs font-mono uppercase tracking-wider ${
                  activeIdx === i
                    ? 'bg-[var(--color-signal)]/10 border-[var(--color-signal)] text-[var(--color-signal)] shadow-[0_0_12px_rgba(41,217,255,0.25)]'
                    : 'bg-white/5 border-white/10 text-[var(--color-mute)] hover:text-white hover:border-white/20'
                }`}
              >
                <span className="font-bold">{p.id}</span>
                <span className="hidden md:inline text-[0.6875rem]">{p.title.split(' ')[0]}</span>
              </button>
            ))}

            <span className="hidden lg:inline text-[0.6875rem] font-mono text-[var(--color-mute)] pl-3">
              [ SCROLL VERTICALLY // HORIZONTAL PINNED DECK ]
            </span>
          </div>

          {/* View All Case Studies Button */}
          <CutButton href="/work" variant="outline" dataCursor="Explore">
            View All Case Studies
          </CutButton>
        </div>
      </div>
    </section>
  );
}
