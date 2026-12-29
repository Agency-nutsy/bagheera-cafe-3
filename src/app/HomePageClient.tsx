"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Phone, Instagram, MessageCircle, ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import QuickBookingForm from "@/components/QuickBookingForm";
import ReelCard from "@/components/ReelCard";
import dynamic from "next/dynamic";
import MobileMenuScroll from "@/components/MobileMenuScroll";
import {
  DEFAULT_DESKTOP_HERO,
  DEFAULT_MOBILE_HERO,
  type HeroEditState,
  type HeroLayerKey,
} from "@/components/HeroVisualEditor";

const HeroVisualEditor = dynamic(() => import("@/components/HeroVisualEditor"), {
  ssr: false,
});
import { HeroGsapCoutureRibbon } from "@/components/HeroGsapDemo";
import { useAppLoaded } from "@/components/AppShell";
import { BUSINESS_CONFIG } from "@/config/business";

// Optimized real DSLR food & venue photos
import heroTrioImg from "@/assets/optimized/hero-trio.webp";
import archedLogoImg from "@/assets/optimized/arched-logo-burgundy.webp";
import crispyStarterImg from "@/assets/optimized/crispy-starter-macro.webp";
import pizzaImg from "@/assets/optimized/paneer-tikka-pizza-real.webp";
import malaiPlatterImg from "@/assets/optimized/malai-platter.webp";
import shakeImg from "@/assets/kitkat-shake.jpg";
import terraceWideImg from "@/assets/optimized/terrace-wide.webp";
import goldTableImg from "@/assets/optimized/gold-table-seating.webp";
import cloudscapeNightImg from "@/assets/optimized/cloudscape-night.webp";
import vibeNeonBarImg from "@/assets/vibe-neon-bar.jpg";

const menuHighlights = [
  {
    num: "01",
    name: "Crispy Chilli Starter",
    tag: "Desi Swag",
    desc: "Crunchy, tossed in fiery spices, aur table pe aate hi khatam.",
    price: "₹349",
    img: crispyStarterImg,
  },
  {
    num: "02",
    name: "Paneer Tikka Pizza",
    tag: "Cheesy Hit",
    desc: "Charred paneer, bubbling cheese, crisp thin crust.",
    price: "₹429",
    img: pizzaImg,
  },
  {
    num: "03",
    name: "Malai Platter",
    tag: "Chef Special",
    desc: "Creamy smoky bites served with sharp mint chutney & onions.",
    price: "₹449",
    img: malaiPlatterImg,
  },
  {
    num: "04",
    name: "KitKat Shake",
    tag: "Campus Fav",
    desc: "Thick, chilled, loaded with crunch — lecture ke baad mandatory.",
    price: "₹219",
    img: shakeImg,
  },
];

const heroConfetti = [
  // Left & Right background/mid confetti
  { top: "14%", left: "7%", w: 12, h: 6, rot: 28, color: "#4A0808", depth: "far" },
  { top: "24%", left: "16%", w: 9, h: 5, rot: -22, color: "#C9A24B", depth: "near" },
  { top: "38%", left: "5%", w: 11, h: 5, rot: 45, color: "#9A0500", depth: "near" },
  { top: "54%", left: "12%", w: 8, h: 4, rot: -15, color: "#4A0808", depth: "far" },
  { top: "66%", left: "19%", w: 10, h: 5, rot: 35, color: "#C9A24B", depth: "near" },
  { top: "76%", left: "6%", w: 12, h: 5, rot: -42, color: "#C9A24B", depth: "far" },
  { top: "16%", right: "10%", w: 10, h: 5, rot: -30, color: "#C9A24B", depth: "near" },
  { top: "26%", right: "21%", w: 9, h: 4, rot: 18, color: "#4A0808", depth: "far" },
  { top: "40%", right: "6%", w: 12, h: 6, rot: 52, color: "#9A0500", depth: "near" },
  { top: "58%", right: "15%", w: 9, h: 4, rot: -25, color: "#C9A24B", depth: "far" },
  { top: "70%", right: "8%", w: 11, h: 5, rot: 20, color: "#4A0808", depth: "near" },
  { top: "82%", right: "22%", w: 8, h: 4, rot: -38, color: "#C9A24B", depth: "far" },
  { top: "19%", left: "44%", w: 9, h: 4, rot: 14, color: "#C9A24B", depth: "far" },
  { top: "22%", right: "38%", w: 8, h: 4, rot: -19, color: "#9A0500", depth: "near" },
  // Extra center confetti drifting OVER the girls (near layer)
  { top: "30%", left: "34%", w: 10, h: 5, rot: 32, color: "#C9A24B", depth: "near" },
  { top: "36%", left: "58%", w: 9, h: 4, rot: -28, color: "#C9A24B", depth: "near" },
  { top: "48%", left: "42%", w: 11, h: 5, rot: 20, color: "#9A0500", depth: "near" },
  { top: "52%", left: "63%", w: 8, h: 4, rot: -45, color: "#C9A24B", depth: "near" },
  { top: "64%", left: "36%", w: 10, h: 5, rot: -18, color: "#4A0808", depth: "near" },
  { top: "74%", left: "52%", w: 11, h: 5, rot: 38, color: "#C9A24B", depth: "near" },
  { top: "42%", left: "28%", w: 8, h: 4, rot: 60, color: "#C9A24B", depth: "near" },
  { top: "24%", left: "51%", w: 10, h: 5, rot: -12, color: "#4A0808", depth: "near" },
];

export default function HomePageClient() {
  const { isLoaded } = useAppLoaded();
  const [activeDish, setActiveDish] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const mobilePinRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20, mass: 0.5 });

  // Background-only parallax (logo + confetti)
  const logoX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const logoY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const confettiFarX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const confettiFarY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const confettiNearX = useTransform(smoothX, [-1, 1], [-34, 34]);
  const confettiNearY = useTransform(smoothY, [-1, 1], [-22, 22]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (editMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Hidden Visual Hero Editor (?edit=hero)
  const [editMode, setEditMode] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [activeLayer, setActiveLayer] = useState<HeroLayerKey>("girls");
  const [mobileTune, setMobileTune] = useState<HeroEditState>(DEFAULT_MOBILE_HERO);
  const [desktopTune, setDesktopTune] = useState<HeroEditState>(DEFAULT_DESKTOP_HERO);
  const dragRef = useRef<{
    layer: HeroLayerKey;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("edit") === "hero") {
      setEditMode(true);
      try {
        const m = localStorage.getItem("bagheera_hero_tune_mobile");
        const d = localStorage.getItem("bagheera_hero_tune_desktop");
        if (m) {
          const parsed = JSON.parse(m);
          setMobileTune({
            ...DEFAULT_MOBILE_HERO,
            ...parsed,
            ribbon: { ...DEFAULT_MOBILE_HERO.ribbon, ...(parsed.ribbon ?? {}) },
          });
        }
        if (d) {
          const parsed = JSON.parse(d);
          setDesktopTune({
            ...DEFAULT_DESKTOP_HERO,
            ...parsed,
            ribbon: { ...DEFAULT_DESKTOP_HERO.ribbon, ...(parsed.ribbon ?? {}) },
          });
        }
      } catch {
        // ignore storage errors
      }
    }
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const activeTune = isMobileViewport ? mobileTune : desktopTune;
  const setActiveTune = (next: HeroEditState) => {
    if (isMobileViewport) {
      setMobileTune(next);
      try {
        localStorage.setItem("bagheera_hero_tune_mobile", JSON.stringify(next));
      } catch {
        // ignore
      }
    } else {
      setDesktopTune(next);
      try {
        localStorage.setItem("bagheera_hero_tune_desktop", JSON.stringify(next));
      } catch {
        // ignore
      }
    }
  };

  const resetActiveTune = () => {
    if (isMobileViewport) {
      setMobileTune(DEFAULT_MOBILE_HERO);
      localStorage.removeItem("bagheera_hero_tune_mobile");
    } else {
      setDesktopTune(DEFAULT_DESKTOP_HERO);
      localStorage.removeItem("bagheera_hero_tune_desktop");
    }
  };

  const startDrag = (layer: HeroLayerKey, e: React.PointerEvent) => {
    if (!editMode || activeLayer === "ribbon") return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setActiveLayer(layer);
    const origX =
      layer === "girls"
        ? activeTune.girlsX
        : layer === "logo"
        ? activeTune.logoX
        : activeTune.ctaX;
    const origY =
      layer === "girls"
        ? activeTune.girlsY
        : layer === "logo"
        ? activeTune.logoY
        : activeTune.ctaY;
    dragRef.current = { layer, startX: e.clientX, startY: e.clientY, origX, origY };
  };

  const onDragMove = (e: React.PointerEvent) => {
    if (!editMode || !dragRef.current) return;
    const dx = Math.round(e.clientX - dragRef.current.startX);
    const dy = Math.round(e.clientY - dragRef.current.startY);
    const { layer, origX, origY } = dragRef.current;
    if (layer === "girls") {
      setActiveTune({ ...activeTune, girlsX: origX + dx, girlsY: origY + dy });
    } else if (layer === "logo") {
      setActiveTune({ ...activeTune, logoX: origX + dx, logoY: origY + dy });
    } else if (layer === "cta") {
      setActiveTune({ ...activeTune, ctaX: origX + dx, ctaY: origY + dy });
    }
  };

  const endDrag = () => {
    dragRef.current = null;
  };

  return (
    <div className="relative bg-parchment text-[#252525] min-h-screen w-full max-w-full selection:bg-[#9A0500] selection:text-white overflow-x-clip">
      <div ref={mobilePinRef} className="relative w-full">
      {/* ── 1. EDITORIAL POSTER HERO: WARM IVORY PARCHMENT + BURGUNDY ARCHED LOGO + TRIO ── */}
      <section
        ref={heroRef}
        aria-label="Hero showcase"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        style={
          editMode
            ? { height: `${activeTune.heroHeightSvh}svh` }
            : undefined
        }
        className="relative isolate w-full max-w-full h-[75svh] lg:h-[100svh] min-h-[540px] flex flex-col justify-end pt-16 md:pt-20 overflow-hidden bg-parchment"
      >
        {/* Parallax Confetti Layer (Far, behind logo & girls) */}
        <motion.div
          style={{ x: confettiFarX, y: confettiFarY }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          {heroConfetti
            .filter((c) => c.depth === "far")
            .map((c, idx) => (
              <span
                key={`far-${idx}`}
                data-confetti="far"
                className="absolute rounded-[1px] opacity-75 will-change-transform"
                style={{
                  top: c.top,
                  left: c.left,
                  right: c.right,
                  width: `${c.w}px`,
                  height: `${c.h}px`,
                  backgroundColor: c.color,
                  transform: `rotate(${c.rot}deg)`,
                }}
              />
            ))}
        </motion.div>

        {/* Centered Arched Bagheera Delhi Logo (Mobile: bigger, bolder, stretched wider & taller arch) */}
        <div
          data-hero-logo
          onPointerDown={(e) => startDrag("logo", e)}
          onPointerMove={onDragMove}
          onPointerUp={endDrag}
          style={
            editMode
              ? {
                  transform: `translate(${activeTune.logoX}px, ${activeTune.logoY}px) scale(${activeTune.logoScale * activeTune.logoScaleX}, ${activeTune.logoScale * activeTune.logoScaleY})`,
                  pointerEvents: activeLayer === "ribbon" ? "none" : "auto",
                  cursor: activeLayer === "ribbon" ? "default" : "grab",
                  touchAction: activeLayer === "ribbon" ? "auto" : "none",
                }
              : undefined
          }
          className={`absolute bottom-[calc(33px+68vw)] sm:bottom-[calc(33px+48vw)] lg:bottom-auto lg:top-[16svh] left-0 right-0 z-[5] flex justify-center items-end lg:items-start select-none pointer-events-none will-change-transform ${
            editMode && activeLayer === "logo" ? "outline-2 outline-dashed outline-[#9A0500]" : ""
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: -85 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: -85 }}
            transition={{ duration: 1.02, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex justify-center"
          >
            <motion.div
              style={{ x: logoX, y: logoY }}
              className="relative w-[96vw] sm:w-[98vw] lg:w-[102vw] max-w-[1580px] aspect-[3.2/1] scale-x-[1.52] scale-y-[2.85] sm:scale-y-[1.2] lg:scale-x-[1.12] lg:scale-y-100 origin-center"
            >
              <Image
                src={archedLogoImg}
                alt="Bagheera Delhi"
                fill
                priority
                className="object-contain"
                sizes="115vw"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Parallax Confetti Layer (Near — faster cursor drift, layered around girls) */}
        <motion.div
          style={{ x: confettiNearX, y: confettiNearY }}
          className="absolute inset-0 z-[25] pointer-events-none"
        >
          {heroConfetti
            .filter((c) => c.depth === "near")
            .map((c, idx) => (
              <span
                key={`near-${idx}`}
                data-confetti="near"
                className="absolute rounded-[1px] opacity-85 will-change-transform"
                style={{
                  top: c.top,
                  left: c.left,
                  right: c.right,
                  width: `${c.w}px`,
                  height: `${c.h}px`,
                  backgroundColor: c.color,
                  transform: `rotate(${c.rot}deg)`,
                }}
              />
            ))}
        </motion.div>

        {/* GSAP Final (#2 Evolved): Couture Burgundy Satin Ribbon 360° Wrap -> Marquee */}
        <HeroGsapCoutureRibbon
          heroRef={heroRef}
          mobilePinRef={mobilePinRef}
          isLoaded={isLoaded}
          ribbonOverride={editMode ? activeTune.ribbon : undefined}
          showRibbonHandles={editMode && activeLayer === "ribbon"}
          onRibbonChange={(nextRibbon) =>
            setActiveTune({ ...activeTune, ribbon: nextRibbon })
          }
        />

        {/* Mobile-Only Editorial Tagline + CTA (Cleanly tucked under navbar, zero overlap with flute/heads) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.55, delay: 0.42 }}
          onPointerDown={(e) => startDrag("cta", e)}
          onPointerMove={onDragMove}
          onPointerUp={endDrag}
          style={
            editMode
              ? {
                  transform: `translate(${activeTune.ctaX}px, ${activeTune.ctaY}px) scale(${activeTune.ctaScale})`,
                  pointerEvents: activeLayer === "ribbon" ? "none" : "auto",
                  cursor: activeLayer === "ribbon" ? "default" : "grab",
                  touchAction: activeLayer === "ribbon" ? "auto" : "none",
                }
              : undefined
          }
          className={`lg:hidden absolute top-[9.5svh] sm:top-[10.5svh] inset-x-0 z-30 flex flex-col items-center text-center px-6 ${
            editMode && activeLayer === "cta" ? "outline-2 outline-dashed outline-[#9A0500]" : ""
          }`}
        >
          <p className="font-display text-xs sm:text-sm font-semibold text-[#252525] leading-snug mb-2 whitespace-nowrap">
            Hudson Lane&apos;s go-to hangout spot.
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full bg-[#9A0500] hover:bg-[#252525] text-white px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all shadow-[0_8px_22px_rgba(154,5,0,0.28)]"
          >
            Explore Menu
            <ArrowRight size={13} />
          </Link>
        </motion.div>

        {/* Centerpiece: Glamorous Trio Cutout (Mobile: ~7% tucked behind marquee bar, stretched taller upward) */}
        <div
          data-hero-trio
          onPointerDown={(e) => startDrag("girls", e)}
          onPointerMove={onDragMove}
          onPointerUp={endDrag}
          style={
            editMode
              ? {
                  transform: `translate(${activeTune.girlsX}px, ${activeTune.girlsY}px) scale(${activeTune.girlsScale * activeTune.girlsScaleX}, ${activeTune.girlsScale * activeTune.girlsScaleY})`,
                  pointerEvents: activeLayer === "ribbon" ? "none" : "auto",
                  cursor: activeLayer === "ribbon" ? "default" : "grab",
                  touchAction: activeLayer === "ribbon" ? "auto" : "none",
                }
              : undefined
          }
          className={`absolute bottom-[33px] lg:bottom-0 -translate-x-[7px] lg:translate-x-0 inset-x-0 z-20 pointer-events-none flex justify-center items-end origin-bottom will-change-transform ${
            editMode && activeLayer === "girls" ? "outline-2 outline-dashed outline-[#C9A24B]" : ""
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 110 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 110 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-[132vw] sm:w-[104vw] lg:w-[78vw] max-w-[1320px] h-[50svh] sm:h-[62svh] lg:h-[calc(100svh-96px)] shrink-0 origin-bottom scale-x-[1.02] scale-y-[1.20] lg:scale-x-100 lg:scale-y-100"
          >
            <Image
              src={heroTrioImg}
              alt="Bagheera Delhi Nightlife Crew"
              fill
              priority
              className="object-contain object-bottom"
              sizes="(max-width: 768px) 132vw, 78vw"
            />
          </motion.div>
        </div>

        {/* Mobile Marquee Floor (Pinned inside hero bottom at ~75% of screen so girls stand flush on it) */}
        <div className="lg:hidden absolute bottom-0 inset-x-0 z-30 bg-[#4A0808] text-[#F3EAD9] py-3 overflow-hidden border-y border-[#C9A24B]/25">
          <div className="flex w-max whitespace-nowrap animate-marquee">
            {[...Array(2)].map((_, loopIdx) => (
              <div
                key={loopIdx}
                className="flex items-center gap-8 px-4 font-display text-xs font-semibold tracking-[0.2em] uppercase shrink-0"
              >
                <span>Main Characters Only. Extras Wait Outside.</span>
                <span className="text-[#C9A24B]">✦</span>
                <span>Your Ex Wishes They Got Invited</span>
                <span className="text-[#C9A24B]">✦</span>
                <span>Bunked Lectures &amp; Birthday Scenes</span>
                <span className="text-[#C9A24B]">✦</span>
                <span>Not A Café. A Crime Scene Of Calories.</span>
                <span className="text-[#C9A24B]">✦</span>
                <span>Hudson Lane&apos;s OG Hangout Spot</span>
                <span className="text-[#C9A24B]">✦</span>
                <span>Our Playlist Has Better Taste Than Your Crush</span>
                <span className="text-[#C9A24B]">✦</span>
                <span>Warning: Attendance Drops After One Visit</span>
                <span className="text-[#C9A24B]">✦</span>
                <span>Live DJ &amp; Party Nights</span>
                <span className="text-[#C9A24B]">✦</span>
                <span>Gossip Hits Harder Over Our Fries</span>
                <span className="text-[#C9A24B]">✦</span>
                <span>The Group Chat Finally Made It Here</span>
                <span className="text-[#C9A24B]">✦</span>
                <span>Open Till 1 AM — Sleep Is Optional.</span>
                <span className="text-[#C9A24B]">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Corner Callouts (Desktop only for left CTA so mobile stays ultra-clean) */}
        <div className="container absolute bottom-0 inset-x-0 z-30 pointer-events-none hidden lg:block">
          <div className="flex items-end justify-between gap-4">
            {/* Left Editorial Copy + Single Primary CTA */}
            <motion.div
              data-hero-left
              initial={{ opacity: 0, x: -20 }}
              animate={isLoaded ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="pb-12 sm:pb-10 lg:pb-10 text-left relative z-30 pointer-events-auto"
            >
              <div className="w-7 h-[2px] bg-[#9A0500] mb-3" />
              <p className="font-display text-[13px] sm:text-sm font-semibold text-white bg-[#1A0A0A]/50 backdrop-blur-[3px] px-3 py-1.5 rounded-xl lg:bg-transparent lg:backdrop-blur-none lg:p-0 lg:rounded-none lg:text-[#252525] leading-snug mb-3.5 max-w-[190px]">
                Hudson Lane&apos;s go-to hangout spot.
              </p>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#9A0500] hover:bg-[#252525] text-white px-5 py-2.5 sm:px-6 sm:py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-all shadow-[0_8px_22px_rgba(154,5,0,0.28)]"
              >
                Explore Menu
                <ArrowRight size={14} />
              </Link>
            </motion.div>

            {/* Right Editorial Tags (2 compact lines, clear of gold dress & floating buttons) */}
            <motion.div
              data-hero-right
              initial={{ opacity: 0, x: 20 }}
              animate={isLoaded ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.55, delay: 0.48 }}
              className="pb-8 lg:pb-10 lg:pr-16 xl:pr-20 text-right hidden lg:block relative z-30 pointer-events-auto"
            >
              <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#252525] leading-relaxed whitespace-nowrap">
                Food <span className="text-[#9A0500] mx-1">·</span> Drinks
                <br />
                Sheesha <span className="text-[#9A0500] mx-1">·</span> Vibes
              </p>
              <p className="text-[11px] font-medium tracking-[0.06em] text-[#252525]/65 mt-2 whitespace-nowrap">
                Open daily, 11 AM – 1 AM
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visual Hero Tuner Overlay (?edit=hero only) */}
      {editMode && (
        <HeroVisualEditor
          activeLayer={activeLayer}
          setActiveLayer={setActiveLayer}
          values={activeTune}
          onChange={setActiveTune}
          onReset={resetActiveTune}
          modeLabel={isMobileViewport ? "Mobile" : "Desktop"}
        />
      )}

      {/* ── 2. HIGH-ENERGY MARQUEE TICKER (Desktop — mobile renders pinned inside hero floor) ── */}
      <div className="hidden lg:block bg-[#4A0808] text-[#F3EAD9] py-3.5 overflow-hidden border-y border-[#C9A24B]/25">
        <div className="flex w-max whitespace-nowrap animate-marquee">
          {[...Array(2)].map((_, loopIdx) => (
            <div
              key={loopIdx}
              className="flex items-center gap-8 px-4 font-display text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase shrink-0"
            >
              <span>Main Characters Only. Extras Wait Outside.</span>
              <span className="text-[#C9A24B]">✦</span>
              <span>Your Ex Wishes They Got Invited</span>
              <span className="text-[#C9A24B]">✦</span>
              <span>Bunked Lectures &amp; Birthday Scenes</span>
              <span className="text-[#C9A24B]">✦</span>
              <span>Not A Café. A Crime Scene Of Calories.</span>
              <span className="text-[#C9A24B]">✦</span>
              <span>Hudson Lane&apos;s OG Hangout Spot</span>
              <span className="text-[#C9A24B]">✦</span>
              <span>Our Playlist Has Better Taste Than Your Crush</span>
              <span className="text-[#C9A24B]">✦</span>
              <span>Warning: Attendance Drops After One Visit</span>
              <span className="text-[#C9A24B]">✦</span>
              <span>Live DJ &amp; Party Nights</span>
              <span className="text-[#C9A24B]">✦</span>
              <span>Gossip Hits Harder Over Our Fries</span>
              <span className="text-[#C9A24B]">✦</span>
              <span>The Group Chat Finally Made It Here</span>
              <span className="text-[#C9A24B]">✦</span>
              <span>Open Till 1 AM — Sleep Is Optional.</span>
              <span className="text-[#C9A24B]">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── 3. BOLD EDITORIAL STATEMENT (WARM PARCHMENT) ── */}
      <section className="pt-7 pb-16 md:py-28 bg-parchment">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-4xl">
              <p className="font-serif italic text-2xl sm:text-3xl text-[#4A0808]/80 mb-4">
                Sirf ek aur café nahi —
              </p>
              <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-[1.08] tracking-[-0.025em] text-[#252525]">
                Friends, crazy food, aur{" "}
                <span className="text-[#9A0500]">full party mood</span> — ek hi jagah.
              </h2>
              <p className="text-[#252525]/75 text-base sm:text-lg max-w-2xl mt-6 leading-relaxed">
                Lecture bunk karne ke baad loaded fries chahiye ho ya Friday night DJ beats pe squad ke saath vibe karna ho — Bagheera is where Hudson Lane actually comes alive.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
      </div>

      {/* ── 4. EDITORIAL INTERACTIVE MENU SPOTLIGHT ("BHOOK LAGI HAI?") ── */}
      <section className="pb-20 md:pb-28 bg-parchment relative overflow-hidden">
        <div className="container">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12 pb-6 border-b border-[#4A0808]/15">
              <div>
                <p className="font-serif italic text-xl md:text-2xl text-[#4A0808]/80 mb-1">
                  Crowd favourites
                </p>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#252525] tracking-[-0.025em] leading-none">
                  Bhook Lagi Hai?
                </h2>
              </div>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#252525] border-b-2 border-[#9A0500] pb-1 hover:text-[#9A0500] transition-colors w-fit"
              >
                Full Menu <ArrowUpRight size={15} />
              </Link>
            </div>
          </ScrollReveal>

          {/* Mobile/Tablet: GSAP Scroll-Driven Dish Accordion (image directly below each title) */}
          <MobileMenuScroll items={menuHighlights} />

          {/* Desktop: Existing Side-by-Side Hover Dissolve Stage */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Clean Interactive Typographic Menu Index (No Boxy Cards) */}
            <div className="lg:col-span-6 relative">
              {/* Faint editorial Bodoni watermark number */}
              <span
                aria-hidden
                className="hidden lg:block absolute -top-12 -left-4 font-poster font-black text-[11rem] leading-none text-[#4A0808]/[0.05] select-none pointer-events-none"
              >
                {menuHighlights[activeDish].num}
              </span>

              <div className="relative z-10 divide-y divide-[#4A0808]/15 border-b border-[#4A0808]/15">
                {menuHighlights.map((item, idx) => {
                  const isActive = activeDish === idx;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onMouseEnter={() => setActiveDish(idx)}
                      onClick={() => setActiveDish(idx)}
                      className="w-full text-left py-5 sm:py-6 flex items-start justify-between gap-4 group transition-all"
                    >
                      <div className="flex items-start gap-4 sm:gap-5">
                        <span
                          className={`font-serif italic text-lg sm:text-xl mt-0.5 transition-colors ${
                            isActive ? "text-[#9A0500]" : "text-[#4A0808]/40 group-hover:text-[#4A0808]/80"
                          }`}
                        >
                          {item.num}
                        </span>
                        <div>
                          <h3
                            className={`font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-[-0.02em] transition-all duration-200 ${
                              isActive
                                ? "text-[#9A0500] translate-x-1"
                                : "text-[#252525] group-hover:text-[#4A0808]"
                            }`}
                          >
                            {item.name}
                          </h3>
                          <p
                            className={`text-xs sm:text-sm mt-1.5 leading-relaxed max-w-sm transition-colors ${
                              isActive ? "text-[#252525]/85" : "text-[#252525]/55"
                            }`}
                          >
                            {item.desc}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center shrink-0 pt-1">
                        <ArrowRight
                          size={18}
                          className={`transition-all duration-200 ${
                            isActive
                              ? "text-[#9A0500] translate-x-0 opacity-100"
                              : "text-[#252525]/30 -translate-x-1 opacity-0 group-hover:opacity-70 group-hover:translate-x-0"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex items-center justify-between text-xs text-[#252525]/60">
                <span>Hover or tap a dish to preview</span>
                <Link
                  href="/menu"
                  className="font-bold uppercase tracking-wider text-[#9A0500] hover:text-[#4A0808] transition-colors"
                >
                  Explore 60+ Dishes →
                </Link>
              </div>
            </div>

            {/* Right: Large Editorial Photo Stage (All stacked for smooth dissolve, zero white flash) */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full rounded-[2rem] overflow-hidden border border-[#4A0808]/15 bg-[#252525] shadow-[0_24px_60px_rgba(74,8,8,0.16)]">
                {menuHighlights.map((item, idx) => {
                  const isActive = activeDish === idx;
                  return (
                    <motion.div
                      key={item.name}
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        scale: isActive ? 1 : 1.03,
                      }}
                      transition={{ duration: 0.48, ease: "easeInOut" }}
                      className="absolute inset-0"
                      style={{ zIndex: isActive ? 2 : 1 }}
                    >
                      <Image
                        src={item.img}
                        alt={item.name}
                        fill
                        loading="lazy"
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </motion.div>
                  );
                })}

                {/* Subtle bottom gradient for dish title & CTA */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 pt-20 bg-gradient-to-t from-[#1A1210]/85 via-[#1A1210]/35 to-transparent flex items-end justify-between gap-4 z-10">
                  <div>
                    <span className="inline-block -rotate-2 bg-[#F3EAD9] text-[#4A0808] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2 shadow">
                      {menuHighlights[activeDish].tag}
                    </span>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                      {menuHighlights[activeDish].name}
                    </p>
                  </div>
                  <Link
                    href="/menu"
                    className="w-11 h-11 rounded-full bg-[#9A0500] hover:bg-[#F3EAD9] text-white hover:text-[#252525] flex items-center justify-center transition-colors shrink-0 shadow-lg"
                    aria-label="Open full menu"
                  >
                    <ArrowUpRight size={20} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. WAVY TRANSITION INTO DARK BURGUNDY NIGHTLIFE & PARTY SECTION ── */}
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

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-5">
                <ScrollReveal>
                  <span className="inline-block -rotate-2 bg-white text-[#9A0500] font-extrabold text-[11px] uppercase tracking-widest px-3.5 py-1 rounded-full mb-5 shadow-md">
                    Parties • Birthdays • Farewell
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.025em] text-white mb-5">
                    Campus Se Sidha Bagheera.
                  </h2>
                  <p className="text-[#E5E5E5]/85 text-sm sm:text-base leading-relaxed mb-8">
                    Birthday bash ho, fresher&apos;s after-party, ya bas random Friday night — DJ floor, group combos, aur poora Hudson Lane energy yahin milega.
                  </p>
                  <a
                    href={BUSINESS_CONFIG.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-white text-[#252525] hover:bg-[#9A0500] hover:text-white px-7 py-4 text-sm font-bold uppercase tracking-wider transition-all shadow-2xl"
                  >
                    <MessageCircle size={18} />
                    Book Party on WhatsApp
                  </a>
                </ScrollReveal>
              </div>

              {/* Right Real Nightlife Bento Collage */}
              <div className="lg:col-span-7">
                <ScrollReveal delay={0.1}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative h-56 sm:h-72 rounded-3xl overflow-hidden border border-white/15">
                      <Image
                        src={vibeNeonBarImg}
                        alt="Bagheera Neon Bar & Cafe"
                        fill
                        loading="lazy"
                        className="object-cover"
                        sizes="(max-width: 1024px) 50vw, 30vw"
                      />
                    </div>
                    <div className="relative h-56 sm:h-72 rounded-3xl overflow-hidden border border-white/15 mt-6">
                      <Image
                        src={pizzaImg}
                        alt="Fresh Paneer Tikka Pizza at Bagheera"
                        fill
                        loading="lazy"
                        className="object-cover"
                        sizes="(max-width: 1024px) 50vw, 30vw"
                      />
                    </div>
                    <div className="col-span-2 relative h-48 sm:h-60 rounded-3xl overflow-hidden border border-white/15">
                      <Image
                        src={cloudscapeNightImg}
                        alt="Bagheera Night Vibes"
                        fill
                        loading="lazy"
                        className="object-cover object-[50%_18%]"
                        sizes="(max-width: 1024px) 100vw, 55vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#252525]/80 via-transparent to-transparent flex items-end p-5">
                        <Link
                          href="/gallery"
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-white hover:underline"
                        >
                          See All Vibe Photos <ArrowUpRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            {/* Live Reels Row (All 3 Videos With Audio Toggle) */}
            <div className="mt-14 md:mt-20">
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <p className="font-serif italic text-lg text-[#C9A24B]">
                    Inside Bagheera
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.02em]">
                    Watch The Vibe Live
                  </h3>
                </div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#F3EAD9]/65 hidden sm:inline">
                  Tap speaker icon for music
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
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
        </section>

        {/* Bottom Wave back to Warm Parchment */}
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

      {/* ── 5B. "THE GROUP CHAT" SPOTLIGHT CALLOUT ── */}
      <section className="pt-16 md:pt-20 bg-parchment">
        <div className="container max-w-4xl">
          <ScrollReveal>
            <div className="relative rounded-[2rem] bg-[#4A0808] text-[#F3EAD9] border-2 border-[#252525] shadow-[8px_8px_0px_#252525] px-6 py-10 sm:px-10 sm:py-12 text-center overflow-hidden">
              <div
                className="absolute inset-0 pointer-events-none opacity-50"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(-45deg, rgba(201,162,75,0.09) 0px, rgba(201,162,75,0.09) 2px, transparent 2px, transparent 20px)",
                }}
              />
              <div className="relative z-10">
                <span className="inline-block -rotate-2 bg-[#C9A24B] text-[#252525] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full border border-[#252525] mb-4 shadow-[2px_2px_0px_#252525]">
                  Rare Event Alert
                </span>
                <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-[-0.03em] leading-[1.04]">
                  The Group Chat{" "}
                  <span className="text-[#C9A24B]">Finally</span> Made It Here.
                </h2>
                <p className="text-[#F3EAD9]/80 text-sm sm:text-base max-w-xl mx-auto mt-4 leading-relaxed">
                  Weeks of &ldquo;milte hain bro&rdquo; ended right here on the 3rd floor, Hudson Lane. Now don&apos;t fumble the table.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 6. QUICK 3-STEP BOOKING FORM ── */}
      <section className="pt-20 md:pt-24 bg-parchment">
        <div className="container max-w-xl">
          <ScrollReveal>
            <div className="text-center mb-8 md:mb-10">
              <p className="font-serif italic text-xl md:text-2xl text-[#4A0808]/80 mb-1.5">
                3 clicks &amp; done
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#252525] tracking-[-0.025em]">
                Table Lock Karo.
              </h2>
            </div>
            <QuickBookingForm />
          </ScrollReveal>
        </div>
      </section>

      {/* ── 7. CLEAN LOCATION & RESERVATION SECTION (WARM PARCHMENT) ── */}
      <section className="py-20 md:py-24 bg-parchment">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A0500]">
                  Find Us
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#252525] mt-2 tracking-[-0.025em] leading-[1.08]">
                  Aa Jao Bhai, Location Set Hai.
                </h2>

                <div className="space-y-4 pt-6 border-t border-[#4A0808]/15 mt-6">
                  <a
                    href={BUSINESS_CONFIG.maps.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 text-[#252525]/85 hover:text-[#9A0500] transition-colors"
                  >
                    <MapPin size={19} className="text-[#9A0500] shrink-0 mt-0.5" />
                    <span className="text-sm leading-relaxed">
                      {BUSINESS_CONFIG.address.full}
                    </span>
                  </a>
                  <a
                    href={`tel:${BUSINESS_CONFIG.contact.phone}`}
                    className="flex items-center gap-3.5 text-[#252525]/85 hover:text-[#9A0500] transition-colors"
                  >
                    <Phone size={18} className="text-[#9A0500] shrink-0" />
                    <span className="text-sm font-bold">
                      {BUSINESS_CONFIG.contact.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={BUSINESS_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 text-[#252525]/85 hover:text-[#9A0500] transition-colors"
                  >
                    <Instagram size={18} className="text-[#9A0500] shrink-0" />
                    <span className="text-sm font-bold">@bagheera_delhi</span>
                  </a>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7 relative w-full">
              <iframe
                src={BUSINESS_CONFIG.maps.embed}
                width="400"
                height="300"
                className="w-full h-[320px] sm:h-[360px] md:h-[400px] rounded-3xl border border-[#4A0808]/15 bg-[#FAF5EB] shadow-[0_20px_50px_rgba(74,8,8,0.12)] block"
                style={{ width: "100%", minWidth: "100%", minHeight: "320px", border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Bagheera Delhi Location Map"
              />
              <a
                href={BUSINESS_CONFIG.maps.link}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#4A0808] hover:bg-[#9A0500] text-[#F3EAD9] text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 shadow-lg transition-colors"
              >
                <MapPin size={13} /> Open in Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
