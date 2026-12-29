"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import LottieLib from "lottie-react";
import catAnimation from "@/assets/cat.json";

import heroTrioImg from "@/assets/Glamorous Trio Party Cutout.png";
import archedLogoImg from "@/assets/arched-logo-burgundy.png";
import crispyStarterImg from "@/assets/optimized/crispy-starter-macro.webp";
import pizzaImg from "@/assets/optimized/paneer-tikka-pizza-real.webp";
import malaiPlatterImg from "@/assets/optimized/malai-platter.webp";
import shakeImg from "@/assets/kitkat-shake.jpg";
import terraceWideImg from "@/assets/optimized/terrace-wide.webp";
import goldTableImg from "@/assets/optimized/gold-table-seating.webp";
import cloudscapeNightImg from "@/assets/optimized/cloudscape-night.webp";
import vibeNeonBarImg from "@/assets/vibe-neon-bar.jpg";

// Safe Lottie import — handles both CJS (.default) and ESM exports
const Lottie = (LottieLib as any).default ?? LottieLib;

const heroPreloadImages = [
  heroTrioImg.src,
  archedLogoImg.src,
  crispyStarterImg.src,
  pizzaImg.src,
  malaiPlatterImg.src,
  shakeImg.src,
  terraceWideImg.src,
  goldTableImg.src,
  cloudscapeNightImg.src,
  vibeNeonBarImg.src,
];

const heroPreloadVideos = [
  "/videos/bagheera-vibe.webm",
  "/videos/bagheera-festive.webm",
  "/videos/bagheera-sheesha.webm",
];

interface LoadingScreenProps {
  onComplete: () => void;
  preloadHero?: boolean;
}

const LoadingScreen = ({ onComplete, preloadHero = true }: LoadingScreenProps) => {
  const [position, setPosition] = useState(40);
  const [pantherReady, setPantherReady] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    if (preloadHero) {
      heroPreloadImages.forEach((src) => {
        const img = new window.Image();
        img.src = src;
      });
      heroPreloadVideos.forEach((src) => {
        fetch(src, { priority: "low" as RequestPriority }).catch(() => {});
      });
    }

    const fallbackReady = setTimeout(() => setPantherReady(true), 220);

    const t1 = setTimeout(() => setPosition(47), 180);
    const t2 = setTimeout(() => setPosition(54), 520);
    const t3 = setTimeout(() => setPosition(60), 900);

    const t4 = setTimeout(() => {
      document.body.style.overflow = "unset";
      onComplete();
    }, 1150);

    return () => {
      document.body.style.overflow = "unset";
      clearTimeout(fallbackReady);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete, preloadHero]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center select-none bg-parchment"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Center-Aligned Running Burgundy Bagheera Panther (+25% size, travels 40% → 60%) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: pantherReady ? 1 : 0 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className="relative z-10 w-full h-[120px]"
        aria-hidden
      >
        <div
          className="absolute bottom-0"
          style={{
            left: `${position}%`,
            transform: "translateX(-50%)",
            transition: "left 0.35s cubic-bezier(.2,.9,.2,1)",
            pointerEvents: "none",
            width: 190,
            willChange: "left, transform",
          }}
        >
          {/* Matches #4A0808 Dark Burgundy hero text color */}
          <div
            style={{
              filter:
                "brightness(0) saturate(100%) invert(8%) sepia(87%) saturate(4600%) hue-rotate(352deg) brightness(62%) contrast(115%)",
            }}
          >
            <Lottie
              animationData={catAnimation}
              loop={true}
              autoplay={true}
              rendererSettings={{ progressiveLoad: false }}
              onDOMLoaded={() => setPantherReady(true)}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
