'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

function WordSpan({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className="inline-block [&:not(:last-child)]:mr-[0.22em] will-change-[opacity]"
    >
      {word}{' '}
    </motion.span>
  );
}

function WordReveal({ text, className = '', inline = false, progress, range = [0, 1] }) {
  const words = text.split(' ');
  const step = (range[1] - range[0]) / Math.max(1, words.length);

  return (
    <span className={`${inline ? 'inline-block' : 'block'} ${className}`}>
      {words.map((word, idx) => {
        const start = range[0] + idx * step * 0.7;
        const end = Math.min(range[1], start + step * 0.9);
        return (
          <WordSpan
            key={idx}
            word={word}
            progress={progress}
            range={[start, end]}
          />
        );
      })}
    </span>
  );
}

export default function IntroStatement() {
  const sectionRef = useRef(null);
  const part1Ref = useRef(null);
  const verbsRef = useRef(null);
  const part3Ref = useRef(null);

  // Part 1: Word-by-word illumination
  const { scrollYProgress: part1Scroll } = useScroll({
    target: part1Ref,
    offset: ['start 85%', 'end 50%'],
  });

  // Part 2: Kinetic opposing horizontal motion
  const { scrollYProgress: verbsScroll } = useScroll({
    target: verbsRef,
    offset: ['start end', 'end start'],
  });
  const smoothVerbs = useSpring(verbsScroll, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.001,
  });

  // Exactly matching Krutonic's verb momentum:
  // Row 1 (Discover): -8% to 18%
  // Row 2 (Architect): 24% to -6%
  // Row 3 (Optimize): -2% to 34%
  // Row 4 (Scale): 14% to -14%
  const x1 = useTransform(smoothVerbs, [0, 1], ['-8%', '18%']);
  const x2 = useTransform(smoothVerbs, [0, 1], ['24%', '-6%']);
  const x3 = useTransform(smoothVerbs, [0, 1], ['-2%', '34%']);
  const x4 = useTransform(smoothVerbs, [0, 1], ['14%', '-14%']);

  // Part 3: Word-by-word illumination + Underline scale
  const { scrollYProgress: part3Scroll } = useScroll({
    target: part3Ref,
    offset: ['start 85%', 'end 50%'],
  });
  const underlineScale = useTransform(part3Scroll, [0.35, 0.75], [0, 1]);

  const verbs = [
    { word: 'Discover', x: x1, solid: false },
    { word: 'Architect', x: x2, solid: true },
    { word: 'Optimize', x: x3, solid: false },
    { word: 'Scale', x: x4, solid: false },
  ];

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      aria-labelledby="intro-title"
      className="relative overflow-clip bg-[var(--color-ink)] pt-24 pb-28 md:pt-36 md:pb-44 border-b border-white/10"
    >
      {/* ======================================================== */}
      {/* 1. TOP STATEMENT: We don't just write code.              */}
      {/* ======================================================== */}
      <div ref={part1Ref} className="gutter">
        <p className="label mb-8 text-[var(--color-silver)] md:mb-14">
          Engineering Philosophy
        </p>

        <h2
          id="intro-title"
          className="display-xl relative z-20 uppercase select-none text-[var(--color-paper)]"
        >
          <WordReveal
            text="We don't just"
            progress={part1Scroll}
            range={[0, 0.5]}
          />
          <span className="block md:pl-[16vw]">
            <WordReveal
              text="write code"
              inline={true}
              progress={part1Scroll}
              range={[0.3, 0.85]}
            />
            <span className="text-[var(--color-signal)]">.</span>
          </span>
        </h2>
      </div>

      {/* ======================================================== */}
      {/* 2. MIDDLE KINETIC VERB REEL (Krutonic exact layout)     */}
      {/* ======================================================== */}
      <div
        ref={verbsRef}
        className="my-16 select-none md:my-28 overflow-hidden flex flex-col gap-1 md:gap-2.5"
        aria-hidden="true"
      >
        {verbs.map((item) => (
          <motion.div
            key={item.word}
            style={{ x: item.x }}
            className={`text-[19vw] leading-[0.86] font-extrabold tracking-[-0.05em] whitespace-nowrap uppercase will-change-transform md:text-[14vw] ${item.solid
              ? 'text-dual-gradient'
              : 'text-outline [--stroke-c:rgba(245,245,242,0.75)] [--stroke-w:1.25px] md:[--stroke-w:2px]'
              }`}
          >
            <span>{item.word}</span>
            <span className={item.solid ? 'text-[var(--color-signal)]' : undefined}>
              .
            </span>
          </motion.div>
        ))}
      </div>

      {/* ======================================================== */}
      {/* 3. BOTTOM STATEMENT: We engineer what your business...   */}
      {/* ======================================================== */}
      <div ref={part3Ref} className="gutter grid gap-10 md:grid-cols-12 md:gap-12">
        <p className="display-xl relative z-20 uppercase select-none text-[var(--color-paper)] md:col-span-12 md:pl-[4vw]">
          <WordReveal
            text="We engineer what"
            progress={part3Scroll}
            range={[0, 0.4]}
          />
          <WordReveal
            text="your business"
            className="md:pl-[10vw]"
            progress={part3Scroll}
            range={[0.2, 0.65]}
          />
          <span className="block md:pl-[2vw]">
            <span className="relative inline-block">
              <span className="text-[var(--color-signal)]">truly</span>
              <motion.span
                style={{ scaleX: underlineScale }}
                className="absolute -bottom-[0.06em] left-0 h-[0.06em] w-full origin-left bg-[var(--color-signal)]"
              />
            </span>{' '}
            <span className="whitespace-nowrap inline-flex items-baseline">
              <WordReveal
                text="requires"
                inline={true}
                progress={part3Scroll}
                range={[0.45, 0.85]}
              />
              <span className="text-[var(--color-signal)]">.</span>
            </span>
          </span>
        </p>

        <p className="max-w-sm text-base leading-relaxed text-[var(--color-silver)] md:col-span-5 md:col-start-8 md:text-lg">
          From customer-facing Next.js platforms to automated industrial ERPs, field sales CRMs, and high-throughput backend APIs, NK Technologies turns operational friction into streamlined digital power.
        </p>
      </div>
    </section>
  );
}
