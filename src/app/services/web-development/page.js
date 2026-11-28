'use client';

import CutButton from '@/components/CutButton';

export default function WebDevelopmentPage() {
  const pillars = [
    { title: 'Next.js 16 App Router', desc: 'Server components, dynamic streaming, and zero client-side JavaScript bloat for ultra-fast instant page loads.' },
    { title: 'Krutonic-Class Editorial Motion', desc: 'Fluid custom cursors, staggered character rolls, sticky pinned scrolls, and smooth Lenis momentum physics.' },
    { title: 'Interactive Conversion Mechanics', desc: 'Step-by-step project budget calculators, currency switchers, and instant meeting bookers that convert visitors into leads.' },
    { title: 'Headless CMS Architecture', desc: 'Empower non-technical marketing teams to publish case studies and news without touching code or risking design breakage.' },
    { title: 'Rock-Solid Technical SEO', desc: 'Automatic OpenGraph meta schemas, structured rich snippets, canonical routing, and perfect 95+ Core Web Vitals scores.' },
    { title: 'Global Multi-Region CDN', desc: 'Deployed across edge networks worldwide, guaranteeing sub-second response times for domestic and international clients.' },
  ];

  return (
    <div className="pt-32 pb-24 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter flex flex-col gap-24">
        {/* Hero */}
        <div className="flex flex-col gap-6 max-w-4xl">
          <p className="label text-[var(--color-signal)]">[ Digital Product Studio ]</p>
          <h1 className="display-lg uppercase">
            <span className="text-dual-gradient">Website Development</span><span className="text-[var(--color-signal)]">.</span>
          </h1>
          <p className="text-base md:text-xl text-[var(--color-silver)] leading-relaxed">
            We don’t build generic, boring agency websites. We craft high-speed editorial web experiences that command enterprise credibility and win high-ticket contracts.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <CutButton href="/contact" variant="primary" dataCursor="Go">
              Start Your Website
            </CutButton>
            <CutButton href="/work" variant="outline" dataCursor="View">
              Explore Case Studies
            </CutButton>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <div key={i} className="p-8 bg-[var(--color-coal)] border border-white/10 flex flex-col gap-4 hover:border-[var(--color-signal)]/60 transition-colors">
              <span className="font-mono text-sm font-bold text-[var(--color-signal)]">
                0{i + 1} {'//'}
              </span>
              <h2 className="text-xl font-bold uppercase text-[var(--color-paper)]">
                {p.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-silver)]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
