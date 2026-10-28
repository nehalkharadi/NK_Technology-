'use client';

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter max-w-4xl flex flex-col gap-10 text-[var(--color-silver)]">
        <p className="label text-[var(--color-signal)]">[ Legal ]</p>
        <h1 className="display-md uppercase text-[var(--color-paper)]">Terms & Conditions</h1>
        <p className="text-sm">Last updated: October 2026</p>

        <section className="flex flex-col gap-4 text-sm leading-relaxed">
          <h2 className="text-lg font-bold uppercase text-[var(--color-paper)]">1. Scope of Engagement</h2>
          <p>
            All custom software development, ERP implementations, and website engineering projects are governed by detailed Statements of Work (SOW) specifying milestones, acceptance criteria, and intellectual property assignments.
          </p>
        </section>

        <section className="flex flex-col gap-4 text-sm leading-relaxed">
          <h2 className="text-lg font-bold uppercase text-[var(--color-paper)]">2. Intellectual Property</h2>
          <p>
            Upon receipt of final milestone payments, full intellectual property and source code ownership of custom developed software systems transfer completely to the client, free of recurring vendor lock-in.
          </p>
        </section>

        <section className="flex flex-col gap-4 text-sm leading-relaxed">
          <h2 className="text-lg font-bold uppercase text-[var(--color-paper)]">3. Warranty & Defect Resolution</h2>
          <p>
            All deployed software comes with an included post-launch warranty window covering defect fixes and operational stabilization at zero additional charge.
          </p>
        </section>
      </div>
    </div>
  );
}
