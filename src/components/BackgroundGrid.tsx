interface BackgroundGridProps {
  isLit: boolean;
  x: number;
  y: number;
}

export default function BackgroundGrid({ isLit, x, y }: BackgroundGridProps) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#1f1f21]">
      <div className="dot-grid absolute inset-0 opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0] via-transparent to-black/10" />
      <div
        className={`absolute inset-0 transition-opacity duration-200 ${isLit ? 'opacity-100' : 'opacity-0'}`}
        style={{
          background: `radial-gradient(130px 130px at ${x}px ${y}px, rgba(255,255,255,0.11), rgba(255,255,255,0.02) 38%, transparent 72%)`,
        }}
      />
    </div>
  );
}
