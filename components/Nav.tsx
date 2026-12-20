'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';

const links = [
  { label: 'Home', href: '/' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'For professionals', href: '/professionals' },
  { label: 'About', href: '/about' },
];

/** RoundU logo: the round mark plus the "roundu" lettering. Use tone="light" on dark backgrounds. */
export function Wordmark({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {tone === 'light' ? (
        <span className="grid aspect-square h-[1.15em] place-items-center rounded-full bg-paper p-[0.08em]">
          <img src="/brand/roundu-mark-192.png" alt="" className="h-full w-full" />
        </span>
      ) : (
        <img src="/brand/roundu-mark-192.png" alt="" className="h-[1.15em] w-auto" />
      )}
      <img
        src={tone === 'light' ? '/brand/roundu-wordmark-light.png' : '/brand/roundu-wordmark.png'}
        alt="RoundU"
        className="h-[0.78em] w-auto"
      />
    </span>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  // Apple-style global nav: thin, translucent, hairline once you scroll.
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        open
          ? 'bg-white'
          : scrolled
            ? 'bg-white/75 shadow-[inset_0_-1px_0_rgba(0,0,0,0.08)] backdrop-blur-xl backdrop-saturate-[1.8]'
            : 'bg-white/0'
      }`}
    >
      <nav className="mx-auto flex h-[52px] max-w-[1080px] items-center justify-between px-6">
        <Link href="/" aria-label="RoundU home" className="shrink-0">
          <Wordmark className="text-[1.3rem]" />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`text-[14px] transition-colors duration-300 ${active ? 'text-ink' : 'text-ink/60 hover:text-ink'}`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/early-access"
            className="inline-flex h-8 items-center rounded-[8px] btn-green px-3.5 text-[13px] font-medium"
          >
            Join waitlist
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center md:hidden"
          >
            <span className="relative block h-[9px] w-[17px]">
              <motion.span
                animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                className="absolute left-0 top-0 h-[1.5px] w-full rounded bg-ink"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                className="absolute bottom-0 left-0 h-[1.5px] w-full rounded bg-ink"
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile: full-height white sheet, big links that settle in one by one */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'calc(100svh - 52px)' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            className="overflow-hidden bg-white md:hidden"
          >
            <ul className="px-10 pt-6">
              {[...links, { label: 'Contact', href: '/contact' }].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.06 + 0.035 * i, duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                >
                  <Link href={l.href} className="block py-2.5 text-[28px] font-semibold tracking-[-0.02em] text-ink">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
