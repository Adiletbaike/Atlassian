'use client';

import { useState } from 'react';

export default function Navbar() {
  const [dark, setDark] = useState(true);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-none bg-[#1f1f21]/90 backdrop-blur-sm">
      <nav>
        <div className="mx-auto flex h-16 w-full items-center justify-between px-5 sm:px-8 lg:px-10">
          <a href="#" className="inline-flex items-center gap-2 text-[35px] font-semibold tracking-[-0.03em] text-[#f3f4f6]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rotate-45 border border-white/85" />
              <span className="h-2.5 w-2.5 rounded-full border border-white/85" />
              <span className="h-2.5 w-2.5 border border-white/85" />
              <span className="h-2.5 w-2.5 rounded-sm border border-white/85" />
              <span className="h-2.5 w-2.5 rotate-45 border border-white/85" />
            </span>
            <span className="text-[24px] leading-none">Atlassian Design</span>
          </a>

          <div className="flex items-center gap-4 text-[14px] font-medium text-[#e5e7eb] sm:gap-8">
            <a href="#" className="hidden transition-colors hover:text-white sm:inline">
              Design system
            </a>
            <a href="#" className="hidden transition-colors hover:text-white sm:inline">
              News
            </a>
            <a href="#" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <span className="text-base leading-none">⌕</span>
              Search
            </a>
            <button
              type="button"
              onClick={() => setDark((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/30 bg-black/20 px-2 py-1 text-[12px] text-white"
              aria-label="Toggle theme"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full border border-white/70 ${dark ? 'bg-white' : 'bg-transparent'}`}
              />
              Theme
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
