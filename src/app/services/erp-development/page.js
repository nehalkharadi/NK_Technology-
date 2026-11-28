'use client';

import CutButton from '@/components/CutButton';

export default function ErpDevelopmentPage() {
  const modules = [
    { title: 'Inventory & Stock Reconciliations', desc: 'Real-time multi-location warehouse visibility, barcode scanner integration, batch expiration alerts, and automated reorder points.' },
    { title: 'Production & Batch Tracking', desc: 'Bill of Materials (BOM), formulation yield logs, work order execution stages, and automated machine downtime calculations.' },
    { title: 'GST Billing & Financial Accounting', desc: 'Auto-generation of GST tax invoices, e-Way bills, credit note ledgers, automated payment reconciliations, and Tally export bridge.' },
    { title: 'Purchase & Vendor Management', desc: 'Vendor comparison matrices, automated RFQ dispatches, gate-inward quality checks (GRN), and payment terms tracking.' },
    { title: 'Quality Assurance & COA Vault', desc: 'Certificate of Analysis (COA) generation, lab test parameter verifications, and compliance document archiving.' },
    { title: 'Dispatch & Logistics Logistics', desc: 'Packing list auto-assembly, transport vehicle allocation, driver consignment notes, and delivery confirmation logs.' },
  ];

  return (
    <div className="pt-32 pb-24 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter flex flex-col gap-24">
        {/* Hero */}
        <div className="flex flex-col gap-6 max-w-4xl">
          <p className="label text-[var(--color-signal)]">[ Enterprise Engineering ]</p>
          <h1 className="display-lg uppercase">
            <span className="text-dual-gradient">Custom ERP Development</span><span className="text-[var(--color-signal)]">.</span>
          </h1>
          <p className="text-base md:text-xl text-[var(--color-silver)] leading-relaxed">
            Engineered specifically for manufacturing plants, chemical processors, and wholesale distributors. Unify your entire factory floor, inventory, and accounts into one cohesive system.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <CutButton href="/contact" variant="primary" dataCursor="Go">
              Request ERP Scoping
            </CutButton>
            <CutButton href="/work" variant="outline" dataCursor="View">
              See Chemical ERP Study
            </CutButton>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="flex flex-col gap-10">
          <div className="border-b border-white/10 pb-6 flex items-end justify-between">
            <p className="label text-[var(--color-paper)]">Engineered Modules</p>
            <span className="text-xs text-[var(--color-mute)]">Tailored to your operational flowchart</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((m, i) => (
              <div key={i} className="p-8 bg-[var(--color-coal)] border border-white/10 flex flex-col gap-4 hover:border-[var(--color-signal)]/60 transition-colors">
                <span className="font-mono text-sm font-bold text-[var(--color-signal)]">
                  0{i + 1} {'//'}
                </span>
                <h2 className="text-xl font-bold uppercase text-[var(--color-paper)]">
                  {m.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--color-silver)]">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Callout */}
        <div className="p-10 md:p-16 bg-[#070707] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="label text-[var(--color-signal)]">[ Why Not Off-The-Shelf? ]</span>
            <h2 className="text-2xl md:text-4xl font-extrabold uppercase text-[var(--color-paper)]">
              Generic software fails when your operations are unique.
            </h2>
            <p className="text-sm md:text-base text-[var(--color-silver)] leading-relaxed">
              SAP and Oracle cost fortunes to customize, while off-the-shelf software doesn’t fit your batch chemical formulas or dispatch steps. NK Technologies builds clean, scalable ERPs designed exactly around how your business works.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <CutButton href="/contact" variant="primary">
              Discuss Your Flow
            </CutButton>
          </div>
        </div>
      </div>
    </div>
  );
}
