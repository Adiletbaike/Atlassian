'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import BackgroundGrid from './BackgroundGrid';
import FloatingTags from './FloatingTags';

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, localX: 0, localY: 0, active: false });
  const [canUseCustomCursor, setCanUseCustomCursor] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCanUseCustomCursor(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    }

    const section = sectionRef.current;
    if (!section) return;

    const updateCursor = (event: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      setCursor({
        x: event.clientX,
        y: event.clientY,
        localX: event.clientX - rect.left,
        localY: event.clientY - rect.top,
        active: true,
      });
    };
    const onEnter = (event: MouseEvent) => {
      updateCursor(event);
    };
    const onLeave = () => setCursor((prev) => ({ ...prev, active: false }));
    const onMove = (event: MouseEvent) => {
      updateCursor(event);
    };

    section.addEventListener('mouseenter', onEnter);
    section.addEventListener('mouseleave', onLeave);
    section.addEventListener('mousemove', onMove);

    return () => {
      section.removeEventListener('mouseenter', onEnter);
      section.removeEventListener('mouseleave', onLeave);
      section.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative min-h-[84vh] w-full overflow-hidden pt-16 ${canUseCustomCursor ? 'cursor-none' : ''}`}
    >
      <BackgroundGrid isLit={cursor.active} x={cursor.localX} y={cursor.localY} />
      <FloatingTags />

      {cursor.active && canUseCustomCursor && (
        <motion.div
          className="pointer-events-none fixed z-[60]"
          animate={{ x: cursor.x, y: cursor.y, opacity: 1 }}
          initial={{ opacity: 0, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 500, damping: 35, mass: 0.35 }}
        >
          <div className="relative -translate-x-[3px] -translate-y-[3px]">
            <div className="cursor-pointer-icon" />
            <div className="absolute left-4 top-3 rounded-full bg-[#ffb900] px-2 py-0.5 text-[16px] font-semibold leading-none tracking-[-0.01em] text-[#151515]">
              You
            </div>
          </div>
        </motion.div>
      )}

      <div className="pointer-events-none absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 md:block">
        <div className="space-y-3">
          <div className="h-2.5 w-2.5 rounded-full bg-[#1f7af8]" />
          <div className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <div className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <div className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <div className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <div className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <div className="h-2.5 w-2.5 rounded-full bg-white/30" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(84vh-4rem)] w-full max-w-[1280px] items-start px-5 pt-[96px] sm:px-8 sm:pt-[108px] lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
          className="max-w-[760px]"
        >
          <h1 className="text-[58px] font-extrabold leading-[0.92] tracking-[-0.05em] text-[#e8ebf1] sm:text-[72px] md:text-[88px] lg:text-[92px]">
            Better teamwork
            <br />
            by{' '}
            <span className="bg-gradient-to-r from-accent-blue via-accent-blue to-blue-400 bg-clip-text text-transparent">
              design
            </span>
          </h1>

          <p className="mt-4 max-w-[470px] text-[17px] font-medium leading-[1.35] tracking-[-0.008em] text-[#c8ced8] sm:text-[18px] md:text-[17px]">
            Build intuitive experiences using Atlassian&apos;s design system, and stay up to date with design news.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
