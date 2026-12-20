'use client';

import { useRef } from 'react';
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const TEXT =
  'A leaking tap. A tripped fuse. A car that needs a wash. Tell RoundU what broke, and a verified professional nearby is on the way.';

/** Big paragraph that lights up word by word as you scroll through it. */
export default function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = TEXT.split(' ');

  return (
    <section className="bg-white px-6 py-32 sm:py-48">
      <div ref={ref} className="mx-auto max-w-[980px]">
        <p className="text-[32px] font-semibold leading-[1.18] tracking-[-0.025em] sm:text-[48px] sm:leading-[1.12] lg:text-[56px]">
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={!!reduce}>
              {w}
            </Word>
          ))}
        </p>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
}) {
  const opacity = useTransform(progress, range, still ? [1, 1] : [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="text-ink">
      {children}{' '}
    </motion.span>
  );
}
