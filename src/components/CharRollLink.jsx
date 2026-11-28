'use client';

import Link from 'next/link';

export default function CharRollLink({ href, text, isActive = false, dataCursor = '', className = '' }) {
  const chars = text.split('');

  return (
    <Link
      href={href}
      {...(dataCursor ? { 'data-cursor': dataCursor } : {})}
      className={`group relative flex items-center gap-2 py-2 text-[0.8125rem] font-medium tracking-[0.06em] uppercase text-[var(--color-silver)] transition-colors hover:text-[var(--color-paper)] ${isActive ? 'text-[var(--color-paper)]' : ''} ${className}`}
    >
      {/* Cyan Dot Indicator */}
      <span
        className={`size-1 rounded-full bg-[var(--color-signal)] transition-transform duration-500 ease-out ${
          isActive ? 'scale-100' : 'scale-0 group-hover:scale-100'
        }`}
      />

      {/* Two-layer rolling character animation */}
      <span className="relative block overflow-hidden leading-tight">
        <span className="sr-only">{text}</span>
        
        {/* Upper letters that roll up */}
        <span aria-hidden="true" className="flex">
          {chars.map((char, i) => (
            <span
              key={i}
              className="inline-block transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) group-hover:-translate-y-full"
              style={{ transitionDelay: `${i * 18}ms` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </span>

        {/* Lower letters that roll in from bottom */}
        <span aria-hidden="true" className="flex absolute inset-0">
          {chars.map((char, i) => (
            <span
              key={i}
              className="inline-block transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) translate-y-full group-hover:translate-y-0 text-[var(--color-paper)]"
              style={{ transitionDelay: `${i * 18}ms` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </span>
      </span>

      {/* Animated Underline */}
      <span className="absolute inset-x-0 bottom-0 h-px origin-left bg-[var(--color-signal)] transition-transform duration-500 ease-out scale-x-0 group-hover:scale-x-100" />
    </Link>
  );
}
