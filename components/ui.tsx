'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const ease = [0.32, 0.72, 0, 1] as const;

/** Wraps a control so it leans gently toward the cursor. */
export function Magnetic({ children, strength = 0.3 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  return (
    <motion.span
      ref={ref}
      style={{ x, y }}
      className="inline-flex"
      onPointerMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

export function PrimaryLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
  variant?: 'shine';
}) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center rounded-[12px] px-6 text-[17px] font-medium transition-colors duration-300 ${
        light ? 'bg-white text-navy-700 hover:bg-white/90' : 'btn-green'
      }`}
    >
      {children}
    </Link>
  );
}

/** Top of every inner page: small amber label, big title, one line of context. */
export function PageHeader({ label, title, lead }: { label: string; title: React.ReactNode; lead?: string }) {
  return (
    <header className="mx-auto max-w-[1080px] px-6 pb-16 pt-32 lg:pb-24 lg:pt-40">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
        className="text-[17px] font-semibold text-amber-600 sm:text-[19px]"
      >
        {label}
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.06, ease }}
        className="mt-2 max-w-4xl text-[44px] font-semibold leading-[1.05] tracking-[-0.035em] text-ink sm:text-[64px] lg:text-[80px]"
      >
        {title}
      </motion.h1>
      {lead && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.16, ease }}
          className="mt-6 max-w-xl text-[19px] leading-[1.45] text-muted sm:text-[24px]"
        >
          {lead}
        </motion.p>
      )}
    </header>
  );
}

/** Closing call to action used at the bottom of pages. Centred, flat, no glow. */
export function CtaBand({
  title = 'Launching soon in Coimbatore.',
  action = 'Join the waitlist',
  href = '/early-access',
}: {
  title?: string;
  action?: string;
  href?: string;
}) {
  return (
    <section className="bg-white px-6 py-32 text-center sm:py-44">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1, ease }}
        className="mx-auto max-w-[820px]"
      >
        <h2 className="text-[40px] font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[64px]">{title}</h2>
        <div className="mt-10">
          <PrimaryLink href={href}>{action}</PrimaryLink>
        </div>
      </motion.div>
    </section>
  );
}
