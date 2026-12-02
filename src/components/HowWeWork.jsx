'use client';

export default function HowWeWork() {
  const steps = [
    {
      num: '01',
      title: 'Operational Discovery',
      desc: 'We map out your business workflow, audit manual data friction, and pinpoint the exact bottlenecks holding back your team’s speed.',
    },
    {
      num: '02',
      title: 'Precision Architecture',
      desc: 'We engineer relational schemas, intuitive interfaces, and automated business logic built specifically around your operating rules.',
    },
    {
      num: '03',
      title: 'Stress & Load Testing',
      desc: 'We run high-concurrency benchmarks, stress-test real-world operational flows, and ensure peak database integrity before going live.',
    },
    {
      num: '04',
      title: 'Deployment & Telemetry',
      desc: 'Zero-downtime production rollout, hands-on user training, and proactive live telemetry to ensure seamless daily enterprise operations.',
    },
  ];

  return (
    <section aria-labelledby="process-title" className="relative bg-[var(--color-coal)] py-16 sm:py-24 md:py-40 border-b border-white/10">
      <div className="gutter">
        {/* Header */}
        <div className="flex flex-col gap-6 pb-10 md:pb-20 border-b border-white/10">
          <p className="label text-[var(--color-signal)]">{'//'} Execution Methodology </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 id="process-title" className="display-lg uppercase">
              <span className="text-dual-gradient">
                <span className="whitespace-nowrap">
                  Four Phases
                  <span
                    className="text-[var(--color-signal)]"
                    style={{ WebkitTextFillColor: 'var(--color-signal)' }}
                  >
                    .
                  </span>
                </span>{' '}
                Predictable{' '}
                <span className="whitespace-nowrap">
                  Outcomes
                  <span
                    className="text-[var(--color-signal)]"
                    style={{ WebkitTextFillColor: 'var(--color-signal)' }}
                  >
                    .
                  </span>
                </span>
              </span>
            </h2>
            <p className="max-w-md text-sm md:text-base text-[var(--color-silver)]">
              From the initial system blueprint to daily operations on the factory or office floor. Full accountability and direct technical access.
            </p>
          </div>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 md:pt-16">
          {steps.map((step) => (
            <div
              key={step.num}
              className="flex flex-col justify-between p-6 sm:p-8 bg-[var(--color-ink)] border border-white/10 hover:border-[var(--color-signal)]/50 transition-colors duration-300 min-h-[220px] md:min-h-[300px]"
            >
              <div className="flex flex-col gap-6">
                <span className="font-mono text-sm font-bold text-[var(--color-signal)]">
                  {step.num} {'//'}
                </span>
                <h3 className="text-xl md:text-2xl font-extrabold uppercase tracking-tight text-[var(--color-paper)]">
                  {step.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[var(--color-silver)] pt-6">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
