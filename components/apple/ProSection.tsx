'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Phone from './Phone';

/** Dark navy band for professionals; the phone drifts up as you scroll past. */
export default function ProSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['14%', '-10%']);

  return (
    <section ref={ref} className="overflow-hidden bg-navy-700 px-6 pt-28 text-white sm:pt-36 lg:pb-0">
      <div className="mx-auto grid max-w-[1080px] items-end gap-16 lg:grid-cols-2">
        <div className="pb-4 lg:pb-36">
          <p className="text-[17px] font-semibold text-amber-500">For professionals</p>
          <h2 className="mt-2 text-[40px] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[64px]">
            Keep <span className="text-amber-500">82%</span>
            <br />
            of every job.
          </h2>
          <p className="mt-6 max-w-[420px] text-[19px] leading-[1.5] text-white/70">
            Jobs from your own area, paid out daily. No lead fees, no bidding against strangers.
          </p>
          <Link href="/professionals" className="group mt-8 inline-block text-[19px] text-amber-500 hover:underline">
            Join as a professional <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">›</span>
          </Link>
        </div>
        <motion.div style={{ y }} className="mx-auto w-[72%] max-w-[340px] lg:-mb-24">
          <Phone src="/screens/pro.png" alt="RoundU professional dashboard with the availability switch" />
        </motion.div>
      </div>
    </section>
  );
}
