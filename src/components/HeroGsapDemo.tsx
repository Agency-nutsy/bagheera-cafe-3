"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface HeroGsapDemoProps {
  heroRef: React.RefObject<HTMLElement | null>;
  mobilePinRef?: React.RefObject<HTMLDivElement | null>;
  isLoaded?: boolean;
}

type Pt = { x: number; y: number };

function continueTangent(prevP2: Pt, joint: Pt, scale = 1): Pt {
  return {
    x: joint.x + (joint.x - prevP2.x) * scale,
    y: joint.y + (joint.y - prevP2.y) * scale,
  };
}

function buildCubicRibbon(
  p0: Pt,
  p1: Pt,
  p2: Pt,
  p3: Pt,
  maxWidth: number,
  minWidth: number,
  taperStart = true,
  taperEnd = true,
  steps = 56
): { fillPath: string; centerPath: string } {
  const upper: string[] = [];
  const lower: string[] = [];
  const center: string[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;

    const x =
      mt * mt * mt * p0.x +
      3 * mt * mt * t * p1.x +
      3 * mt * t * t * p2.x +
      t * t * t * p3.x;
    const y =
      mt * mt * mt * p0.y +
      3 * mt * mt * t * p1.y +
      3 * mt * t * t * p2.y +
      t * t * t * p3.y;

    const dx =
      3 * mt * mt * (p1.x - p0.x) +
      6 * mt * t * (p2.x - p1.x) +
      3 * t * t * (p3.x - p2.x);
    const dy =
      3 * mt * mt * (p1.y - p0.y) +
      6 * mt * t * (p2.y - p1.y) +
      3 * t * t * (p3.y - p2.y);

    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    let profile = 1;
    if (taperStart && taperEnd) {
      profile = Math.sin(t * Math.PI);
    } else if (taperStart) {
      profile = Math.sin(t * Math.PI * 0.5);
    } else if (taperEnd) {
      profile = Math.cos(t * Math.PI * 0.5);
    }

    const halfW =
      (minWidth + (maxWidth - minWidth) * Math.pow(Math.max(0, profile), 0.72)) / 2;

    upper.push(`${i === 0 ? "M" : "L"} ${(x + nx * halfW).toFixed(2)} ${(y + ny * halfW).toFixed(2)}`);
    lower.unshift(`L ${(x - nx * halfW).toFixed(2)} ${(y - ny * halfW).toFixed(2)}`);
    center.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }

  return {
    fillPath: `${upper.join(" ")} ${lower.join(" ")} Z`,
    centerPath: center.join(" "),
  };
}

// ── DESKTOP PATHS (1440 x 900) ──
// 1. BACK_1: Left of raised arm -> arches smoothly behind heads -> right girl's neck
const D_B1_P0: Pt = { x: 265, y: 292 };
const D_B1_P1: Pt = { x: 465, y: 205 };
const D_B1_P2: Pt = { x: 965, y: 245 };
const D_B1_P3: Pt = { x: 996, y: 368 };

// 2. FRONT_1: Comes cleanly from right girl's neck -> sweeps across chest -> wraps outside golden bag
const D_F1_P0: Pt = D_B1_P3;
const D_F1_P1: Pt = continueTangent(D_B1_P2, D_B1_P3, 0.85);
const D_F1_P2: Pt = { x: 350, y: 468 };
const D_F1_P3: Pt = { x: 318, y: 580 };

const D_B2_P0: Pt = D_F1_P3;
const D_B2_P1: Pt = continueTangent(D_F1_P2, D_F1_P3, 0.85);
const D_B2_P2: Pt = { x: 1095, y: 455 };
const D_B2_P3: Pt = { x: 1072, y: 535 };

const D_F2_P0: Pt = D_B2_P3;
const D_F2_P1: Pt = continueTangent(D_B2_P2, D_B2_P3, 0.9);
const D_F2_P2: Pt = { x: 870, y: 715 };
const D_F2_P3: Pt = { x: 720, y: 908 };

const DESKTOP_SEGMENTS = {
  viewBox: "0 0 1440 900",
  backMaskW: 36,
  frontMaskW: 40,
  back1: buildCubicRibbon(D_B1_P0, D_B1_P1, D_B1_P2, D_B1_P3, 12, 2.2, true, true),
  front1: buildCubicRibbon(D_F1_P0, D_F1_P1, D_F1_P2, D_F1_P3, 13.5, 2.2, true, true),
  back2: buildCubicRibbon(D_B2_P0, D_B2_P1, D_B2_P2, D_B2_P3, 12, 2.2, true, true),
  front2: buildCubicRibbon(D_F2_P0, D_F2_P1, D_F2_P2, D_F2_P3, 13.5, 2.2, true, false),
};

// ── MOBILE PORTRAIT PATHS (420 x 840) — Smooth turn at right girl's neck, pours into marquee at y~785 ──
const M_B1_P0: Pt = { x: 42, y: 295 };
const M_B1_P1: Pt = { x: 165, y: 350 };
const M_B1_P2: Pt = { x: 375, y: 445 };
const M_B1_P3: Pt = { x: 365, y: 535 };

const M_F1_P0: Pt = M_B1_P3;
const M_F1_P1: Pt = continueTangent(M_B1_P2, M_B1_P3, 0.35);
const M_F1_P2: Pt = { x: 110, y: 565 };
const M_F1_P3: Pt = { x: 40, y: 605 };

const M_B2_P0: Pt = M_F1_P3;
const M_B2_P1: Pt = continueTangent(M_F1_P2, M_F1_P3, 0.55);
const M_B2_P2: Pt = { x: 385, y: 625 };
const M_B2_P3: Pt = { x: 374, y: 665 };

const M_F2_P0: Pt = M_B2_P3;
const M_F2_P1: Pt = continueTangent(M_B2_P2, M_B2_P3, 0.65);
const M_F2_P2: Pt = { x: 265, y: 730 };
const M_F2_P3: Pt = { x: 210, y: 790 };

const MOBILE_SEGMENTS = {
  viewBox: "0 0 420 840",
  backMaskW: 20,
  frontMaskW: 22,
  back1: buildCubicRibbon(M_B1_P0, M_B1_P1, M_B1_P2, M_B1_P3, 7.5, 1.5, true, true),
  front1: buildCubicRibbon(M_F1_P0, M_F1_P1, M_F1_P2, M_F1_P3, 8.5, 1.5, true, true),
  back2: buildCubicRibbon(M_B2_P0, M_B2_P1, M_B2_P2, M_B2_P3, 7.5, 1.5, true, true),
  front2: buildCubicRibbon(M_F2_P0, M_F2_P1, M_F2_P2, M_F2_P3, 8.5, 1.5, true, false),
};

export function HeroGsapCoutureRibbon({
  heroRef,
  mobilePinRef,
  isLoaded = true,
}: HeroGsapDemoProps) {
  const [isMobile, setIsMobile] = useState(false);

  const mBack1Ref = useRef<SVGPathElement | null>(null);
  const mFront1Ref = useRef<SVGPathElement | null>(null);
  const mBack2Ref = useRef<SVGPathElement | null>(null);
  const mFront2Ref = useRef<SVGPathElement | null>(null);

  const fBack1Ref = useRef<SVGPathElement | null>(null);
  const fFront1Ref = useRef<SVGPathElement | null>(null);
  const fBack2Ref = useRef<SVGPathElement | null>(null);
  const fFront2Ref = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
    return () => clearTimeout(t);
  }, [isLoaded, isMobile]);

  useEffect(() => {
    const heroEl = heroRef.current;
    const maskPaths = [
      mBack1Ref.current,
      mFront1Ref.current,
      mBack2Ref.current,
      mFront2Ref.current,
    ];
    const fillPaths = [
      fBack1Ref.current,
      fFront1Ref.current,
      fBack2Ref.current,
      fFront2Ref.current,
    ];
    if (!heroEl || maskPaths.some((p) => !p)) return;

    const ctx = gsap.context(() => {
      const logoWrap = heroEl.querySelector<HTMLElement>("[data-hero-logo]");

      maskPaths.forEach((p) => {
        if (!p) return;
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      fillPaths.forEach((f) => {
        if (f) gsap.set(f, { opacity: 0 });
      });

      if (logoWrap) {
        gsap.set(logoWrap, { clipPath: "inset(0% 0% 0% 0%)" });
      }

      const pinTarget =
        isMobile && mobilePinRef?.current ? mobilePinRef.current : heroEl;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinTarget,
          start: "top top",
          end: isMobile ? "+=220" : "+=170%",
          pin: true,
          pinSpacing: true,
          scrub: isMobile ? true : 0.4,
          anticipatePin: 1,
        },
      });

      const lens = maskPaths.map((p) => (p ? p.getTotalLength() : 0));

      if (logoWrap) {
        tl.to(
          logoWrap,
          {
            clipPath: "inset(0% 0% 0% 100%)",
            ease: "steps(13)",
            duration: 0.56,
          },
          0
        );
      }

      // Phase 1: DRAW ON (gapless handoffs at 0.19, 0.36, 0.53, 0.70)
      tl.set(fBack1Ref.current, { opacity: 1 }, 0.02);
      tl.to(mBack1Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.02);

      tl.set(fFront1Ref.current, { opacity: 1 }, 0.19);
      tl.to(mFront1Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.19);

      tl.set(fBack2Ref.current, { opacity: 1 }, 0.36);
      tl.to(mBack2Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.36);

      tl.set(fFront2Ref.current, { opacity: 1 }, 0.53);
      tl.to(mFront2Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.53);

      // Phase 2: DRAW OFF (gapless tail-to-head chain: 0.42 → 0.565 → 0.71 → 0.855 → 1.00)
      tl.to(
        mBack1Ref.current,
        { strokeDashoffset: -lens[0], ease: "none", duration: 0.145 },
        0.42
      );
      tl.set(fBack1Ref.current, { opacity: 0 }, 0.565);

      tl.to(
        mFront1Ref.current,
        { strokeDashoffset: -lens[1], ease: "none", duration: 0.145 },
        0.565
      );
      tl.set(fFront1Ref.current, { opacity: 0 }, 0.71);

      tl.to(
        mBack2Ref.current,
        { strokeDashoffset: -lens[2], ease: "none", duration: 0.145 },
        0.71
      );
      tl.set(fBack2Ref.current, { opacity: 0 }, 0.855);

      tl.to(
        mFront2Ref.current,
        { strokeDashoffset: -lens[3], ease: "none", duration: 0.145 },
        0.855
      );
      tl.set(fFront2Ref.current, { opacity: 0 }, 1.0);
    }, heroEl);

    return () => ctx.revert();
  }, [heroRef, isMobile]);

  const seg = isMobile ? MOBILE_SEGMENTS : DESKTOP_SEGMENTS;

  return (
    <>
      {/* BACK LAYER (z-[14]): Behind the 3 girls */}
      <div className="pointer-events-none select-none absolute inset-0 z-[14] overflow-hidden">
        <svg
          viewBox={seg.viewBox}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio={isMobile ? "xMidYMid meet" : "xMidYMid slice"}
        >
          <defs>
            <mask id="physMaskBack1">
              <path
                ref={mBack1Ref}
                d={seg.back1.centerPath}
                stroke="white"
                strokeWidth={seg.backMaskW}
                strokeLinecap="butt"
                fill="none"
              />
            </mask>
            <mask id="physMaskBack2">
              <path
                ref={mBack2Ref}
                d={seg.back2.centerPath}
                stroke="white"
                strokeWidth={seg.backMaskW}
                strokeLinecap="butt"
                fill="none"
              />
            </mask>
          </defs>

          <path ref={fBack1Ref} d={seg.back1.fillPath} fill="#4A0808" mask="url(#physMaskBack1)" opacity="0" />
          <path ref={fBack2Ref} d={seg.back2.fillPath} fill="#4A0808" mask="url(#physMaskBack2)" opacity="0" />
        </svg>
      </div>

      {/* FRONT LAYER (z-[23]): In front of the 3 girls */}
      <div className="pointer-events-none select-none absolute inset-0 z-[23] overflow-hidden">
        <svg
          viewBox={seg.viewBox}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio={isMobile ? "xMidYMid meet" : "xMidYMid slice"}
        >
          <defs>
            <mask id="physMaskFront1">
              <path
                ref={mFront1Ref}
                d={seg.front1.centerPath}
                stroke="white"
                strokeWidth={seg.frontMaskW}
                strokeLinecap="butt"
                fill="none"
              />
            </mask>
            <mask id="physMaskFront2">
              <path
                ref={mFront2Ref}
                d={seg.front2.centerPath}
                stroke="white"
                strokeWidth={seg.frontMaskW}
                strokeLinecap="butt"
                fill="none"
              />
            </mask>
          </defs>

          <path ref={fFront1Ref} d={seg.front1.fillPath} fill="#4A0808" mask="url(#physMaskFront1)" opacity="0" />
          <path ref={fFront2Ref} d={seg.front2.fillPath} fill="#4A0808" mask="url(#physMaskFront2)" opacity="0" />
        </svg>
      </div>
    </>
  );
}
