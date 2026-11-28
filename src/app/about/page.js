'use client';

import CutButton from '@/components/CutButton';

export default function AboutPage() {
  const values = [
    { num: '01', title: 'Zero Bloat', desc: 'We don’t add code or external packages we don’t need. Clean, maintainable software that remains fast five years from now.' },
    { num: '02', title: 'Operational Empathy', desc: 'Before writing code, we sit with your operators, warehouse foremen, and dispatch clerks to understand the daily grit.' },
    { num: '03', title: 'Engineering Ownership', desc: 'We take direct personal responsibility for system uptime, security, and velocity. We don’t outsource to anonymous third parties.' },
    { num: '04', title: 'Long-Term Partnership', desc: 'Most of our clients have been with us through multiple growth stages. We build foundations meant to scale into hundreds of millions.' },
  ];

  return (
    <div className="pt-24 pb-16 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter flex flex-col gap-12 md:gap-24">
        {/* Header */}
        <div className="flex flex-col gap-6 max-w-4xl">
          <p className="label text-[var(--color-signal)]">[ About NK Technologies ]</p>
          <h1 className="display-lg uppercase">
            <span className="text-dual-gradient">Engineering for real business needs</span><span className="text-[var(--color-signal)]">.</span>
          </h1>
          <p className="text-base md:text-xl text-[var(--color-silver)] leading-relaxed">
            Headquartered in Gujarat, India, serving growing enterprises locally and globally across the United States, Europe, and the Middle East.
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 border-t border-b border-white/10 py-12 md:py-20">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="label text-[var(--color-mute)]">[ The Philosophy ]</span>
            <h2 className="text-2xl md:text-4xl font-extrabold uppercase text-[var(--color-paper)]">
              Software shouldn’t make life harder.
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6 text-sm md:text-base text-[var(--color-silver)] leading-relaxed">
            <p>
              Most enterprise software is notoriously frustrating: bloated interfaces, hundred-click workflows, and monthly licensing fees that increase every year without solving core headaches.
            </p>
            <p>
              NK Technologies was founded with a counter-intuitive principle: enterprise software should feel as fast, sleek, and effortless as the best consumer apps, backed by bulletproof database architecture and clear audit trails.
            </p>
            <p>
              Whether it is replacing an unmanageable Excel sheet that runs an entire factory floor or building a high-speed customer portal that acquires international enterprise clients, we craft digital products built to move businesses forward.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="flex flex-col gap-10">
          <p className="label text-[var(--color-paper)]">[ Studio Principles ]</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.num} className="p-8 bg-[var(--color-coal)] border border-white/10 flex flex-col gap-4">
                <span className="font-mono text-sm font-bold text-[var(--color-signal)]">{v.num} {'//'}</span>
                <h3 className="text-xl font-bold uppercase text-[var(--color-paper)]">{v.title}</h3>
                <p className="text-sm text-[var(--color-silver)] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action */}
        <div className="p-10 md:p-16 bg-[#070707] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <span className="label text-[var(--color-signal)]">[ Work With Us ]</span>
            <h3 className="text-2xl md:text-4xl font-extrabold uppercase text-[var(--color-paper)]">
              Let&apos;s build something serious together.
            </h3>
            <p className="text-sm text-[var(--color-silver)] max-w-lg">
              Have questions about how we work or want to evaluate your tech stack? Reach out directly.
            </p>
          </div>
          <CutButton href="/contact" variant="primary" dataCursor="Go">
            Start A Conversation
          </CutButton>
        </div>
      </div>
    </div>
  );
}
