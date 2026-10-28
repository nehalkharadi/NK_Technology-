'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import CharRollLink from './CharRollLink';
import CutButton from './CutButton';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navItems = [
    { text: 'Home', href: '/' },
    { text: 'Work', href: '/work' },
    { text: 'Services', href: '/services' },
    { text: 'Process', href: '/process' },
    { text: 'About', href: '/about' },
    { text: 'Insights', href: '/insights' },
    { text: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-80 flex justify-center px-3 pt-3 md:px-6 md:pt-4 transition-all duration-500">
      <nav
        aria-label="Main"
        className={`flex w-full items-center justify-between border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] max-w-[124rem] px-4 sm:px-6 md:px-8 py-2 md:py-2.5 rounded-none ${
          scrolled
            ? 'border-white/15 bg-[#050505]/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
            : 'border-white/10 bg-[#070707]/60 backdrop-blur-md'
        }`}
      >
        {/* Brand Logo - Enlarged, crisp & responsive */}
        <Link href="/" className="flex items-center gap-3 group shrink-0" data-cursor="NK">
          <div className="relative h-[54px] w-[135px] sm:h-[60px] sm:w-[150px] md:h-[68px] md:w-[175px] flex items-center transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/assets/images/nk-gradient-transparent.png"
              alt="NK Technologies"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <CharRollLink
                href={item.href}
                text={item.text}
                isActive={pathname === item.href}
              />
            </li>
          ))}
        </ul>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:block">
            <CutButton href="/contact" variant="primary" dataCursor="Go">
              Start a Project
            </CutButton>
          </div>

          {/* Minimalist 2-line Hamburger Toggle for Mobile */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative flex size-11 items-center justify-center lg:hidden rounded-sm border border-white/10 bg-white/5 hover:border-[var(--color-signal)]/50 transition-colors"
            data-cursor="Menu"
          >
            <span
              className={`absolute h-0.5 w-6 bg-[var(--color-paper)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                mobileOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
              }`}
            />
            <span
              className={`absolute h-0.5 bg-[var(--color-paper)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                mobileOpen ? '-rotate-45 translate-y-0 w-6' : 'translate-y-1.5 w-4 translate-x-1'
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown Panel */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-3 top-[80px] z-90 border border-white/15 bg-[#080808]/98 backdrop-blur-2xl p-6 shadow-2xl flex flex-col gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`text-lg font-bold uppercase tracking-wider block py-2.5 border-b border-white/5 transition-colors ${
                    pathname === item.href ? 'text-[var(--color-signal)]' : 'text-[var(--color-paper)] hover:text-[var(--color-signal)]'
                  }`}
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <CutButton href="/contact" variant="primary" className="w-full justify-center">
              Start a Project
            </CutButton>
          </div>
        </div>
      )}
    </header>
  );
}
