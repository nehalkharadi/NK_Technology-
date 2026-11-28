'use client';

import CutButton from '@/components/CutButton';

export default function CustomSoftwarePage() {
  const capabilities = [
    { title: 'Spreadsheet Workflow Replacement', desc: 'Turn fragile Excel macros and shared Google Sheets into multi-user secure web software with database audit trails.' },
    { title: 'Automated Billing & Invoice Engines', desc: 'Custom recurring subscription models, GST e-invoices, transport distance rate calculations, and ledger exports.' },
    { title: 'Internal Staff & Ops Portals', desc: 'Role-based authorization dashboards for field technicians, operations dispatchers, accountants, and company leadership.' },
    { title: 'Data Migration & Legacy Upgrades', desc: 'Modernize legacy desktop FoxPro or VB systems into cloud-hosted web apps without data loss or downtime.' },
    { title: 'Third-Party API Integrations', desc: 'Unify payments (Razorpay/Stripe), communication (WhatsApp/Twilio), shipping logistics, and government tax portals.' },
    { title: 'Enterprise Cloud Security', desc: 'End-to-end encrypted sessions, granular row-level permissions, daily automatic backups, and disaster recovery.' },
  ];

  return (
    <div className="pt-32 pb-24 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter flex flex-col gap-24">
        {/* Hero */}
        <div className="flex flex-col gap-6 max-w-4xl">
          <p className="label text-[var(--color-signal)]">[ Tailored Engineering ]</p>
          <h1 className="display-lg uppercase">
            <span className="text-dual-gradient">Custom Software</span><span className="text-[var(--color-signal)]">.</span>
          </h1>
          <p className="text-base md:text-xl text-[var(--color-silver)] leading-relaxed">
            When standard SaaS platforms fail to fit your operational reality, we build software engineered around your exact rules, equations, and data flows.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <CutButton href="/contact" variant="primary" dataCursor="Go">
              Discuss Software Scope
            </CutButton>
            <CutButton href="/work" variant="outline" dataCursor="View">
              See Case Studies
            </CutButton>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((c, i) => (
            <div key={i} className="p-8 bg-[var(--color-coal)] border border-white/10 flex flex-col gap-4 hover:border-[var(--color-signal)]/60 transition-colors">
              <span className="font-mono text-sm font-bold text-[var(--color-signal)]">
                0{i + 1} {'//'}
              </span>
              <h2 className="text-xl font-bold uppercase text-[var(--color-paper)]">
                {c.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-silver)]">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
