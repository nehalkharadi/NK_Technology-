'use client';

import CutButton from '@/components/CutButton';

export default function CrmDevelopmentPage() {
  const features = [
    { title: 'Visual Kanban Deal Pipelines', desc: 'Drag-and-drop opportunity cards with automated stage transition rules, expected close dates, and probability metrics.' },
    { title: 'Omnichannel Lead Ingestion', desc: 'Direct webhook integrations syncing inquiries from Meta Ads, Google Ads, IndiaMART, JustDial, and web forms in sub-second speed.' },
    { title: 'WhatsApp Business API Automation', desc: 'Instant automated greetings, brochure PDFs delivery on WhatsApp, quotation acknowledgments, and recurring payment reminders.' },
    { title: 'Field Staff GPS & Site Audits', desc: 'Mobile-first field technician check-ins, geotagged site photo uploads, and dynamic calculation of quotation specs in the field.' },
    { title: 'Quotation & Invoice Generators', desc: 'Generate branded PDF quotations with line-item discounts, GST computation, and digital signature acceptance in under 60 seconds.' },
    { title: 'Sales Rep Commission & Forecasts', desc: 'Real-time sales leaderboards, conversion rate analytics by marketing channel, and automated payout commission logs.' },
  ];

  return (
    <div className="pt-32 pb-24 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter flex flex-col gap-24">
        {/* Hero */}
        <div className="flex flex-col gap-6 max-w-4xl">
          <p className="label text-[var(--color-signal)]">[ High-Conversion Architecture ]</p>
          <h1 className="display-lg uppercase">
            <span className="text-dual-gradient">Custom CRM Software</span><span className="text-[var(--color-signal)]">.</span>
          </h1>
          <p className="text-base md:text-xl text-[var(--color-silver)] leading-relaxed">
            Engineered for real estate builders, solar EPC installers, export brokers, and high-ticket sales teams. Turn leaked inquiries into a predictable, automated revenue engine.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <CutButton href="/contact" variant="primary" dataCursor="Go">
              Build Your CRM
            </CutButton>
            <CutButton href="/work" variant="outline" dataCursor="View">
              See Solar EPC CRM Case Study
            </CutButton>
          </div>
        </div>

        {/* Features Grid */}
        <div className="flex flex-col gap-10">
          <div className="border-b border-white/10 pb-6 flex items-end justify-between">
            <p className="label text-[var(--color-paper)]">CRM Architecture Capabilities</p>
            <span className="text-xs text-[var(--color-mute)]">Optimized for conversion velocity</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="p-8 bg-[var(--color-coal)] border border-white/10 flex flex-col gap-4 hover:border-[var(--color-signal)]/60 transition-colors">
                <span className="font-mono text-sm font-bold text-[var(--color-signal)]">
                  0{i + 1} {'//'}
                </span>
                <h2 className="text-xl font-bold uppercase text-[var(--color-paper)]">
                  {f.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--color-silver)]">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Conversion Guarantee */}
        <div className="p-10 md:p-16 bg-[#070707] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="label text-[var(--color-signal)]">[ The Operational Reality ]</span>
            <h2 className="text-2xl md:text-4xl font-extrabold uppercase text-[var(--color-paper)]">
              Sales teams ignore CRMs that are clunky.
            </h2>
            <p className="text-sm md:text-base text-[var(--color-silver)] leading-relaxed">
              When software feels slow, reps stop updating notes and leads fall through the cracks. We design frictionless, lightning-fast CRM interfaces that sales reps genuinely enjoy using daily.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <CutButton href="/contact" variant="primary">
              Schedule CRM Demo
            </CutButton>
          </div>
        </div>
      </div>
    </div>
  );
}
