'use client';

import CutButton from '@/components/CutButton';

export default function ProcessPage() {
  const phases = [
    {
      num: 'Phase 01',
      title: 'Discovery & Workflow Audit',
      duration: 'Week 1 - 2',
      activities: [
        'On-site or virtual operational flowcharting',
        'Reviewing existing spreadsheets, paper forms, and accounting ledgers',
        'Identifying daily operational bottlenecks and manual friction points',
        'Architecture specification document & database entity mapping',
      ],
    },
    {
      num: 'Phase 02',
      title: 'Interactive Wireframing & UX',
      duration: 'Week 3 - 4',
      activities: [
        'Clickable interactive prototypes for all user roles',
        'Validation with actual warehouse staff, sales reps, and leadership',
        'Design token system & Krutonic-style fluid responsive components',
        'Final UX sign-off before writing production code',
      ],
    },
    {
      num: 'Phase 03',
      title: 'Agile Engineering Sprints',
      duration: 'Week 5 - 10',
      activities: [
        'Relational database modeling with automated audit history',
        'API endpoint construction & third-party webhook integrations',
        'Bi-weekly staging deployment demos with your project leads',
        'Continuous code reviews, security scans, and performance testing',
      ],
    },
    {
      num: 'Phase 04',
      title: 'Rigorous QA & Real-World Staging',
      duration: 'Week 11 - 12',
      activities: [
        'Simulated stress tests with peak data loads and concurrency',
        'Edge case validation & button-double-click resistance',
        'Staff role permission boundary testing and security audit',
        'Dry-run deployment with legacy data import verification',
      ],
    },
    {
      num: 'Phase 05',
      title: 'Go-Live, Staff Training & Support',
      duration: 'Ongoing',
      activities: [
        'Production server cutover with zero downtime',
        'Live training sessions & recorded video SOP walk-throughs',
        'Direct developer Slack/WhatsApp emergency hotline',
        'Continuous feature enhancements as your company expands',
      ],
    },
  ];

  return (
    <div className="pt-24 pb-16 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter flex flex-col gap-12 md:gap-24">
        {/* Header */}
        <div className="flex flex-col gap-6 max-w-4xl">
          <p className="label text-[var(--color-signal)]">[ Engineering Methodology ]</p>
          <h1 className="display-lg uppercase">
            <span className="text-dual-gradient">How We Work</span><span className="text-[var(--color-signal)]">.</span>
          </h1>
          <p className="text-base md:text-xl text-[var(--color-silver)] leading-relaxed">
            No mystery. No disappearing acts between kickoff and launch. Here is the exact phased engineering pipeline we use to deliver enterprise-grade software on schedule.
          </p>
        </div>

        {/* Phases Timeline */}
        <div className="flex flex-col divide-y divide-white/10">
          {phases.map((p, i) => (
            <div key={i} className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 flex flex-col gap-3">
                <span className="font-mono text-sm font-bold text-[var(--color-signal)]">{p.num} {'//'}</span>
                <h2 className="text-2xl md:text-4xl font-extrabold uppercase text-[var(--color-paper)]">
                  {p.title}
                </h2>
                <span className="label text-[var(--color-mute)] mt-1">{p.duration}</span>
              </div>

              <div className="lg:col-span-8 bg-[var(--color-coal)] p-8 md:p-12 border border-white/10">
                <p className="label text-[var(--color-silver)] mb-6">[ Key Activities & Deliverables ]</p>
                <ul className="flex flex-col divide-y divide-white/5">
                  {p.activities.map((act, idx) => (
                    <li key={idx} className="py-3 flex items-start gap-4 text-sm text-[var(--color-paper)]">
                      <span className="text-[var(--color-signal)] font-mono font-bold mt-0.5">✦</span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-8 p-10 md:p-16 bg-[var(--color-coal)] border border-dashed border-white/20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <span className="label text-[var(--color-signal)]">[ Transparent Collaboration ]</span>
            <h3 className="text-2xl md:text-4xl font-extrabold uppercase text-[var(--color-paper)]">
              Ready to start Phase 01?
            </h3>
            <p className="text-sm text-[var(--color-silver)] max-w-lg">
              Let&apos;s map your company&apos;s flowchart and identify immediate high-impact automation opportunities.
            </p>
          </div>
          <CutButton href="/contact" variant="primary" dataCursor="Go">
            Kickoff Scoping
          </CutButton>
        </div>
      </div>
    </div>
  );
}
