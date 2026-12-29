"use client";

import type { ReactNode } from "react";

interface BurgundyWaveSectionProps {
  children: ReactNode;
  className?: string;
}

export default function BurgundyWaveSection({
  children,
  className = "",
}: BurgundyWaveSectionProps) {
  return (
    <div className="relative bg-[#4A0808] text-white">
      {/* Top Organic Wave SVG */}
      <div className="w-full overflow-hidden leading-none bg-parchment">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 md:h-16 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,36 C240,78 480,0 720,36 C960,72 1200,10 1440,36 L1440,72 L0,72 Z"
            fill="#4A0808"
          />
        </svg>
      </div>

      <section className={`py-14 md:py-20 ${className}`}>{children}</section>

      {/* Bottom Organic Wave SVG back to Warm Parchment */}
      <div className="w-full overflow-hidden leading-none bg-[#4A0808]">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 md:h-16 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,28 C360,72 720,0 1080,44 C1260,64 1380,48 1440,32 L1440,72 L0,72 Z"
            fill="#F3EAD9"
          />
        </svg>
      </div>
    </div>
  );
}
