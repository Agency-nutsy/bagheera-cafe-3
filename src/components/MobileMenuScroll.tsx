"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";

export interface MobileDishItem {
  num: string;
  name: string;
  tag: string;
  desc: string;
  img: StaticImageData;
}

interface MobileMenuScrollProps {
  items: MobileDishItem[];
}

/**
 * Mobile/Tablet-only (lg:hidden) Editorial Snap-Scroll Card Deck.
 * Shows full gorgeous food cards with the next card peeking in from the right
 * edge to invite a thumb swipe — zero GSAP pinning, native 60fps touch physics.
 */
export default function MobileMenuScroll({ items }: MobileMenuScrollProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 14
      : 300;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIdx(Math.max(0, Math.min(items.length - 1, idx)));
  };

  const scrollToCard = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 16, behavior: "smooth" });
    }
    setActiveIdx(idx);
  };

  return (
    <div className="lg:hidden -mx-4 sm:-mx-6">
      {/* Horizontal Snap-Scroll Deck */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 pb-4 no-scrollbar"
      >
        {items.map((item, idx) => (
          <article
            key={item.name}
            onClick={() => scrollToCard(idx)}
            className="relative w-[80vw] max-w-[330px] aspect-[4/5] shrink-0 snap-center rounded-[1.75rem] overflow-hidden border-2 border-[#252525] bg-[#1A1210] shadow-[6px_6px_0px_#4A0808]"
          >
            <Image
              src={item.img}
              alt={item.name}
              fill
              loading="lazy"
              className="object-cover"
              sizes="82vw"
            />

            {/* Top Number + Tag */}
            <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between z-10">
              <span className="font-serif italic text-lg font-bold text-[#F3EAD9] bg-[#1A1210]/70 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-[#F3EAD9]/25">
                {item.num}
              </span>
              <span className="-rotate-2 bg-[#F3EAD9] text-[#4A0808] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow">
                {item.tag}
              </span>
            </div>

            {/* Bottom Caption Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-5 pt-20 bg-gradient-to-t from-[#160D0B]/95 via-[#160D0B]/55 to-transparent z-10">
              <h3 className="font-display text-2xl font-bold text-white leading-tight tracking-[-0.02em]">
                {item.name}
              </h3>
              <p className="text-xs text-[#F3EAD9]/85 mt-1.5 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination Dots + Swipe Hint + Full Menu Link */}
      <div className="px-4 sm:px-6 mt-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {items.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              aria-label={`View ${item.name}`}
              onClick={() => scrollToCard(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIdx === idx ? "w-6 bg-[#9A0500]" : "w-2 bg-[#4A0808]/25"
              }`}
            />
          ))}
          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#4A0808]/55 ml-2">
            Swipe
          </span>
        </div>
        <Link
          href="/menu"
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#9A0500]"
        >
          60+ Dishes <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
