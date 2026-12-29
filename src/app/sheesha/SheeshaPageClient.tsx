"use client";

import { useState, useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import BurgundyWaveSection from "@/components/BurgundyWaveSection";
import ReelCard from "@/components/ReelCard";
import { BUSINESS_CONFIG } from "@/config/business";

type SheeshaItem = {
  name: string;
  desc?: string;
  price?: number;
};
type SheeshaSection = { title?: string; items: SheeshaItem[] };
type SheeshaCategory = {
  id: string;
  category: string;
  emoji: string;
  columns?: string[];
  sections: SheeshaSection[];
};

const sheeshaData: SheeshaCategory[] = [
  // ── FLAVOURS ──
  {
    id: "fruity-flavours",
    category: "Fruity Flavours",
    emoji: "🍓",
    sections: [
      {
        items: [
          { name: "DOUBLE APPLE", desc: "Classic blend of sweet red and green apple." },
          { name: "STRAWBERRY", desc: "Sweet, juicy and delicious strawberry." },
          { name: "MANGO", desc: "Tropical mango perfection." },
          { name: "BLUEBERRY", desc: "Rich and tangy blueberry aroma." },
          { name: "WATERMELON", desc: "Juicy and refreshing watermelon." },
          { name: "PINEAPPLE", desc: "Sweet and tangy pineapple." },
          { name: "GRAPE", desc: "Sweet and bold grape flavour." },
          { name: "ORANGE", desc: "Citrusy and refreshing orange flavour." },
          { name: "KIWI", desc: "Sweet and tangy kiwi blast." },
          { name: "LITCHI", desc: "Sweet and refreshing litchi flavour." },
          { name: "GUAVA", desc: "Tropical guava goodness." },
        ],
      },
    ],
  },
  {
    id: "mint-flavours",
    category: "Mint Flavours",
    emoji: "🌿",
    sections: [
      {
        items: [
          { name: "MINT", desc: "Pure, fresh and cooling mint." },
          { name: "LEMON MINT", desc: "Zesty lemon with cool mint." },
          { name: "SPEARMINT", desc: "Strong and crisp spearmint." },
          { name: "ICE MINT", desc: "Extra cool mint sensation." },
          { name: "CUCUMBER MINT", desc: "Cool cucumber with mint freshness." },
          { name: "WATERMELON MINT", desc: "Refreshing watermelon with cool mint." },
          { name: "CITRUS MINT", desc: "Lemon, orange & lime with mint." },
          { name: "TULSI", desc: "Herbal blend of tulsi and mint." },
        ],
      },
    ],
  },
  {
    id: "special-unique",
    category: "Special & Unique",
    emoji: "🌹",
    sections: [
      {
        items: [
          { name: "ROSE", desc: "Romantic rose aroma for a relaxing session." },
          { name: "GUTKHA", desc: "Authentic gutkha flavour." },
          { name: "BUBBLEGUM", desc: "Fun and sweet bubblegum flavour." },
          { name: "CHOCOLATE", desc: "Rich and creamy chocolate flavour." },
          { name: "VANILLA", desc: "Smooth and sweet vanilla delight." },
          { name: "COCONUT", desc: "Tropical coconut bliss." },
          { name: "COFFEE", desc: "Strong and bold coffee flavour." },
          { name: "BLACKBERRY", desc: "Rich and tangy blackberry flavour." },
        ],
      },
    ],
  },
  {
    id: "fusion-flavours",
    category: "Fusion Flavours",
    emoji: "🍹",
    sections: [
      {
        items: [
          { name: "LOVE 66", desc: "Double Apple + Mint" },
          { name: "HURRICANE", desc: "Mango + Pineapple" },
          { name: "TROPICAL STORM", desc: "Guava + Mango + Mint" },
          { name: "BLUE OCEAN", desc: "Blueberry + Mint" },
          { name: "WATERMELON CRUSH", desc: "Watermelon + Mint" },
          { name: "CITRUS PUNCH", desc: "Orange + Lemon + Mint" },
          { name: "BERRY BLAST", desc: "Blueberry + Strawberry + Ice Mint" },
          { name: "PINK LADY", desc: "Rose + Litchi" },
          { name: "MINTY FRESH", desc: "Spearmint + Ice Mint" },
          { name: "PAN FLING", desc: "Pan Masala + Mint" },
          { name: "CHOCO MINT", desc: "Chocolate + Mint" },
          { name: "GRAPE MINT", desc: "Grape + Mint" },
          { name: "COLA MINT", desc: "Cola + Mint" },
          { name: "HAWAIIAN MIX", desc: "Pineapple + Coconut + Mint" },
        ],
      },
    ],
  },
  {
    id: "signature-series",
    category: "Signature Series",
    emoji: "👑",
    sections: [
      {
        items: [
          { name: "TROPIC VIBES", desc: "Mango + Guava + Pineapple" },
          { name: "RAINBOW", desc: "Watermelon + Blueberry + Grape" },
          { name: "SWEET ESCAPE", desc: "Strawberry + Passion Fruit + Vanilla" },
          { name: "ARCTIC BLAST", desc: "Ice Mint + Blueberry + Lemon" },
          { name: "SUNSET", desc: "Peach + Orange + Pineapple" },
          { name: "VELVET DREAM", desc: "Rose + Vanilla + Litchi" },
          { name: "DESERT KING", desc: "Paan Masala + Kahwa + Rose" },
          { name: "KING'S CHOICE", desc: "Double Apple + Pan Raas + Mint" },
          { name: "MIDNIGHT MAGIC", desc: "Blueberry + Chocolate + Mint" },
          { name: "FUSION DELIGHT", desc: "Coconut + Pineapple + Vanilla" },
          { name: "ROYAL TOUCH", desc: "Hazelnut + Chocolate + Vanilla" },
        ],
      },
    ],
  },
  // ── HOOKAH SERIES (PRICED) ──
  {
    id: "hookah-series",
    category: "Hookah Series & Blends",
    emoji: "🪔",
    sections: [
      {
        items: [
          { name: "CLASSIC SOUL", desc: "Crafted with classic, essential flavours.", price: 1499 },
          { name: "RUSSIAN SOUL", desc: "Crafted with premium imported flavours.", price: 2599 },
          { name: "KING SOUL", desc: "Crafted with premium imported flavours.", price: 3599 },
          { name: "FLYING SOUL", desc: "Crafted with premium imported flavours.", price: 3999 },
          { name: "DIAMOND SOUL", desc: "Crafted with premium imported flavours.", price: 4999 },
        ],
      },
    ],
  },
  // ── BASE UPGRADES (PRICED) ──
  {
    id: "base-upgrades",
    category: "Base Upgrades",
    emoji: "🧊",
    sections: [
      {
        items: [
          {
            name: "ICE BASE",
            desc: "Crushed crystal ice chamber for an intensely chilled, crisp throat hit.",
            price: 499, // ⚠️ Source PDF showed "4,99" — confirm before going live
          },
          {
            name: "MIX FRUIT BASE",
            desc: "Freshly cut seasonal fruits added inside the base water to naturally sweeten every puff.",
            price: 999, // ⚠️ Source PDF showed "9,99" — confirm before going live
          },
          {
            name: "RED BULL BASE",
            desc: "Energy drink infusion creates a super dense, buzzing, and sweet aromatic smoke.",
            price: 1299,
          },
          {
            name: "VODKA + GIN BASE",
            desc: "Dual premium spirits blend in the base bowl for a hard-hitting, cocktail-style strong kick.",
            price: 1499,
          },
          {
            name: "JAGGAR BASE",
            desc: "Our heaviest signature compound liquor base, crafted exclusively for true enthusiasts.",
            price: 1999,
          },
        ],
      },
    ],
  },
];

export default function SheeshaPageClient() {
  const [activeCategory, setActiveCategory] = useState(sheeshaData[0].id);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-160px 0px -75% 0px",
      threshold: 0,
    };
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          if (id) {
            setActiveCategory(id);
            const activeButton = scrollContainerRef.current?.querySelector(`[data-id="${id}"]`);
            if (activeButton && scrollContainerRef.current) {
              const container = scrollContainerRef.current;
              const scrollLeft =
                (activeButton as HTMLElement).offsetLeft -
                container.offsetWidth / 2 +
                (activeButton as HTMLElement).offsetWidth / 2;
              container.scrollTo({ left: scrollLeft, behavior: "smooth" });
            }
          }
        }
      });
    };
    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    Object.values(sectionRefs.current).forEach((section) => {
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const handleCategoryClick = (id: string) => {
    setActiveCategory(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 180;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
    }
  };

  return (
    <div className="pt-[64px] md:pt-[80px] pb-16 md:pb-24 min-h-screen select-none relative bg-parchment text-[#252525]">
      {/* ── STICKY CATEGORY NAV ── */}
      <nav className="fixed top-[64px] md:top-[80px] left-0 right-0 z-30 bg-[#F3EAD9]/95 backdrop-blur-md border-b border-[#4A0808]/12 py-2.5 md:py-3.5 shadow-[0_6px_20px_rgba(74,8,8,0.06)]">
        <div className="container px-4 relative z-10 mask-fade-edges">
          <div
            ref={scrollContainerRef}
            className="flex flex-row gap-2 md:gap-2.5 overflow-x-auto no-scrollbar scroll-smooth snap-x pb-0.5"
          >
            {sheeshaData.map((cat) => (
              <button
                key={cat.id}
                data-id={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`px-3.5 py-2 md:px-5 md:py-2.5 rounded-full text-[11px] md:text-xs font-bold uppercase tracking-wider transition-all flex-shrink-0 snap-start flex items-center gap-1.5 md:gap-2 border ${
                  activeCategory === cat.id
                    ? "bg-[#9A0500] text-white border-[#9A0500] shadow-[0_6px_16px_rgba(154,5,0,0.28)]"
                    : "bg-[#FAF5EB] text-[#252525]/75 border-[#4A0808]/12 hover:border-[#9A0500] hover:text-[#9A0500]"
                }`}
              >
                <span className="text-sm md:text-base">{cat.emoji}</span>
                <span>{cat.category}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── HEADER ── */}
      <div className="pt-24 md:pt-36 pb-4 md:pb-8 text-center relative z-10 container">
        <p className="font-serif italic text-xl md:text-2xl text-[#4A0808]/80 mb-2">
          Clouds &amp; chill sessions
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-[#252525] tracking-[-0.025em]">
          Sheesha Menu
        </h1>
        <p className="mt-3 text-[#252525]/70 text-sm md:text-base max-w-xl mx-auto">
          Apna flavour choose karo, blend select karo aur chill scene set karo — pricing per hookah hai, per flavour nahi.
        </p>
      </div>

      {/* Signature Wavy Dark Burgundy Fire-Sheesha Reel Section */}
      <div className="mt-6 md:mt-10">
        <BurgundyWaveSection>
          <div className="container max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7">
                <span className="inline-block -rotate-2 bg-white text-[#9A0500] font-bold text-[11px] uppercase tracking-widest px-3.5 py-1 rounded-full mb-4 shadow-md">
                  Signature Flaming Base
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.06] tracking-[-0.025em] mb-4">
                  Smoke, Flames &amp; Fresh Fruit.
                </h2>
                <p className="text-[#F3EAD9]/80 text-sm sm:text-base leading-relaxed mb-6">
                  From classic Double Apple to dramatic flaming fruit-base setups — tap the speaker icon to watch the vibe with music.
                </p>
                <a
                  href={BUSINESS_CONFIG.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white text-[#252525] hover:bg-[#9A0500] hover:text-white px-7 py-3.5 text-sm font-bold uppercase tracking-wider transition-all shadow-xl"
                >
                  <MessageCircle size={18} />
                  Reserve a Booth
                </a>
              </div>
              <div className="md:col-span-5 max-w-[290px] mx-auto w-full">
                <ReelCard
                  src="/videos/bagheera-sheesha.webm"
                  tag="Fire Sheesha"
                  title="Flaming Base Setup"
                />
              </div>
            </div>
          </div>
        </BurgundyWaveSection>
      </div>

      <div className="relative mt-8 md:mt-12 z-10">
        <main className="w-full space-y-12 md:space-y-16">
          {sheeshaData.map((cat, catIdx) => {
            const isBurgundy = catIdx % 2 === 1;
            const innerContent = (
              <div
                id={cat.id}
                ref={(el) => {
                  sectionRefs.current[cat.id] = el;
                }}
                className="container space-y-5 md:space-y-7 scroll-mt-[180px]"
              >
                <div className={`flex items-center gap-3 md:gap-4 border-l-4 pl-4 md:pl-5 ${isBurgundy ? "border-[#C9A24B]" : "border-[#9A0500]"}`}>
                  <span className="text-2xl md:text-3xl">{cat.emoji}</span>
                  <h2 className={`text-2xl md:text-4xl font-display font-bold tracking-[-0.02em] ${isBurgundy ? "text-white" : "text-[#252525]"}`}>
                    {cat.category}
                  </h2>
                </div>

                {cat.sections &&
                  cat.sections.map((section, sIdx) => (
                    <div
                      key={sIdx}
                      className={`p-5 md:p-10 rounded-2xl md:rounded-3xl border relative ${
                        isBurgundy
                          ? "bg-[#380606] border-[#F3EAD9]/15 shadow-[0_14px_36px_rgba(0,0,0,0.28)]"
                          : "bg-[#FAF5EB] border-[#4A0808]/12 shadow-[0_12px_32px_rgba(74,8,8,0.06)]"
                      }`}
                    >
                      {section.title && (
                        <h3 className={`text-[11px] font-bold uppercase tracking-widest mb-6 flex items-center gap-2.5 ${isBurgundy ? "text-[#C9A24B]" : "text-[#4A0808]"}`}>
                          <span className={`w-2.5 h-2.5 rounded-full ${isBurgundy ? "bg-[#C9A24B]" : "bg-[#9A0500]"}`} />
                          {section.title} Selection
                        </h3>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 md:gap-y-7">
                        {section.items.map((item, i) => (
                          <div
                            key={i}
                            className={`flex justify-between items-start border-b pb-4 group transition-colors ${
                              isBurgundy
                                ? "border-[#F3EAD9]/12 text-white hover:border-[#C9A24B]/50"
                                : "border-[#4A0808]/10 text-[#252525] hover:border-[#9A0500]/40"
                            }`}
                          >
                            <div className="flex-[3] pr-4">
                              <h4 className={`font-bold text-xs md:text-base transition-colors ${isBurgundy ? "text-white group-hover:text-[#C9A24B]" : "text-[#252525] group-hover:text-[#9A0500]"}`}>
                                {item.name}
                              </h4>
                              {item.desc && (
                                <p className={`text-[11px] md:text-xs mt-1.5 leading-relaxed ${isBurgundy ? "text-[#F3EAD9]/70" : "text-[#252525]/60"}`}>
                                  {item.desc}
                                </p>
                              )}
                            </div>
                            {item.price !== undefined && (
                              <span className={`font-bold px-2.5 py-1 rounded-lg text-xs md:text-sm tabular-nums flex-shrink-0 border ${
                                isBurgundy
                                  ? "text-white bg-[#4A0808] border-[#C9A24B]/40"
                                  : "text-[#4A0808] bg-[#F3EAD9] border-[#4A0808]/15"
                              }`}>
                                ₹{item.price.toLocaleString("en-IN")}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            );

            return isBurgundy ? (
              <BurgundyWaveSection key={cat.id} className="py-10 md:py-14">
                {innerContent}
              </BurgundyWaveSection>
            ) : (
              <div key={cat.id}>{innerContent}</div>
            );
          })}
        </main>
      </div>
    </div>
  );
}
