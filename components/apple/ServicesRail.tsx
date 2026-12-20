'use client';

import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Car, ChevronLeft, ChevronRight, Droplets, Sparkles, SprayCan, User, WashingMachine, Wind, Zap } from 'lucide-react';

const services = [
  { icon: Droplets, name: 'Plumber', line: 'Leaks, taps, drains and fittings.' },
  { icon: Zap, name: 'Electrician', line: 'Wiring, switches, fans and lights.' },
  { icon: Wind, name: 'AC repair', line: 'Service, gas top-up and cleaning.' },
  { icon: SprayCan, name: 'Cleaning', line: 'Deep and regular home cleaning.' },
  { icon: WashingMachine, name: 'Washing machine', line: 'Repairs and drum cleaning.' },
  { icon: Car, name: 'Car wash', line: 'At your doorstep, inside and out.' },
  { icon: User, name: 'Acting drivers', line: 'A verified driver for your car.' },
  { icon: Sparkles, name: 'Expert services', line: 'For jobs that need a specialist.' },
];

/** Horizontal rail of service cards with paddle buttons, like apple.com "Explore the lineup". */
export default function ServicesRail() {
  const rail = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const page = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });

  return (
    <section className="overflow-hidden bg-paper py-28 sm:py-36">
      <div className="mx-auto max-w-[1080px] px-6">
        <h2 className="text-[40px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[56px]">
          Help for every corner of home.
        </h2>
      </div>

      <div
        ref={rail}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 [scroll-padding-inline:1.5rem] lg:px-[max(1.5rem,calc((100vw-1080px)/2))] lg:[scroll-padding-inline:max(1.5rem,calc((100vw-1080px)/2))]"
      >
        {services.map((s, i) => (
          <motion.article
            key={s.name}
            initial={reduce ? false : { opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: Math.min(i, 4) * 0.06, ease: [0.32, 0.72, 0, 1] }}
            className="flex h-[300px] w-[260px] shrink-0 snap-start flex-col rounded-[28px] bg-white p-8 sm:w-[300px]"
          >
            <s.icon className="h-10 w-10 text-amber-500" strokeWidth={1.4} />
            <h3 className="mt-auto text-[24px] font-semibold tracking-[-0.02em] text-ink">{s.name}</h3>
            <p className="mt-2 min-h-[2.9em] text-[17px] leading-[1.45] text-muted">{s.line}</p>
          </motion.article>
        ))}
      </div>

      <div className="mx-auto mt-6 flex max-w-[1080px] justify-end gap-3 px-6">
        {[
          { d: -1, Icon: ChevronLeft, label: 'Previous services' },
          { d: 1, Icon: ChevronRight, label: 'More services' },
        ].map(({ d, Icon, label }) => (
          <button
            key={label}
            onClick={() => page(d)}
            aria-label={label}
            className="grid h-11 w-11 place-items-center rounded-full bg-[#E8E8ED] text-ink transition-colors hover:bg-[#DCDCE1]"
          >
            <Icon className="h-5 w-5" strokeWidth={2} />
          </button>
        ))}
      </div>
    </section>
  );
}
