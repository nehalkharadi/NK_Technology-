'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function Footer() {
  const wordmarkRef = useRef(null);

  // Parallax scroll tracking for kinetic wordmark reveal at the bottom
  const { scrollYProgress } = useScroll({
    target: wordmarkRef,
    offset: ['start end', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 22,
    restDelta: 0.001,
  });

  // N K slides smoothly inward from left
  const nkX = useTransform(smoothProgress, [0, 1], ['-8%', '0%']);
  // T E C H slides smoothly inward from right
  const techX = useTransform(smoothProgress, [0, 1], ['8%', '0%']);
  // Clean star rotates smoothly as user scrolls
  const starRotate = useTransform(smoothProgress, [0, 1], [-90, 0]);
  const starScale = useTransform(smoothProgress, [0, 0.6, 1], [0.65, 1.1, 1]);
  const navLinks = [
    { name: 'Work', href: '/work' },
    { name: 'Services', href: '/services' },
    { name: 'Process', href: '/process' },
    { name: 'About', href: '/about' },
    { name: 'Insights', href: '/insights' },
    { name: 'Contact', href: '/contact' },
  ];

  const serviceLinks = [
    { name: 'Custom ERP Development', href: '/services/erp-development' },
    { name: 'Sales CRM Systems', href: '/services/crm-development' },
    { name: 'Website Engineering', href: '/services/web-development' },
    { name: 'Custom Business Software', href: '/services/custom-software' },
  ];

  return (
    <footer className="relative overflow-clip border-t border-white/10 bg-[var(--color-ink)] pt-16 pb-10 md:pt-32 md:pb-12">
      <div className="gutter flex flex-col gap-12 md:gap-20">
        {/* Top 4-Column Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Link href="/" className="inline-block" data-cursor="NK">
              <div className="relative h-[42px] w-[95px]">
                <Image
                  src="/assets/images/nk-gradient-transparent.png"
                  alt="NK Technologies"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[var(--color-silver)] max-w-sm">
              Digital product studio engineering custom ERPs, CRMs, web applications, and custom business software for modern enterprises across India and global markets.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <p className="label text-[var(--color-paper)]">Pages</p>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-xs uppercase tracking-wider text-[var(--color-silver)] hover:text-[var(--color-signal)] transition-colors"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <p className="label text-[var(--color-paper)]">Services</p>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-xs uppercase tracking-wider text-[var(--color-silver)] hover:text-[var(--color-signal)] transition-colors"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <p className="label text-[var(--color-paper)]">Contact</p>
            <ul className="flex flex-col gap-2 text-xs text-[var(--color-silver)]">
              <li>
                <a
                  href="mailto:nehalkharadi658@gmail.com"
                  className="hover:text-[var(--color-signal)] transition-colors font-medium"
                >
                  nehalkharadi658@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919687306256"
                  className="hover:text-[var(--color-signal)] transition-colors"
                >
                  +91 9687306256
                </a>
              </li>
              <li className="pt-2 text-[var(--color-mute)]">
                Gujarat, India · Serving Worldwide
              </li>
            </ul>
          </div>
        </div>

        {/* Massive Split Architectural Wordmark with Dual Gradient & Scroll-driven Motion */}
        <motion.div
          ref={wordmarkRef}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-white/10 pt-16 select-none overflow-hidden"
          aria-hidden="true"
        >
          <div className="flex items-center justify-center gap-1.5 sm:gap-4 md:gap-7 lg:gap-9 text-[clamp(2.2rem,13.5vw,14.5rem)] font-extrabold tracking-[-0.05em] leading-[0.75] uppercase text-center">
            <motion.span
              style={{ x: nkX }}
              className="text-dual-gradient inline-block will-change-transform"
            >
              N K
            </motion.span>
            <motion.span
              style={{ rotate: starRotate, scale: starScale }}
              whileHover={{ rotate: 90, scale: 1.15 }}
              transition={{ duration: 0.4 }}
              className="text-[var(--color-signal)] inline-block will-change-transform select-none cursor-pointer"
            >
              ✦
            </motion.span>
            <motion.span
              style={{ x: techX }}
              className="text-dual-gradient inline-block will-change-transform"
            >
              T E C H
            </motion.span>
          </div>
        </motion.div>

        {/* Bottom Meta & Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-[var(--color-mute)]">
          <p>© 2026 NK Technologies. All rights reserved  Founded & Built by the Founder of NK-Tech .</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[var(--color-silver)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--color-silver)] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
