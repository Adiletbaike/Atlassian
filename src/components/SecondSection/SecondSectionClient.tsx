'use client';

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';

import StackedShowcase from './StackedShowcase.tsx';

type ShowcaseImage = {
  src: string; // data URL
  badgeLabel: string;
  badgeColor: string;
  badgeIcon: 'color' | 'typography' | 'iconography' | 'grid';
};

export default function SecondSectionClient({
  images,
}: {
  images: ShowcaseImage[];
}) {
  const reduceMotion = !!useReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setScrollProgress(v);
  });

  const badgeIcons = useMemo(
    () => ({
      color: 'color' as const,
      typography: 'typography' as const,
      iconography: 'iconography' as const,
      grid: 'grid' as const,
    }),
    [],
  );

  return (
    <section ref={sectionRef} className="relative bg-[#18191A] min-h-[240vh]">

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-10 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-6">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="text-[68px] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#cecfd2] sm:text-[56px] lg:text-[68px]"
          >
            A unified design
            <br />
            language
          </motion.h2>

          <p className="mt-5 max-w-[520px] text-[16px] leading-[1.65] text-[#c9ced8] sm:text-[16px]">
            Across all collections, every app feels cohesive and familiar,
            empowering teams through one design language.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.08 }}
            className="mt-6"
          >
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2 text-[20px] font-semibold text-[#e9ecf2] hover:bg-green-500 hover:text-black transition-colors"
            >
              About the design system
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.1]">
                →
              </span>
            </button>
          </motion.div>
        </div>

        <div className="lg:col-span-7 lg:sticky lg:top-[92px] lg:h-[520px]">
          <StackedShowcase
            reduceMotion={reduceMotion}
            scrollProgress={scrollProgress}
            images={images.map((img) => ({
              ...img,
              badgeIcon: badgeIcons[img.badgeIcon],
            }))}
          />
        </div>
      </div>
    </section>
  );
}

