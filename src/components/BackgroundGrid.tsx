interface BackgroundGridProps {
  isLit: boolean;
  x: number;
  y: number;
}

export default function BackgroundGrid({ isLit, x, y }: BackgroundGridProps) {
  // Highlight only the dots around the mouse (local light spot).
  const dotSizePx = 2;
  const cellPx = 30;
  const maskRadiusPx = 250;

  const dotBaseColor = 'rgba(255,255,255,0.08)';
  const dotHighlightColor = 'rgba(255,255,255,0.20)';

  const dotBg = `radial-gradient(circle, ${dotBaseColor} ${dotSizePx}px, transparent ${dotSizePx}px)`;
  const dotBgHighlight = `radial-gradient(circle, ${dotHighlightColor} ${dotSizePx}px, transparent ${dotSizePx}px)`;

  const mask = `radial-gradient(${maskRadiusPx}px ${maskRadiusPx}px at ${x}px ${y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 28%, rgba(0,0,0,0) 72%)`;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#1f1f21]">
      {/* Static base dots */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: dotBg,
          backgroundSize: `${cellPx}px ${cellPx}px`,
          backgroundPosition: '0 0',
          opacity: 1,
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] via-transparent to-black/10" />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage: dotBgHighlight,
          backgroundSize: `${cellPx}px ${cellPx}px`,
          backgroundPosition: '0 0',
          WebkitMaskImage: mask,
          maskImage: mask,
          opacity: isLit ? 1 : 0,
          transition: 'opacity 140ms ease-out',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
