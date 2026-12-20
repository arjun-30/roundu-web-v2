'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Phone from './Phone';

const ease = [0.32, 0.72, 0, 1] as const;

/**
 * Centred headline, then three phones. As you scroll, the middle phone rises
 * and the two behind it slide out to the sides, like an Apple product hero.
 */
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const spread = useTransform(scrollYProgress, [0.15, 0.55], reduce ? [1, 1] : [0, 1]);
  const leftX = useTransform(spread, [0, 1], ['18%', '0%']);
  const rightX = useTransform(spread, [0, 1], ['-18%', '0%']);
  const sideScale = useTransform(spread, [0, 1], [0.86, 0.92]);
  const sideOpacity = useTransform(spread, [0, 0.4, 1], [0, 0.6, 1]);
  const centerY = useTransform(scrollYProgress, [0, 0.5], reduce ? ['0%', '0%'] : ['8%', '0%']);

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  return (
    <section className="overflow-hidden bg-white pb-28 pt-28 sm:pt-36">
      <div className="mx-auto max-w-[980px] px-6 text-center">
        <motion.p {...rise(0)} className="text-[17px] font-semibold text-amber-600 sm:text-[19px]">
          Coimbatore. Launching 2027.
        </motion.p>
        <motion.h1
          {...rise(0.08)}
          className="mt-3 text-[48px] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[80px] lg:text-[96px]"
        >
          Trusted hands
          <br />
          <span className="text-amber-500">at your door.</span>
        </motion.h1>
        <motion.p
          {...rise(0.18)}
          className="mx-auto mt-6 max-w-[620px] text-[19px] leading-[1.45] text-muted sm:text-[24px] sm:leading-[1.4]"
        >
          Verified local professionals, priced before you book and tracked to your door. Bookings open in 2027. Join the waitlist to hear first.
        </motion.p>
        <motion.div {...rise(0.28)} className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <Link
            href="/early-access"
            className="inline-flex h-12 items-center rounded-[12px] btn-green px-6 text-[17px] font-medium"
          >
            Join the waitlist
          </Link>
          <Link href="/professionals" className="group text-[17px] text-navy-500 hover:underline">
            I&rsquo;m a professional <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">›</span>
          </Link>
        </motion.div>
      </div>

      <motion.div
        ref={ref}
        initial={reduce ? false : { opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.3, delay: 0.35, ease }}
        className="relative mx-auto mt-16 grid max-w-[1040px] grid-cols-[1fr_1.12fr_1fr] items-end gap-[3%] px-6 sm:mt-20"
      >
        <motion.div style={{ x: leftX, scale: sideScale, opacity: sideOpacity }} className="origin-bottom-right">
          <Phone src="/screens/book.png" alt="Choosing a service in the RoundU app" />
        </motion.div>
        <motion.div style={{ y: centerY }} className="relative z-10">
          <Phone src="/screens/home.png" alt="RoundU app home screen with a live booking" priority />
        </motion.div>
        <motion.div style={{ x: rightX, scale: sideScale, opacity: sideOpacity }} className="origin-bottom-left">
          <Phone src="/screens/bookings.png" alt="Bookings list in the RoundU app" />
        </motion.div>
      </motion.div>
    </section>
  );
}
