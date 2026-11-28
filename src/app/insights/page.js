'use client';

import Link from 'next/link';

export default function InsightsPage() {
  const articles = [
    {
      id: '01',
      title: 'Why Off-The-Shelf ERPs Fail Chemical Batch Plants',
      date: 'October 2026',
      readTime: '6 min read',
      tag: 'ERP Architecture',
      excerpt: 'Most standard ERP platforms assume discrete assembly lines. Discover why continuous formulation yield variance and volatile raw material pricing demand custom database architecture.',
    },
    {
      id: '02',
      title: 'Eliminating Lead Leakage in High-Volume Solar EPC Businesses',
      date: 'September 2026',
      readTime: '5 min read',
      tag: 'Sales Automation',
      excerpt: 'How integrating WhatsApp automated quotation dispatch directly to GPS field audit technicians reduces solar sales cycle times by over 60%.',
    },
    {
      id: '03',
      title: 'The Hidden Cost of Running a 50-Person Company on Google Sheets',
      date: 'August 2026',
      readTime: '7 min read',
      tag: 'Custom Software',
      excerpt: 'Accidental formula overwrites, zero row-level permission control, and silent calculation errors: the operational inflection point where custom software becomes an urgent necessity.',
    },
  ];

  return (
    <div className="pt-24 pb-16 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter flex flex-col gap-12 md:gap-24">
        {/* Header */}
        <div className="flex flex-col gap-6 max-w-4xl">
          <p className="label text-[var(--color-signal)]">[ Engineering Perspectives ]</p>
          <h1 className="display-lg uppercase">
            <span className="text-dual-gradient">Insights & Research</span><span className="text-[var(--color-signal)]">.</span>
          </h1>
          <p className="text-base md:text-xl text-[var(--color-silver)] leading-relaxed">
            Technical breakdowns, operational case analyses, and architecture notes from our engineering trenches.
          </p>
        </div>

        {/* Articles List */}
        <div className="flex flex-col divide-y divide-white/10">
          {articles.map((art) => (
            <article key={art.id} className="py-10 sm:py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
              <div className="lg:col-span-3 flex flex-col gap-2">
                <span className="font-mono text-sm font-bold text-[var(--color-signal)]">{art.id} {'//'}</span>
                <span className="label text-[var(--color-mute)]">{art.tag}</span>
                <span className="text-xs text-[var(--color-silver)] mt-1">{art.date} · {art.readTime}</span>
              </div>
              <div className="lg:col-span-9 flex flex-col gap-4">
                <h2 className="text-2xl md:text-4xl font-extrabold uppercase text-[var(--color-paper)] hover:text-[var(--color-signal)] transition-colors">
                  <Link href="/contact" data-cursor="Read">
                    {art.title}
                  </Link>
                </h2>
                <p className="text-sm md:text-base text-[var(--color-silver)] leading-relaxed max-w-3xl">
                  {art.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
