'use client';

export default function WhyUsLight() {
  const points = [
    {
      num: '01 / 04',
      title: 'Engineered for your DNA.',
      desc: 'Off-the-shelf software forces your company to twist its operations to fit rigid boxes. We build custom software that molds seamlessly to your exact business rules.',
    },
    {
      num: '02 / 04',
      title: 'Zero bloat, zero templates.',
      desc: 'No heavy third-party plugins, low-code shortcuts, or bloated frameworks. Every line of TypeScript, SQL query, and animation is purposefully handcrafted.',
    },
    {
      num: '03 / 04',
      title: 'Direct engineer collaboration.',
      desc: 'Work directly with the software architects designing and building your platform — without bureaucratic middlemen or communication delays.',
    },
    {
      num: '04 / 04',
      title: 'Industrial design meets speed.',
      desc: 'Aesthetics and raw processing performance belong together. We pair high-end interactive aesthetics with sub-second queries and airtight data security.',
    },
  ];

  return (
    <section
      aria-labelledby="why-title"
      className="relative bg-[var(--color-paper)] text-[var(--color-ink)] py-16 sm:py-24 md:py-40 select-none"
    >
      <div className="gutter">
        {/* Header */}
        <header className="pb-10 md:pb-24 border-b border-[#050505]/15">
          <p className="label mb-4 text-[#777b82]">[ 06 // The Studio Standard ]</p>
          <h2 id="why-title" className="display-lg uppercase text-[#050505]">
            Focused talent<span className="text-[#00beea]">.</span> Relentless execution<span className="text-[#00beea]">.</span>
          </h2>
        </header>

        {/* 4 Inverted Panels */}
        <div className="flex flex-col divide-y divide-[#050505]/15">
          {points.map((pt, i) => (
            <div
              key={i}
              className="py-8 sm:py-14 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="lg:col-span-3">
                <p className="label font-mono text-sm text-[#777b82]">{pt.num}</p>
              </div>
              <div className="lg:col-span-6">
                <h3 className="display-md uppercase tracking-tight text-[#050505]">
                  {pt.title}
                </h3>
              </div>
              <div className="lg:col-span-3">
                <p className="text-sm md:text-base leading-relaxed text-[#555] font-normal">
                  {pt.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
