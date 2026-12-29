"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import ReelCard from "@/components/ReelCard";
import Image from "next/image";

import terraceWideImg from "@/assets/optimized/terrace-wide.webp";
import goldTableImg from "@/assets/optimized/gold-table-seating.webp";
import burgundyBoothImg from "@/assets/optimized/burgundy-booth.webp";
import wickerLoungeImg from "@/assets/optimized/wicker-lounge.webp";
import cloudscapeNightImg from "@/assets/optimized/cloudscape-night.webp";
import pizzaRealImg from "@/assets/optimized/paneer-tikka-pizza-real.webp";
import crispyMacroImg from "@/assets/optimized/crispy-starter-macro.webp";
import malaiPlatterImg from "@/assets/optimized/malai-platter.webp";
import platterComboImg from "@/assets/optimized/starter-platter-combo.webp";
import dsc0091Img from "@/assets/optimized/dsc-0091.webp";
import vibe1Img from "@/assets/vibe 1.webp";
import vibeLoungeSeatingImg from "@/assets/vibe-lounge-seating.jpg";
import vibeNeonBarImg from "@/assets/vibe-neon-bar.jpg";
import vibeDjConsoleImg from "@/assets/vibe-dj-console.jpg";

import type { StaticImageData } from "next/image";

type GalleryItem = {
  src: StaticImageData;
  alt: string;
};

const cleanGalleryImages: GalleryItem[] = [
  { src: terraceWideImg, alt: "Bagheera Terrace Lounge" },
  { src: burgundyBoothImg, alt: "Burgundy Booth Corner" },
  { src: pizzaRealImg, alt: "Signature Paneer Tikka Pizza" },
  { src: goldTableImg, alt: "Gold-Framed Table Seating" },
  { src: crispyMacroImg, alt: "Crispy Chilli Starter" },
  { src: cloudscapeNightImg, alt: "Nighttime Rooftop Vibes" },
  { src: vibeDjConsoleImg, alt: "Electric Live DJ Stage" },
  { src: malaiPlatterImg, alt: "Malai Platter & Chutney" },
  { src: vibeNeonBarImg, alt: "Signature Neon Bar" },
  { src: wickerLoungeImg, alt: "Wicker Lounge Seating" },
  { src: platterComboImg, alt: "Signature Platter Combo" },
  { src: dsc0091Img, alt: "Evening Rooftop Glow" },
  { src: vibeLoungeSeatingImg, alt: "Luminescent Lounge" },
  { src: vibe1Img, alt: "Terrace Lounge & Bar" },
];

// Balanced dense bento span patterns (4-col desktop, 2-col mobile) so tiles tuck tightly together
const topSpans = [
  "col-span-2 row-span-2", // Big feature
  "col-span-1 row-span-2", // Tall vertical
  "col-span-1 row-span-1", // Standard
  "col-span-1 row-span-1", // Standard
  "col-span-2 row-span-1", // Wide horizontal
  "col-span-2 row-span-1", // Wide horizontal
];

const bottomSpans = [
  "col-span-1 row-span-2", // Tall vertical
  "col-span-2 row-span-1", // Wide horizontal
  "col-span-1 row-span-1", // Standard
  "col-span-2 row-span-2", // Big feature
  "col-span-1 row-span-1", // Standard
  "col-span-1 row-span-1", // Standard
  "col-span-2 row-span-1", // Wide horizontal
  "col-span-1 row-span-1", // Standard
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function GalleryPageClient() {
  const [images, setImages] = useState<GalleryItem[]>(cleanGalleryImages);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    setImages(shuffle(cleanGalleryImages));
  }, []);

  const topImages = images.slice(0, 6);
  const bottomImages = images.slice(6);

  return (
    <div className="relative pt-24 md:pt-32 pb-16 md:pb-24 bg-parchment text-[#252525] min-h-screen overflow-x-hidden">
      {/* Header */}
      <div className="container relative z-10 mb-8 md:mb-10">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#4A0808]/15">
            <div>
              <p className="font-serif italic text-xl md:text-2xl text-[#4A0808]/80 mb-1">
                Visuals
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-[#252525] tracking-[-0.025em]">
                Inside Bagheera
              </h1>
            </div>
            <p className="text-[#252525]/70 text-sm md:text-base max-w-sm">
              Lights, music, real food, aur pure Hudson Lane vibes — tap any shot to zoom.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* ── TUCKED NON-UNIFORM BENTO GRID (TOP) ── */}
      <div className="w-full px-2 sm:px-3">
        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense auto-rows-[165px] sm:auto-rows-[200px] md:auto-rows-[230px] gap-2 sm:gap-2.5">
          {topImages.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.25) }}
              className={`group relative overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer bg-[#FAF5EB] ${
                topSpans[i % topSpans.length]
              }`}
              onClick={() => setSelected(img)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                sizes="(max-width: 768px) 50vw, 35vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A0808]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 sm:p-4">
                <p className="text-white text-xs sm:text-sm font-bold tracking-wide uppercase">
                  {img.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── DIAGONAL DARK BURGUNDY REELS BAND ── */}
      <div
        className="relative my-10 md:my-14 bg-[#4A0808] text-white py-20 md:py-28"
        style={{
          clipPath: "polygon(0 4%, 100% 0%, 100% 96%, 0% 100%)",
        }}
      >
        <div className="container max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="inline-block -rotate-2 bg-white text-[#9A0500] font-bold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                Live Reels
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-[-0.02em]">
                Real Scenes. Full Sound.
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#F3EAD9]/75">
              Tap speaker icon to unmute
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <ReelCard
              src="/videos/bagheera-vibe.webm"
              tag="The Venue"
              title="Hudson Lane Energy"
              poster={terraceWideImg.src}
            />
            <ReelCard
              src="/videos/bagheera-sheesha.webm"
              tag="Fire Sheesha"
              title="Clouds & Flames"
              poster={cloudscapeNightImg.src}
            />
            <ReelCard
              src="/videos/bagheera-festive.webm"
              tag="Festive Nights"
              title="Party Season Scenes"
              poster={goldTableImg.src}
            />
          </div>
        </div>
      </div>

      {/* ── TUCKED NON-UNIFORM BENTO GRID (BOTTOM) ── */}
      <div className="w-full px-2 sm:px-3">
        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense auto-rows-[165px] sm:auto-rows-[200px] md:auto-rows-[230px] gap-2 sm:gap-2.5">
          {bottomImages.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.25) }}
              className={`group relative overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer bg-[#FAF5EB] ${
                bottomSpans[i % bottomSpans.length]
              }`}
              onClick={() => setSelected(img)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                sizes="(max-width: 768px) 50vw, 35vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A0808]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 sm:p-4">
                <p className="text-white text-xs sm:text-sm font-bold tracking-wide uppercase">
                  {img.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="fixed inset-0 z-[100] bg-[#252525]/92 backdrop-blur-sm flex items-center justify-center p-2 md:p-4 cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-h-[85vh] w-full md:w-auto rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.65)] border border-[#F3EAD9]/25"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 25 }}
            >
              <Image
                src={selected.src}
                alt={selected.alt}
                className="max-h-[85vh] w-auto object-contain"
                style={{ maxHeight: "85vh", width: "auto" }}
              />
            </motion.div>
            <button
              className="absolute top-4 right-4 md:top-8 md:right-8 text-white bg-[#9A0500] hover:bg-[#F3EAD9] hover:text-[#252525] transition-colors font-bold tracking-widest uppercase text-xs px-4 py-2 rounded-full"
              onClick={() => setSelected(null)}
            >
              Close ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
