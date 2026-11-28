'use client';

import Link from 'next/link';
import CutButton from '@/components/CutButton';

export default function ServicesPage() {
  const serviceCategories = [
    {
      num: '01',
      title: 'Custom ERP Development',
      badge: 'Manufacturing & Enterprise',
      summary: 'Centralized software tailored for chemical factories, manufacturing plants, wholesale distributors, and engineering businesses.',
      deliverables: [
        'Multi-Warehouse Inventory & Lot Batch Tracking',
        'Automated GST Invoicing, E-Way Bills & Tax Compliance',
        'Raw Material Purchase Orders & Vendor Evaluation',
        'Production Recipe Work Orders & Machine Downtime Logs',
        'COA (Certificate of Analysis) Quality Vault & Barcode Dispatch',
      ],
      href: '/services/erp-development',
    },
    {
      num: '02',
      title: 'Sales & Field CRM Platforms',
      badge: 'High-Conversion Sales Operations',
      summary: 'Purpose-built CRM engineered for real estate builders, solar EPC installers, export traders, and high-ticket service companies.',
      deliverables: [
        'Visual Deal Pipeline & Multi-Tier Kanban Boards',
        'Omnichannel Ingestion (Meta Ads, Google, Website, WhatsApp)',
        'Automated WhatsApp Follow-Ups, Brochure Delivery & Drip Sequences',
        'Field Staff GPS Check-Ins, Site Audits & Quotation Calculators',
        'Executive Revenue Forecasts & Agent Commission Dashboards',
      ],
      href: '/services/crm-development',
    },
    {
      num: '03',
      title: 'Website & Digital Product Engineering',
      badge: 'Editorial & Brand Acceleration',
      summary: 'State-of-the-art Next.js websites that combine striking typographic motion with blazing page speeds and lead generation mechanics.',
      deliverables: [
        'Custom Next.js 16 Architecture & Micro-Animations',
        'Headless CMS for Instant Marketing Content Updates',
        'Interactive Scope Calculators & Instant Quote Estimators',
        'Technical SEO Optimization & 95+ Core Web Vitals Performance',
        'Seamless Third-Party API & Webhook Integrations',
      ],
      href: '/services/web-development',
    },
    {
      num: '04',
      title: 'Custom Business Software & Automation',
      badge: 'Operational Efficiency',
      summary: 'Eliminate error-prone spreadsheets, repetitive data entry, and fragmented tools with tailored internal web tools.',
      deliverables: [
        'Automated Excel & CSV Reconciliation Engines',
        'Staff Performance & Task Assignment Portals',
        'Custom Financial Billing & PDF Generation Engines',
        'Role-Based Security Levels (Staff, Manager, Superadmin)',
        'Full Database Modernization & Legacy Migration',
      ],
      href: '/services/custom-software',
    },
  ];

  return (
    <div className="pt-24 pb-16 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter">
        {/* Header */}
        <div className="flex flex-col gap-6 pb-12 md:pb-20 border-b border-white/10">
          <p className="label text-[var(--color-signal)]">[ Capabilities & Architecture ]</p>
          <h1 className="display-lg uppercase">
            <span className="text-dual-gradient">Services Overview</span><span className="text-[var(--color-signal)]">.</span>
          </h1>
          <p className="max-w-2xl text-base md:text-lg text-[var(--color-silver)] leading-relaxed">
            We don’t do cookie-cutter software. Every platform is architected around how your business earns, operates, and scales.
          </p>
        </div>

        {/* Detailed Service Cards */}
        <div className="flex flex-col divide-y divide-white/10">
          {serviceCategories.map((s) => (
            <div key={s.num} className="py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[var(--color-signal)]">
                    {s.num} {'//'}
                  </span>
                  <span className="label text-[var(--color-mute)]">{s.badge}</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-[var(--color-paper)]">
                  {s.title}
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-[var(--color-silver)] pt-2">
                  {s.summary}
                </p>
                <div className="pt-4">
                  <CutButton href={s.href} variant="outline" dataCursor="View">
                    Detailed Architecture
                  </CutButton>
                </div>
              </div>

              {/* Deliverables List */}
              <div className="lg:col-span-7 bg-[var(--color-coal)] p-8 md:p-12 border border-white/10 flex flex-col gap-6">
                <p className="label text-[var(--color-signal)]">[ Engineered Deliverables ]</p>
                <ul className="flex flex-col divide-y divide-white/5">
                  {s.deliverables.map((item, i) => (
                    <li key={i} className="py-3.5 flex items-start gap-4 text-xs md:text-sm text-[var(--color-paper)]">
                      <span className="text-[var(--color-signal)] font-mono font-bold mt-0.5">0{i + 1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-10 md:p-16 bg-[var(--color-coal)] border border-dashed border-white/20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <span className="label text-[var(--color-signal)]">[ Ready to Build? ]</span>
            <h3 className="text-2xl md:text-4xl font-extrabold uppercase text-[var(--color-paper)]">
              Let&apos;s map your system requirements.
            </h3>
            <p className="text-sm text-[var(--color-silver)] max-w-lg">
              We provide free initial scoping calls to calculate architecture requirements and timeline estimates.
            </p>
          </div>
          <CutButton href="/contact" variant="primary" dataCursor="Go">
            Book Scoping Call
          </CutButton>
        </div>
      </div>
    </div>
  );
}
