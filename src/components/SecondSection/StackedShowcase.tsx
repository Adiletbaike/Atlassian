'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

type BadgeIcon = 'color' | 'typography' | 'iconography' | 'grid';

function BadgeSvg({ kind }: { kind: BadgeIcon }) {
  const common = { width: 16, height: 16, viewBox: '0 0 16 16' };

  if (kind === 'color') {
    // from user-provided SVG #1
    return (
      <svg {...common} fill="none" viewBox="0 0 16 16" role="presentation">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M5.655.095 13.78 8.22a.75.75 0 0 1 0 1.06l-5.616 5.616a2 2 0 0 1-2.828 0L.604 10.164a2 2 0 0 1 0-2.828L5.689 2.25 4.595 1.155zM6.75 3.31 2.06 8h9.38zm4.69 6.19H2.06l4.336 4.336a.5.5 0 0 0 .708 0z"
          clipRule="evenodd"
        />
        <path
          fill="currentColor"
          d="M14.5 12a.75.75 0 0 0-.654.383v.002l-.003.003-.007.013-.026.046a17 17 0 0 0-.36.695c-.098.202-.202.43-.283.641-.068.177-.167.458-.167.717a1.5 1.5 0 0 0 3 0c0-.259-.1-.54-.167-.717a8 8 0 0 0-.284-.641 16 16 0 0 0-.36-.695l-.025-.046-.007-.013-.002-.004-.001-.001A.75.75 0 0 0 14.5 12"
        />
      </svg>
    );
  }

  if (kind === 'typography') {
    // from user-provided SVG #2
    return (
      <svg {...common} fill="none" viewBox="0 0 16 16" role="presentation">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M4.813 2.5H0V1h11v1.5H6.313V15h-1.5zM12 6.5V4h1.5v2.5H16V8h-2.5v5a.5.5 0 0 0 .5.5h2V15h-2a2 2 0 0 1-2-2V8h-2V6.5z"
          clipRule="evenodd"
        />
      </svg>
    );
  }

  if (kind === 'iconography') {
    // from user-provided SVG #3 (complex glyph, condensed)
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 26 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Iconography"
      >
        <g id="Icon">
          <path
            id="Glyph"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 4.95C0 2.21619 2.21619 0 4.95 0C7.68381 0 9.9 2.21619 9.9 4.95V7.2H15.3V4.95C15.3 2.21619 17.5162 0 20.25 0C22.9838 0 25.2 2.21619 25.2 4.95C25.2 7.68381 22.9838 9.9 20.25 9.9H18V15.3H20.25C22.9838 15.3 25.2 17.5162 25.2 20.25C25.2 22.9838 22.9838 25.2 20.25 25.2C17.5162 25.2 15.3 22.9838 15.3 20.25V18H9.9V20.25C9.9 22.9838 7.68381 25.2 4.95 25.2C2.21619 25.2 0 22.9838 0 20.25C0 17.5162 2.21619 15.3 4.95 15.3H7.2V9.9H4.95C2.21619 9.9 0 7.68381 0 4.95ZM7.2 7.2V4.95C7.2 3.70736 6.19264 2.7 4.95 2.7C3.70736 2.7 2.7 3.70736 2.7 4.95C2.7 6.19264 3.70736 7.2 4.95 7.2H7.2ZM9.9 9.9V15.3H15.3V9.9H9.9ZM7.2 18H4.95C3.70736 18 2.7 19.0074 2.7 20.25C2.7 21.4926 3.70736 22.5 4.95 22.5C6.19264 22.5 7.2 21.4926 7.2 20.25V18ZM18 18V20.25C18 21.4926 19.0074 22.5 20.25 22.5C21.4926 22.5 22.5 21.4926 22.5 20.25C22.5 19.0074 21.4926 18 20.25 18H18ZM18 7.2H20.25C21.4926 7.2 22.5 6.19264 22.5 4.95C22.5 3.70736 21.4926 2.7 20.25 2.7C19.0074 2.7 18 3.70736 18 4.95V7.2Z"
            fill="currentColor"
          />
        </g>
      </svg>
    );
  }

  // kind === 'grid'
  return (
    <svg {...common} fill="none" viewBox="0 0 16 16" role="presentation">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M3 2.5a.5.5 0 0 0-.5.5v10a.5.5 0 0 0 .5.5h4.25v-11zm5.75 0v4.75h4.75V3a.5.5 0 0 0-.5-.5zm4.75 6.25H8.75v4.75H13a.5.5 0 0 0 .5-.5zM1 3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

type ShowcaseImage = {
  src: string;
  badgeLabel: string;
  badgeColor: string;
  badgeIcon: BadgeIcon;
};

export default function StackedShowcase({
  images,
  scrollProgress,
  reduceMotion,
}: {
  images: ShowcaseImage[];
  scrollProgress: number;
  reduceMotion: boolean;
}) {
  const phase = useMemo(
    () => Math.max(0, Math.min(images.length - 1, scrollProgress * (images.length - 1))),
    [images.length, scrollProgress],
  );

  return (
    <div className="relative h-[520px] w-full">
      {/* Angle container */}
      <div className="absolute left-1/2 top-[40px] h-[520px] w-[820px] -translate-x-1/2">
        <div className="relative h-full w-full [transform:perspective(900px)_rotateY(-18deg)_rotateX(10deg)]">
          {images.map((img, i) => {
            const distance = i - phase;
            const raised = Math.abs(distance) < 0.45;
            const translateY = distance * 28;
            const translateX = distance * -18;
            const scale = 1 - Math.min(0.24, Math.abs(distance) * 0.07);
            const opacity = 1 - Math.min(0.75, Math.abs(distance) * 0.28);

            return (
              <motion.div
                key={i}
                className="absolute inset-0"
                style={{ zIndex: raised ? 20 : Math.max(1, 12 - i) }}
                initial={false}
                animate={{
                  translateY: reduceMotion ? 0 : translateY,
                  translateX: reduceMotion ? 0 : translateX,
                  scale: reduceMotion ? 1 : scale,
                  opacity: reduceMotion ? 1 : opacity,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              >
                <div
                  className="absolute inset-0 rounded-[18px] border border-white/10 bg-black/10 overflow-hidden"
                  style={{
                    transform:
                      i % 2 === 0
                        ? 'translateY(0px) rotate(-1deg)'
                        : 'translateY(0px) rotate(1deg)',
                  }}
                >
                  {/* Image */}
                  <img
                    src={img.src}
                    alt={img.badgeLabel}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                  {/* Soft overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-black/0 to-black/30" />
                </div>

                {/* Badge */}
                <div
                  className="absolute left-[30px] top-[26px] flex items-center gap-2 rounded-full px-3 py-2"
                  style={{ background: 'rgba(0,0,0,0.35)', border: `1px solid rgba(255,255,255,0.12)` }}
                >
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-full"
                    style={{ background: img.badgeColor, color: '#101010' }}
                  >
                    <BadgeSvg kind={img.badgeIcon} />
                  </div>
                  <div className="text-[13px] font-semibold text-[#f1f3f6]">{img.badgeLabel}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

