'use client';

import { useState } from 'react';
import Image from 'next/image';
import CutButton from '@/components/CutButton';

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'ERP Systems', 'Custom CRM', 'Web Applications'];

  const projects = [
    {
      id: '01',
      title: 'The Poonam Hair Salon',
      cat: 'Web Applications',
      client: 'The Poonam Hair Salon (Zadeshwar, Bharuch)',
      timeframe: 'Live Production Deployment',
      desc: 'Complete digital flagship engineered in a royal plum, soft lavender, and champagne-gold palette for Bharuch No.01 Professional Salon at Rang Complex INOX, Zadeshwar. Includes 7 categorized hair & skin service suites, a 4-part gallery, Google Maps directions, and instant WhatsApp booking.',
      tags: ['Next.js 16', 'Online Booking', 'WhatsApp API', '7 Service Suites', 'Local SEO'],
      image: '/assets/images/poonam-salon-panel.jpg',
      metrics: ['Bharuch No.01 Salon Flagship', '7 Hair & Skin Service Suites', 'Direct WhatsApp Booking'],
      liveUrl: 'https://www.thepoonamsalon.shop/',
    },
    {
      id: '02',
      title: 'AuraChem Plant Operations ERP',
      cat: 'ERP Systems',
      client: 'Aura Chemical Industries (Dahej GIDC)',
      timeframe: '16 Weeks Sprint',
      desc: 'Centralized plant management software unifying raw material chemical batch yields, real-time tank level monitors, automated GST e-way bills, quality test certificates (COA), and dispatch barcodes across 3 warehouses.',
      tags: ['Batch Manufacturing', 'Chemical ERP', 'GST E-Invoicing', 'Warehouse Barcodes', 'COA Lab Vault'],
      image: '/assets/images/aurachem-erp-panel.jpg',
      metrics: ['99.4% Stock Accuracy', '15 min Batch Reconciliation', 'Zero Regulatory Fines'],
    },
    {
      id: '03',
      title: 'Nexus Prime Real Estate Portal',
      cat: 'Web Applications',
      client: 'Nexus Realty Group',
      timeframe: '8 Weeks Sprint',
      desc: 'Ultra-fast Next.js property portal featuring immersive 3D walkthroughs, unit availability grids, automated brochure download gating, and broker commission attribution dashboards.',
      tags: ['Next.js 16', '3D Walkthroughs', 'Lead Gating', 'Broker Network', 'Performance Engine'],
      image: '/assets/images/nexus-realestate-panel.jpg',
      metrics: ['42% Qualified Lead Lift', '1.1s Mobile Page Load', '2,400+ Monthly Inquiries'],
    },
  ];

  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.cat === activeFilter);

  return (
    <div className="pt-24 pb-16 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter">
        {/* Header */}
        <div className="flex flex-col gap-6 pb-12 md:pb-16 border-b border-white/10">
          <p className="label text-[var(--color-signal)]">[ Portfolio & Case Studies ]</p>
          <h1 className="display-lg uppercase">
            <span className="text-dual-gradient">Selected Work</span><span className="text-[var(--color-signal)]">.</span>
          </h1>
          <p className="max-w-2xl text-base md:text-lg text-[var(--color-silver)] leading-relaxed">
            Real enterprise software engineered to solve chaotic operational workflows. Explore our recent deployments across ERP, CRM, and digital platforms.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                data-cursor="Select"
                className={`text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-all duration-300 border ${activeFilter === cat
                  ? 'bg-[var(--color-signal)] text-[#050505] border-[var(--color-signal)] shadow-[0_0_15px_rgba(41,217,255,0.4)]'
                  : 'bg-white/5 text-[var(--color-silver)] border-white/10 hover:border-white/30'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List */}
        <div className="flex flex-col divide-y divide-white/10">
          {filtered.map((proj) => (
            <article key={proj.id} className="py-10 sm:py-16 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[var(--color-signal)]">
                    {proj.id} {'//'}
                  </span>
                  <span className="label text-[var(--color-mute)]">
                    {proj.client}
                  </span>
                </div>

                <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-[var(--color-paper)]">
                  {proj.title}
                </h2>

                <p className="text-sm md:text-base leading-relaxed text-[var(--color-silver)]">
                  {proj.desc}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-2">
                  {proj.metrics.map((m, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-paper)]">
                      <span className="size-1.5 rounded-full bg-[var(--color-signal)]" />
                      {m}
                    </div>
                  ))}
                </div>

                {/* Tags & Live Link */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-[0.6875rem] font-semibold uppercase tracking-wider px-3 py-1 bg-white/5 border border-white/10 text-[var(--color-silver)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-wider text-[var(--color-signal)] hover:underline whitespace-nowrap"
                    >
                      Visit Live Site ↗
                    </a>
                  )}
                </div>
              </div>

              {/* Mockup */}
              <div className="lg:col-span-7">
                <div
                  data-cursor="View"
                  className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-[var(--color-coal)] shadow-2xl"
                >
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Claim Next Spot CTA */}
        <div className="mt-16 p-10 md:p-16 bg-[var(--color-coal)] border border-dashed border-white/20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <span className="label text-[var(--color-signal)]">[ Start Your Case Study ]</span>
            <h3 className="text-2xl md:text-4xl font-extrabold uppercase text-[var(--color-paper)]">
              Have a complex system in mind?
            </h3>
            <p className="text-sm text-[var(--color-silver)] max-w-lg">
              Let&apos;s build an engineered solution tailored specifically to your company&apos;s exact requirements.
            </p>
          </div>
          <CutButton href="/contact" variant="primary" dataCursor="Go">
            Book Architecture Call
          </CutButton>
        </div>
      </div>
    </div>
  );
}
