'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function CutButton({
  href,
  children,
  variant = 'primary', // 'primary' | 'outline'
  dataCursor = 'Go',
  className = '',
  onClick,
  type = 'button',
}) {
  const isOutline = variant === 'outline';

  const content = (
    <>
      {/* Background outline border for outline variant */}
      {isOutline && (
        <span
          className="absolute inset-px bg-[var(--color-ink)]"
          style={{
            clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
          }}
        />
      )}

      {/* Sliding Neon Cyan Fill on Hover */}
      <span
        className="absolute inset-0 translate-y-[101%] bg-[var(--color-signal)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
        style={{
          clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
        }}
      />

      {/* Rolling Button Text */}
      <span className="relative block h-[1.2em] overflow-hidden leading-[1.2em] group-hover:text-[var(--color-ink)] transition-colors duration-300">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
          aria-hidden="true"
        >
          {children}
        </span>
      </span>

      {/* Up-Right Arrow with 45° tilt hover */}
      <ArrowUpRight
        className="relative size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:text-[var(--color-ink)]"
      />
    </>
  );

  const classes = `group relative inline-flex h-12 shrink-0 whitespace-nowrap items-center gap-4 pr-5 pl-6 text-[0.8125rem] font-bold tracking-[0.08em] uppercase transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 select-none ${
    isOutline
      ? 'bg-white/20 text-[var(--color-paper)] border border-white/10'
      : 'bg-[var(--color-paper)] text-[var(--color-ink)] shadow-[0_12px_32px_rgba(0,0,0,0.4)]'
  } ${className}`;

  const style = {
    clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
  };

  if (href) {
    return (
      <Link href={href} data-cursor={dataCursor} className={classes} style={style}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} data-cursor={dataCursor} className={classes} style={style}>
      {content}
    </button>
  );
}
