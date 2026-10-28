'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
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
    <footer className="relative overflow-clip border-t border-white/10 bg-[var(--color-ink)] pt-20 pb-12 md:pt-32">
      <div className="gutter flex flex-col gap-20">
        {/* Top 4-Column Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 items-start">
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
                  href="mailto:contact@nktechnologies.in"
                  className="hover:text-[var(--color-signal)] transition-colors font-medium"
                >
                  contact@nktechnologies.in
                </a>
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="hover:text-[var(--color-signal)] transition-colors"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="pt-2 text-[var(--color-mute)]">
                Gujarat, India · Serving Worldwide
              </li>
            </ul>
          </div>
        </div>

        {/* Massive Split Architectural Wordmark with Dual Gradient */}
        <div className="border-t border-white/10 pt-16 select-none overflow-hidden" aria-hidden="true">
          <p className="text-[14.5vw] font-extrabold tracking-[-0.05em] leading-[0.75] uppercase text-center">
            <span className="text-dual-gradient opacity-75">N K</span> <span className="text-[var(--color-signal)]/60">✦</span> <span className="text-dual-gradient opacity-75">T E C H</span>
          </p>
        </div>

        {/* Bottom Meta & Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-[var(--color-mute)]">
          <p>© 2026 NK Technologies. All rights reserved. Technology in motion.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[var(--color-silver)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--color-silver)] transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
