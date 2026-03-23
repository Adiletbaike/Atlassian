'use client';

import { motion } from 'framer-motion';

interface FloatingTagProps {
  name: string;
  color: string;
  textColor?: string;
  borderColor?: string;
  tailClassName?: string;
  tailColor?: string;
  entryOffset: {
    x: number;
    y: number;
  };
  delay: number;
  position: {
    top: string;
    left?: string;
    right?: string;
  };
}

function FloatingTag({
  name,
  color,
  textColor = '#101010',
  borderColor = 'rgba(255,255,255,0.22)',
  tailClassName,
  tailColor,
  entryOffset,
  delay,
  position,
}: FloatingTagProps) {
  const { top, left, right } = position;

  return (
    <motion.div
      initial={{ opacity: 0, x: entryOffset.x, y: entryOffset.y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.55, delay, ease: 'easeIn' }}
      className="absolute"
      style={{
        top,
        left: left || 'auto',
        right: right || 'auto',
      }}
    >
      <div className="relative">
        {tailClassName && (
          <div
            className={`absolute h-0 w-0 border-l-[8px] border-r-[4px] border-t-[12px] border-l-transparent border-r-transparent ${tailClassName}`}
            style={{ borderTopColor: tailColor ?? color }}
          />
        )}
        <div className="absolute inset-0 rounded-full blur-sm" style={{ background: `${color}55` }} />
        <div
          className="relative rounded-full border px-3 py-1 text-[13px] font-semibold leading-none shadow-[0_0_14px_rgba(0,0,0,0.25)]"
          style={{
            backgroundColor: color,
            color: textColor,
            borderColor,
          }}
        >
          {name}
        </div>
      </div>
    </motion.div>
  );
}

export default function FloatingTags() {
  const tags = [
    {
      name: 'Tony',
      color: '#c06bff',
      delay: 0.35,
      position: { top: '18.5%', left: '11.5%' },
      tailClassName: 'left-[80%] top-[92%] rotate-[-38deg]',
      entryOffset: { x: -34, y: -26 },
    },
    {
      name: 'Rovo',
      color: '#0c1424',
      textColor: '#ffffff',
      borderColor: 'rgba(246, 205, 90, 0.7)',
      delay: 0.48,
      position: { top: '19.5%', right: '27%' },
      tailClassName: 'left-[14%] top-[92%] rotate-[22deg]',
      tailColor: '#0c1424',
      entryOffset: { x: 36, y: -26 },
    },
    {
      name: 'Kyah',
      color: '#1877ff',
      textColor: '#ffffff',
      delay: 0.62,
      position: { top: '66%', left: '44%' },
      tailClassName: 'left-[6%] top-[-22%] rotate-[150deg]',
      entryOffset: { x: 30, y: 26 },
    },
  ];

  return (
    <div className="pointer-events-none absolute inset-0">
      {tags.map((tag) => (
        <FloatingTag key={tag.name} {...tag} position={tag.position} />
      ))}
    </div>
  );
}
