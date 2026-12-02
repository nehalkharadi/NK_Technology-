'use client';

import Link from 'next/link';

export default function FounderSection() {
  return (
    <section
      aria-labelledby="about-studio-title"
      className="relative overflow-clip bg-[var(--color-ink)] py-16 sm:py-24 md:py-40 border-b border-white/10"
    >
      <div className="gutter grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <p className="label text-[var(--color-silver)]"> 02 // About The Studio </p>
          <h2 id="about-studio-title" className="display-md uppercase">
            <span className="text-dual-gradient">Technology designed to solve real problems</span><span className="text-[var(--color-signal)]">.</span>
          </h2>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6 text-sm md:text-base text-[var(--color-silver)] leading-relaxed">
          <p>
            NK Technologies was founded around a simple, non-negotiable philosophy: technology should eliminate friction and accelerate business growth — never add unnecessary complexity.
          </p>
          <p>
            What began as crafting responsive web experiences has expanded into engineering full-stack digital architectures for manufacturing, renewable energy, distribution, and real estate enterprises. We combine modern engineering with deep domain empathy.
          </p>

          <div className="pt-4 flex items-center gap-6">
            <Link
              href="/about"
              data-cursor="Read"
              className="text-xs font-bold uppercase tracking-widest text-[var(--color-paper)] hover:text-[var(--color-signal)] transition-colors underline underline-offset-8"
            >
              Learn More About Our Team &amp; Stack &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
