'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Phone from './Phone';

const steps = [
  {
    n: 'Step 1',
    title: 'Tell us what broke.',
    body: 'Type it the way you would say it. "Kitchen tap is leaking" is enough. Or pick a service.',
    src: '/screens/home.png',
    alt: 'RoundU home screen with a search field',
  },
  {
    n: 'Step 2',
    title: 'Pick what is wrong.',
    body: 'Tick everything that applies. You see the price before anyone is booked.',
    src: '/screens/problem.png',
    alt: 'Choosing the problem for a plumber booking',
  },
  {
    n: 'Step 3',
    title: 'Follow it to your door.',
    body: 'A verified professional nearby takes the job. Watch them come to you, then pay when it is done.',
    src: '/screens/bookings.png',
    alt: 'Booking status in the RoundU app',
  },
];

/**
 * Desktop: text scrolls on the left while one phone stays pinned on the right
 * and swaps its screen for each step. Mobile: each step with its own phone.
 */
export default function Steps() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="how" className="bg-white px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-[1080px]">
        <p className="text-[17px] font-semibold text-amber-600">How it works</p>
        <h2 className="mt-2 max-w-[720px] text-[40px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[56px]">
          Three taps from broken to fixed.
        </h2>

        <div className="mt-16 lg:grid lg:grid-cols-2 lg:gap-20">
          <div>
            {steps.map((s, i) => (
              <div
                key={s.n}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-i={i}
                className="flex flex-col justify-center py-10 lg:min-h-[80vh] lg:py-0"
              >
                <p className="text-[17px] font-semibold text-amber-600">{s.n}</p>
                <h3
                  className={`mt-2 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] transition-colors duration-500 sm:text-[40px] ${
                    active === i ? 'text-ink' : 'text-ink lg:text-[#C7C7CC]'
                  }`}
                >
                  {s.title}
                </h3>
                <p className="mt-4 max-w-[420px] text-[19px] leading-[1.5] text-muted">{s.body}</p>
                <div className="mx-auto mt-10 w-[68%] max-w-[300px] lg:hidden">
                  <Phone src={s.src} alt={s.alt} />
                </div>
              </div>
            ))}
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-[12vh] mx-auto w-[340px]">
              <div className="relative">
                <Phone src={steps[0].src} alt="" className="invisible" />
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active}
                    initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                    className="absolute inset-0"
                  >
                    <Phone src={steps[active].src} alt={steps[active].alt} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
