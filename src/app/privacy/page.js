'use client';

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter max-w-4xl flex flex-col gap-10 text-[var(--color-silver)]">
        <p className="label text-[var(--color-signal)]">[ Legal ]</p>
        <h1 className="display-md uppercase text-[var(--color-paper)]">Privacy Policy</h1>
        <p className="text-sm">Last updated: October 2026</p>

        <section className="flex flex-col gap-4 text-sm leading-relaxed">
          <h2 className="text-lg font-bold uppercase text-[var(--color-paper)]">1. Information We Collect</h2>
          <p>
            When you interact with NK Technologies via our website, contact forms, or project estimation tools, we may collect personal identifiers including your name, corporate email address, phone/WhatsApp number, and project technical details provided in inquiries.
          </p>
        </section>

        <section className="flex flex-col gap-4 text-sm leading-relaxed">
          <h2 className="text-lg font-bold uppercase text-[var(--color-paper)]">2. How We Use Information</h2>
          <p>
            Your information is used strictly to evaluate project feasibility, provide technical scoping and cost estimates, and communicate updates regarding your software development inquiries. We never sell, rent, or trade your data to third-party marketing brokers.
          </p>
        </section>

        <section className="flex flex-col gap-4 text-sm leading-relaxed">
          <h2 className="text-lg font-bold uppercase text-[var(--color-paper)]">3. Data Security & NDA</h2>
          <p>
            All architectural diagrams, database models, and commercial operational flows shared with NK Technologies are treated as strictly confidential under bilateral non-disclosure terms.
          </p>
        </section>
      </div>
    </div>
  );
}
