'use client';

import CutButton from './CutButton';

export default function CtaSection() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative overflow-clip bg-[var(--color-ink)] py-16 sm:py-24 md:py-48 border-b border-white/10"
    >
      <div className="gutter flex flex-col items-center text-center gap-8">
        <p className="label text-[var(--color-signal)]">[ Next Step ]</p>

        <h2 id="cta-title" className="display-xl uppercase max-w-5xl">
          <span className="block text-dual-gradient">
            Have an idea?
          </span>
          <span className="block text-dual-gradient">
            Let&apos;s build it<span className="text-[var(--color-signal)]">.</span>
          </span>
        </h2>

        <p className="max-w-xl text-base md:text-lg text-[var(--color-silver)] font-normal leading-relaxed">
          Tell us what you&apos;re trying to solve. Bring your operational bottlenecks, feature wishlists, or your messiest spreadsheet.
        </p>

        <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
          <CutButton href="/contact" variant="primary" dataCursor="Go">
            Start a Project
          </CutButton>
          <a
            href="mailto:nehalkharadi658@gmail.com"
            data-cursor="Email"
            className="text-xs font-bold uppercase tracking-widest text-[var(--color-silver)] hover:text-[var(--color-paper)] transition-colors px-3 py-3 sm:px-6 sm:py-4 break-all sm:break-normal text-center"
          >
            nehalkharadi658@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
