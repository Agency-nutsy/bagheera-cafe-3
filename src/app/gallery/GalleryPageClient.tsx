"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import Image from "next/image";

import grassImg from "@/assets/grass.png";
import vibe1Img from "@/assets/vibe 1.webp";
import vibe2Img from "@/assets/vibe 2.webp";
import vibe3Img from "@/assets/vibe 3.webp";
import forestImg from "@/assets/forest.webp";
import djImg from "@/assets/dj.webp";
import ambianceImg from "@/assets/bagheera-ambiance.jpg";
import blueLoungeImg from "@/assets/bagheera-blue-lounge.jpg";
import vibeLoungeSeatingImg from "@/assets/vibe-lounge-seating.jpg";
import vibeNeonBarImg from "@/assets/vibe-neon-bar.jpg";
import vibeDjConsoleImg from "@/assets/vibe-dj-console.jpg";

import type { StaticImageData } from "next/image";

type GalleryItem = { src: StaticImageData; alt: string };

const topTierImages: GalleryItem[] = [
  { src: vibeLoungeSeatingImg, alt: "Luminescent Lounge & Seating" },
  { src: vibe1Img, alt: "Terrace Lounge & Bar" },
  { src: vibeNeonBarImg, alt: "Signature Neon Bar Counter" },
  { src: djImg, alt: "Live DJ Nights" },
  { src: vibeDjConsoleImg, alt: "Electric Live DJ Stage" },
];

const middleTierImages: GalleryItem[] = [
  { src: ambianceImg, alt: "Bagheera VIP Lounge" },
  { src: blueLoungeImg, alt: "Bagheera Neon Blue Lounge" },
  { src: forestImg, alt: "Foliage & Canopy Seating" },
];

const bottomTierImages: GalleryItem[] = [
  { src: vibe3Img, alt: "Outdoor Patio Seating" },
  { src: vibe2Img, alt: "Emerald Booth Seating" },
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function distributeToColumns(items: GalleryItem[], numCols: number): GalleryItem[][] {
  const cols: GalleryItem[][] = Array.from({ length: numCols }, () => []);
  const heights = Array(numCols).fill(0);

  for (const item of items) {
    let shortest = 0;
    for (let c = 1; c < numCols; c++) {
      if (heights[c] < heights[shortest]) {
        shortest = c;
      }
    }
    cols[shortest].push(item);
    const aspect = item.src.height && item.src.width ? item.src.height / item.src.width : 0.75;
    heights[shortest] += aspect;
  }

  return cols;
}

const initialImages: GalleryItem[] = [
  ...topTierImages,
  ...middleTierImages,
  ...bottomTierImages,
];

export default function GalleryPageClient() {
  const [orderedImages, setOrderedImages] = useState<GalleryItem[]>(initialImages);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    setOrderedImages([
      ...shuffle(topTierImages),
      ...shuffle(middleTierImages),
      ...shuffle(bottomTierImages),
    ]);
  }, []);

  const desktopCols = distributeToColumns(orderedImages, 3);
  const mobileCols = distributeToColumns(orderedImages, 2);

  return (
    <div className="relative pt-20 md:pt-24 pb-12 md:pb-20 bg-[#0A0F0D] text-[#FDF5E6] min-h-screen">

      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage: `url(${grassImg.src})`,
          backgroundRepeat: "repeat",
          backgroundSize: "300px",
          filter: "sepia(100%) hue-rotate(45deg) saturate(250%) brightness(70%)",
        }}
      />

      <div className="container relative z-10">
        <ScrollReveal>
          <div className="text-center mb-6 md:mb-8">
            <span className="text-[#F3D06B] text-sm font-semibold tracking-widest uppercase">Visuals</span>
            <h1 className="text-3xl md:text-5xl font-display font-bold mt-1 text-[#FDF5E6]">Inside The Jungle</h1>
            <p className="text-[#FDF5E6]/60 mt-2 text-sm md:text-base">Exquisite flavors, untamed vibes, and unforgettable nights.</p>
            <div className="section-divider max-w-xs mx-auto mt-4 bg-[#F3D06B]/20 h-[1px]" />
          </div>
        </ScrollReveal>

        {/* Mobile 2-column gapless masonry */}
        <div className="grid grid-cols-2 gap-2.5 md:hidden items-start">
          {mobileCols.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-2.5">
              {col.map((img) => (
                <div
                  key={img.alt}
                  className="overflow-hidden rounded-xl group cursor-pointer relative bg-[#0D1C15] border border-[#F3D06B]/20"
                  onClick={() => setSelected(img)}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-auto block group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    sizes="50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0D]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2.5">
                    <p className="text-[#FDF5E6] text-xs font-bold tracking-wide uppercase">{img.alt}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Desktop 3-column gapless masonry */}
        <div className="hidden md:grid md:grid-cols-3 gap-3 max-w-6xl mx-auto items-start">
          {desktopCols.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3">
              {col.map((img, i) => (
                <motion.div
                  key={img.alt}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min((colIdx + i * 3) * 0.03, 0.25) }}
                  className="overflow-hidden rounded-2xl group cursor-pointer relative bg-[#0D1C15] border border-[#F3D06B]/20"
                  onClick={() => setSelected(img)}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-auto block group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    sizes="33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F0D]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-[#FDF5E6] text-sm font-bold tracking-wide uppercase">{img.alt}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selected !== null && (
            <motion.div
              className="fixed inset-0 z-[100] bg-[#0A0F0D]/95 backdrop-blur-sm flex items-center justify-center p-2 md:p-4 cursor-pointer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                className="relative max-h-[85vh] w-full md:w-auto rounded-xl md:rounded-tl-[4rem] md:rounded-br-[4rem] md:rounded-tr-xl md:rounded-bl-xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-[#F3D06B]/30"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
              >
                <Image
                  src={selected.src}
                  alt={selected.alt}
                  className="max-h-[85vh] w-auto object-contain"
                  style={{ maxHeight: "85vh", width: "auto" }}
                />
              </motion.div>
              <button
                className="absolute top-4 right-4 md:top-8 md:right-8 text-[#FDF5E6]/50 hover:text-[#F3D06B] transition-colors font-bold tracking-widest uppercase text-sm bg-[#0A0F0D]/60 px-4 py-2 rounded-full"
                onClick={() => setSelected(null)}
              >
                Close ×
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
