"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import LottieLib from "lottie-react";
import catAnimation from "@/assets/cat.json";

import heroTrioImg from "@/assets/optimized/hero-trio.webp";
import archedLogoImg from "@/assets/optimized/arched-logo-burgundy.webp";

// Safe Lottie import — handles both CJS (.default) and ESM exports
const Lottie = (LottieLib as any).default ?? LottieLib;

const heroPreloadImages = [heroTrioImg.src, archedLogoImg.src];

function preloadAndDecode(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.src = src;
    if (img.complete) {
      if (typeof img.decode === "function") {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
      return;
    }
    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
  });
}

interface LoadingScreenProps {
  onComplete: () => void;
  preloadHero?: boolean;
}

const LoadingScreen = ({ onComplete, preloadHero = true }: LoadingScreenProps) => {
  const [position, setPosition] = useState(40);
  const [pantherReady, setPantherReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    document.body.style.overflow = "hidden";

    const fallbackReady = setTimeout(() => setPantherReady(true), 140);

    const t1 = setTimeout(() => setPosition(47), 150);
    const t2 = setTimeout(() => setPosition(54), 450);
    const t3 = setTimeout(() => setPosition(60), 780);

    const minStrideDone = new Promise<void>((resolve) => {
      setTimeout(resolve, 980);
    });

    const heroDecoded = preloadHero
      ? Promise.race([
          Promise.all(heroPreloadImages.map(preloadAndDecode)).then(() => {}),
          new Promise<void>((resolve) => setTimeout(resolve, 3500)),
        ])
      : Promise.resolve();

    Promise.all([minStrideDone, heroDecoded]).then(() => {
      if (cancelled) return;
      document.body.style.overflow = "unset";
      onComplete();
    });

    return () => {
      cancelled = true;
      document.body.style.overflow = "unset";
      clearTimeout(fallbackReady);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete, preloadHero]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center select-none bg-parchment"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Center-Aligned Running Burgundy Bagheera Panther (+25% size, travels 40% → 60%) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: pantherReady ? 1 : 0 }}
        transition={{ duration: 0.14, ease: "easeOut" }}
        className="relative z-10 w-full h-[120px]"
        aria-hidden
      >
        <div
          className="absolute bottom-0 left-1/2"
          style={{
            transform: `translateX(calc(-50% + ${(position - 50) * 1.4}vw))`,
            transition: "transform 0.32s cubic-bezier(.2,.9,.2,1)",
            pointerEvents: "none",
            width: 190,
            willChange: "transform",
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
