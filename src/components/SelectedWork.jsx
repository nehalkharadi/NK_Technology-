'use client';

import Image from 'next/image';
import Link from 'next/link';
import CutButton from './CutButton';

export default function SelectedWork() {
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

  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-[var(--color-ink)] py-28 md:py-40 border-b border-white/10">
      <div className="gutter">
        {/* Section Header */}
        <div className="flex flex-col gap-4 pb-16 md:pb-24 border-b border-white/10">
          <p className="label text-[var(--color-silver)]">[ 02 // Flagship Deployments ]</p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 id="work-title" className="display-lg uppercase">
              <span className="text-dual-gradient">Engineered for real scale</span><span className="text-[var(--color-signal)]">.</span>
            </h2>
            <p className="max-w-md text-sm md:text-base text-[var(--color-silver)]">
              Designed around authentic operational problems — replacing chaos with custom, reliable digital engines.
            </p>
          </div>
        </div>

        {/* Project Cards List */}
        <div className="flex flex-col divide-y divide-white/10">
          {projects.map((proj) => (
            <article
              key={proj.id}
              className="group py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column: Details */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[var(--color-signal)]">
                    {proj.id} //
                  </span>
                  <span className="label text-[var(--color-mute)]">
                    {proj.category}
                  </span>
                </div>

                <h3 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-[var(--color-paper)] group-hover:text-[var(--color-signal)] transition-colors duration-300">
                  {proj.title}
                </h3>

                <p className="text-sm md:text-base leading-relaxed text-[var(--color-silver)]">
                  {proj.description}
                </p>

                {/* Pill Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {proj.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[0.6875rem] font-semibold uppercase tracking-wider px-3 py-1 bg-white/5 border border-white/10 text-[var(--color-silver)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Metric callout */}
                <div className="flex items-center gap-3 pt-2">
                  <span className="size-2 rounded-full bg-[var(--color-signal)]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-paper)]">
                    {proj.metric}
                  </span>
                </div>
              </div>

              {/* Right Column: Interactive Mockup Box */}
              <div className="lg:col-span-7">
                <Link
                  href={proj.href}
                  data-cursor="View"
                  className="block relative aspect-[16/10] overflow-hidden rounded-none border border-white/10 bg-[var(--color-coal)] group-hover:border-[var(--color-signal)]/60 transition-all duration-500 shadow-2xl"
                >
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500" />
                </Link>
              </div>
            </article>
          ))}

          {/* Bespoke Slot 04 Card */}
          <div className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#070707] p-8 md:p-14 border border-dashed border-white/20">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="label text-[var(--color-signal)]">
                [ Slot 04 // Open Engineering Sprint ]
              </span>
              <h3 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight">
                <span className="text-dual-gradient">Your Custom System Belongs Here</span><span className="text-[var(--color-signal)]">.</span>
              </h3>
              <p className="text-sm md:text-base text-[var(--color-silver)] leading-relaxed max-w-xl">
                Ready to replace manual friction with an automated software asset? We partner with ambitious organizations to architect tailor-made digital engines that scale.
              </p>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <CutButton href="/contact" variant="primary" dataCursor="Claim">
                Initiate Project
              </CutButton>
            </div>
          </div>
        </div>

        {/* View All Button */}
        <div className="pt-16 flex justify-center">
          <CutButton href="/work" variant="outline" dataCursor="Explore">
            View All Case Studies
          </CutButton>
        </div>
      </div>
    </section>
  );
}
