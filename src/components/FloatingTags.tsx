"use client";

import { motion } from "framer-motion";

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
  textColor = "#101010",
  borderColor = "rgba(255,255,255,0.22)",
  tailClassName,
  tailColor,
  entryOffset,
  delay,
  position,
}: FloatingTagProps) {
  const { top, left, right } = position;
  const isRovo = name === "Rovo";

  return (
    <motion.div
      initial={{ opacity: 0, x: entryOffset.x, y: entryOffset.y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeIn" }}
      className="absolute"
      style={{
        top,
        left: left || "auto",
        right: right || "auto",
      }}
    >
      <div className="relative">
        {/* SVG Tail */}
        {tailClassName && (
          <svg
            className={`absolute w-[16px] h-[16px] ${tailClassName}`}
            viewBox="0 0 23 22"
            xmlns="http://www.w3.org/2000/svg"
          >
            {name === "Rovo" && (
              <defs>
                <linearGradient id="rovoStroke" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#4da6ff" />
                  <stop offset="50%" stopColor="#9b6bff" />
                  <stop offset="100%" stopColor="#ffd84d" />
                </linearGradient>
              </defs>
            )}
            <path
              d="M0.00017491 22L22.4977 10.9737L0.000109098 3.87359e-07L3.6666 10.9998L0.00017491 22Z"
              fill={tailColor ?? color} 
              stroke={name === "Rovo" ? "url(#rovoStroke)" : "none"} 
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        )}

        {/* Glow */}
        <div
          className="absolute inset-0 rounded-full blur-sm"
          style={{ background: `${color}55` }}
        />

        {/* Bubble */}
        {isRovo ? (
          <div className="p-[1.5px] rounded-full bg-gradient-to-r from-[#4da6ff] via-[#9b6bff] to-[#ffd84d]">
            <div className="rounded-full px-3 py-1 text-[20px] font-semibold leading-none bg-[#0c1424] text-white">
              {name}
            </div>
          </div>
        ) : (
          <div
            className="relative rounded-full border px-3 py-1 text-[20px] font-semibold leading-none shadow-[0_0_14px_rgba(0,0,0,0.25)]"
            style={{
              backgroundColor: color,
              color: textColor,
              borderColor,
            }}
          >
            {name}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function FloatingTags() {
  const tags = [
    {
      name: "Tony",
      color: "#c06bff",
      delay: 0.1,
      position: { top: "9.5%", left: "1%" },
      tailClassName: "left-[100%] top-[100%] rotate-[30deg]",
      entryOffset: { x: -34, y: -26 },
    },
    {
      name: "Rovo",
      color: "#0c1424",
      textColor: "#ffffff",
      delay: 0.1,
      position: { top: "9.5%", right: "-10%" },
      tailClassName: "left-[-20px] top-[100%] rotate-[140deg]",
      tailColor: "#0c1424",
      entryOffset: { x: 36, y: -26 },
    },
    {
      name: "Kyah",
      color: "#1877ff",
      textColor: "#ffffff",
      delay: 0.1,
      position: { top: "90%", left: "60%" },
      tailClassName: "left-[-20%] top-[-18px] rotate-[-130deg]",
      entryOffset: { x: 30, y: 26 },
    },
  ];

  return (
    <div className="pointer-events-none absolute inset-0">
      {tags.map((tag) => (
        <FloatingTag key={tag.name} {...tag} />
      ))}
    </div>
  );
}
