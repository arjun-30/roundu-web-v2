'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BadgeCheck, IndianRupee, MapPin, Timer } from 'lucide-react';

const tiles = [
  {
    icon: Timer,
    kicker: 'Fast',
    title: 'Fast.',
    body: 'A nearby professional is matched the moment you tap Book, and you can watch them on the way.',
    big: true,
  },
  {
    icon: BadgeCheck,
    kicker: 'Verified',
    title: 'People you can let in.',
    body: 'Every professional is ID-verified before their first job.',
  },
  {
    icon: IndianRupee,
    kicker: 'Upfront',
    title: 'The price, before you book.',
    body: 'No surprises at the door. You pay after the job is done.',
  },
  {
    icon: MapPin,
    kicker: 'Live',
    title: 'Tracked to your door.',
    body: 'Follow your professional on the map, all the way to you.',
    big: true,
  },
];

/** Four quiet tiles on light grey, Apple "Why" style. */
export default function Features() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-paper px-4 py-28 sm:px-6 sm:py-36">
      <div className="mx-auto max-w-[1080px]">
        <h2 className="px-2 text-[40px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[56px]">
          Why RoundU.
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-5 sm:gap-5">
          {tiles.map((t, i) => (
            <motion.article
              key={t.title}
              initial={reduce ? false : { opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, delay: (i % 2) * 0.08, ease: [0.32, 0.72, 0, 1] }}
              className={`flex min-h-[340px] flex-col rounded-[28px] bg-white p-8 sm:p-10 ${
                t.big ? 'sm:col-span-3' : 'sm:col-span-2'
              }`}
            >
              <t.icon className="h-8 w-8 text-amber-500" strokeWidth={1.6} />
              <p className="mt-auto pt-16 text-[17px] font-semibold text-amber-600">{t.kicker}</p>
              <h3 className="mt-1 text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-ink sm:text-[34px]">
                {t.title}
              </h3>
              <p className="mt-3 max-w-[30rem] text-[17px] leading-[1.5] text-muted">{t.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
