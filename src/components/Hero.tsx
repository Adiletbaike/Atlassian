'use client';

import { useEffect, useRef, useState } from 'react';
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

    const onEnter = (event: MouseEvent) => updateCursor(event);
    const onLeave = () => setCursor(prev => ({ ...prev, active: false }));
    const onMove = (event: MouseEvent) => updateCursor(event);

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
      className={`relative min-h-[84vh] w-full overflow-hidden pt-20 ${canUseCustomCursor ? 'cursor-none' : ''}`}
    >
      <BackgroundGrid isLit={cursor.active} x={cursor.localX} y={cursor.localY} />

      {cursor.active && canUseCustomCursor && (
        <div
          className="pointer-events-none fixed z-[60]"
          style={{ left: cursor.x, top: cursor.y }}
        >
          <div className="relative w-[56px] h-[56px]">

            <svg
              className="absolute w-[16px] h-[16px] left-[2px] top-[-1px] rotate-[230deg]"
              viewBox="0 0 23 22"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.00017491 22L22.4977 10.9737L0.000109098 3.87359e-07L3.6666 10.9998L0.00017491 22Z"
                fill="#ffb900"
              />
            </svg>

            {/* "You" bubble */}
            <div className="absolute left-5 top-3 rounded-full bg-[#ffb900] px-3 py-1 text-[20px] font-semibold leading-none tracking-[-0.01em] text-[#151515]">
              You
            </div>
          </div>
        </div>
      )}

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(86vh-7rem)] w-full max-w-[1280px] items-start px-5 pt-[96px] sm:px-8 sm:pt-[108px] lg:px-10">
        <div className="relative max-w-[980px]">
          <FloatingTags />
          <h1 className="text-[96px] font-extrabold leading-[0.92] tracking-[0.01em] text-[#cecfd2] sm:text-[76px] md:text-[96px] lg:text-[110px] mt-20">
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
        </div>
      </div>
    </section>
  );
}