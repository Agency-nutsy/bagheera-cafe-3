"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import BurgundyWaveSection from "@/components/BurgundyWaveSection";
import ReelCard from "@/components/ReelCard";
import { BUSINESS_CONFIG } from "@/config/business";

import terraceWideImg from "@/assets/optimized/terrace-wide.webp";
import platterComboImg from "@/assets/optimized/starter-platter-combo.webp";
import goldTableImg from "@/assets/optimized/gold-table-seating.webp";
import vibeNeonBarImg from "@/assets/vibe-neon-bar.jpg";
import pizzaRealImg from "@/assets/optimized/paneer-tikka-pizza-real.webp";
import cloudscapeNightImg from "@/assets/optimized/cloudscape-night.webp";

const pillars = [
  {
    num: "01",
    tag: "Hatke Energy",
    title: "Zero Boring Vibes",
    desc: "Normal cafés mein bas coffee milti hai. Yahan aate hi lighting, music aur crowd sab kuch next-level lagta hai.",
    bg: "bg-[#4A0808] text-white",
    tagStyle: "bg-[#C9A24B] text-[#252525]",
    numColor: "text-[#C9A24B]/30",
    img: null,
  },
  {
    num: "02",
    tag: "Full Pet Pooja",
    title: "Desi + Global Kitchen",
    desc: "Crispy starters, tandoori momos, loaded pizzas aur thick shakes — har order table pe hit hota hai.",
    bg: "bg-[#FAF5EB] text-[#252525]",
    tagStyle: "bg-[#9A0500] text-white",
    numColor: "text-[#4A0808]/15",
    img: pizzaRealImg,
  },
  {
    num: "03",
    tag: "11 AM – 1 AM",
    title: "Campus To Party Mode",
    desc: "Subah lecture bunk ke baad chill hangout, aur raat hote hi full DJ beats pe birthday & farewell bash.",
    bg: "bg-[#9A0500] text-white",
    tagStyle: "bg-white text-[#9A0500]",
    numColor: "text-white/20",
    img: null,
  },
  {
    num: "04",
    tag: "3rd Floor • 2529",
    title: "Hudson Lane's OG Adda",
    desc: "North Campus ka favourite hangout spot jahan squad ke saath time kab nikal jaata hai pata hi nahi chalta.",
    bg: "bg-[#252525] text-white",
    tagStyle: "bg-[#9A0500] text-white",
    numColor: "text-white/15",
    img: cloudscapeNightImg,
  },
];

export default function AboutPageClient() {
  return (
    <div className="relative pt-24 md:pt-32 bg-parchment text-[#252525] min-h-screen overflow-x-hidden">
      {/* ── EDITORIAL SPLIT HERO ── */}
      <section className="container pb-14 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <ScrollReveal>
              <p className="font-serif italic text-xl md:text-2xl text-[#4A0808]/85 mb-2">
                About Bagheera Delhi
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#252525] tracking-[-0.03em] leading-[1.03] mb-6">
                Hudson Lane Ka Sabse{" "}
                <span className="text-[#9A0500]">Hatke</span> Adda.
              </h1>
              <p className="text-[#252525]/75 text-base sm:text-lg leading-relaxed mb-5">
                <strong className="text-[#4A0808]">{BUSINESS_CONFIG.name}</strong> was built for people tired of predictable cafés. Nestled on the 3rd floor at 2529 Hudson Lane, it&apos;s where North Campus squads show up for crazy food, loud laughs, and late-night party scenes.
              </p>
              <p className="text-[#252525]/70 text-sm sm:text-base leading-relaxed mb-8">
                Whether you&apos;re pulling up after a hectic lecture or throwing a full-blown birthday bash — Bagheera flips effortlessly from chill hangout to party mode.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-[#9A0500] hover:bg-[#4A0808] text-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider transition-all shadow-[0_8px_22px_rgba(154,5,0,0.28)]"
                >
                  Explore Menu <ArrowRight size={15} />
                </Link>
                <Link
                  href="/gallery"
                  className="text-xs font-bold uppercase tracking-widest text-[#4A0808] border-b-2 border-[#4A0808]/30 hover:border-[#9A0500] pb-1 transition-colors"
                >
                  See The Vibe
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Asymmetric Dual Photo Stage */}
          <div className="lg:col-span-6">
            <ScrollReveal direction="right">
              <div className="relative pb-10 sm:pb-12">
                <div className="relative h-72 sm:h-96 md:h-[420px] rounded-[2rem] overflow-hidden border border-[#4A0808]/15 shadow-[0_24px_60px_rgba(74,8,8,0.16)]">
                  <Image
                    src={vibeNeonBarImg}
                    alt="Bagheera Delhi Neon Lounge"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute -bottom-2 right-4 sm:right-6 w-40 h-40 sm:w-52 sm:h-48 rounded-2xl overflow-hidden border-4 border-[#F3EAD9] shadow-2xl">
                  <Image
                    src={platterComboImg}
                    alt="Bagheera Signature Platters"
                    fill
                    className="object-cover"
                    sizes="210px"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── FULL-SCREEN 4-PILLAR EDITORIAL SHOWCASE (EDGE-TO-EDGE) ── */}
      <section className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div
              key={p.num}
              className={`relative min-h-[360px] md:min-h-[440px] p-8 sm:p-10 flex flex-col justify-between overflow-hidden ${p.bg}`}
            >
              {p.img && (
                <>
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    className="object-cover opacity-20"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                </>
              )}

              <div className="relative z-10 flex items-start justify-between gap-3">
                <span
                  className={`inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${p.tagStyle}`}
                >
                  {p.tag}
                </span>
                <span className={`font-poster font-black text-6xl leading-none ${p.numColor}`}>
                  {p.num}
                </span>
              </div>

              <div className="relative z-10 mt-12">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight mb-3 text-inherit">
                  {p.title}
                </h2>
                <p className="text-sm leading-relaxed opacity-85">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WAVY DARK BURGUNDY VENUE & REEL SECTION ── */}
      <BurgundyWaveSection>
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7">
              <span className="inline-block -rotate-2 bg-white text-[#9A0500] font-bold text-[11px] uppercase tracking-widest px-3.5 py-1 rounded-full mb-4 shadow-md">
                Since Day One
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.06] tracking-[-0.025em] mb-4">
                College Se Weekend Party Tak.
              </h2>
              <p className="text-[#F3EAD9]/80 text-sm sm:text-base leading-relaxed mb-6">
                North Campus ka squad ho ya Friday night party gang — Bagheera was made to be louder, bolder, and tastier than every regular café on Hudson Lane.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={BUSINESS_CONFIG.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white text-[#252525] hover:bg-[#9A0500] hover:text-white px-7 py-3.5 text-sm font-bold uppercase tracking-wider transition-all shadow-xl"
                >
                  <MessageCircle size={18} />
                  Plan Your Night
                </a>
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/25 hidden sm:block">
                  <Image src={terraceWideImg} alt="Terrace" fill className="object-cover" />
                </div>
              </div>
            </div>
            <div className="md:col-span-5 max-w-[300px] mx-auto w-full">
              <ReelCard
                src="/videos/bagheera-vibe.webm"
                tag="Venue Tour"
                title="Inside Bagheera Delhi"
                poster={goldTableImg.src}
              />
            </div>
          </div>
        </div>
      </BurgundyWaveSection>
    </div>
  );
}
