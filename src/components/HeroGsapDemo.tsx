"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface HeroGsapDemoProps {
  heroRef: React.RefObject<HTMLElement | null>;
  isLoaded?: boolean;
}

type Pt = { x: number; y: number };

/**
 * Guarantees exact C1 tangent continuity between consecutive Bézier curves
 * so every turn follows real 3D silk-ribbon physics (zero kinks or corners).
 */
function continueTangent(prevP2: Pt, joint: Pt, scale = 1): Pt {
  return {
    x: joint.x + (joint.x - prevP2.x) * scale,
    y: joint.y + (joint.y - prevP2.y) * scale,
  };
}

/**
 * Renders a cubic Bézier curve as a smooth variable-width solid silk ribbon:
 * - Broad across the flat front/back sweeps
 * - Pinches smoothly edge-on at the left & right wrap turns
 */
function buildCubicRibbon(
  p0: Pt,
  p1: Pt,
  p2: Pt,
  p3: Pt,
  maxWidth: number,
  minWidth: number,
  taperStart = true,
  taperEnd = true,
  steps = 64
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

// ── Exact C1-Continuous 3D Physics Path (1440 x 900) ──

// 1. BACK_1: Left of raised arm -> arches smoothly behind heads -> right of laughing girl
const B1_P0: Pt = { x: 265, y: 292 };
const B1_P1: Pt = { x: 465, y: 205 };
const B1_P2: Pt = { x: 960, y: 215 };
const B1_P3: Pt = { x: 992, y: 318 };

// 2. FRONT_1: Exact tangent handoff -> sweeps smoothly across neck/chest -> wraps outside the golden bag
const F1_P0: Pt = B1_P3;
const F1_P1: Pt = continueTangent(B1_P2, B1_P3, 0.88);
const F1_P2: Pt = { x: 350, y: 460 };
const F1_P3: Pt = { x: 318, y: 580 };

// 3. BACK_2: Exact tangent handoff -> loops smoothly behind golden bag & all 3 girls -> exits right by her glass
const B2_P0: Pt = F1_P3;
const B2_P1: Pt = continueTangent(F1_P2, F1_P3, 0.85);
const B2_P2: Pt = { x: 1095, y: 455 };
const B2_P3: Pt = { x: 1072, y: 535 };

// 4. FRONT_2: Exact tangent handoff -> sweeps across right side of gold dress -> lands cleanly at bottom center (720, 908)
const F2_P0: Pt = B2_P3;
const F2_P1: Pt = continueTangent(B2_P2, B2_P3, 0.9);
const F2_P2: Pt = { x: 870, y: 715 };
const F2_P3: Pt = { x: 720, y: 908 };

const BACK_1 = buildCubicRibbon(B1_P0, B1_P1, B1_P2, B1_P3, 12, 2.2, true, true);
const FRONT_1 = buildCubicRibbon(F1_P0, F1_P1, F1_P2, F1_P3, 13.5, 2.2, true, true);
const BACK_2 = buildCubicRibbon(B2_P0, B2_P1, B2_P2, B2_P3, 12, 2.2, true, true);
const FRONT_2 = buildCubicRibbon(F2_P0, F2_P1, F2_P2, F2_P3, 13.5, 2.2, true, false);

/**
 * GSAP Flowing Silk Ribbon (C1 Physics-Continuous, Ends at Exact Bottom Center):
 * - Solid uniform #4A0808 burgundy color
 * - Strips the arched BAGHEERA DELHI logo letter-by-letter left -> right
 * - Wraps behind heads -> across chest -> around golden bag -> behind trio ->
 *   sweeps forward smoothly into the exact bottom center where the marquee meets it.
 * - No artificial bottom fill bar — scrolling naturally reveals the real marquee.
 */
export function HeroGsapCoutureRibbon({ heroRef, isLoaded = true }: HeroGsapDemoProps) {
  const mBack1Ref = useRef<SVGPathElement | null>(null);
  const mFront1Ref = useRef<SVGPathElement | null>(null);
  const mBack2Ref = useRef<SVGPathElement | null>(null);
  const mFront2Ref = useRef<SVGPathElement | null>(null);

  const fBack1Ref = useRef<SVGPathElement | null>(null);
  const fFront1Ref = useRef<SVGPathElement | null>(null);
  const fBack2Ref = useRef<SVGPathElement | null>(null);
  const fFront2Ref = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    if (!isLoaded) return;
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
    return () => clearTimeout(t);
  }, [isLoaded]);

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

    const mm = gsap.matchMedia();

    const buildTimeline = (endDistance: string) => {
      const ctx = gsap.context(() => {
        const logoWrap = heroEl.querySelector<HTMLElement>("[data-hero-logo]");

        maskPaths.forEach((p) => {
          if (!p) return;
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });

        // Keep every ribbon segment 100% invisible until its exact draw phase begins
        fillPaths.forEach((f) => {
          if (f) gsap.set(f, { opacity: 0 });
        });

        if (logoWrap) {
          gsap.set(logoWrap, { clipPath: "inset(0% 0% 0% 0%)" });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: endDistance,
            pin: true,
            pinSpacing: true,
            scrub: 0.4,
            anticipatePin: 1,
          },
        });

        const lens = maskPaths.map((p) => (p ? p.getTotalLength() : 0));

        // Letter-by-letter unravel of the arched BAGHEERA DELHI logo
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

        // ── Phase 1: DRAW ON (strictly gapless handoffs at 0.19, 0.36, 0.53, 0.70) ──
        tl.set(fBack1Ref.current, { opacity: 1 }, 0.02);
        tl.to(mBack1Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.02);

        tl.set(fFront1Ref.current, { opacity: 1 }, 0.19);
        tl.to(mFront1Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.19);

        tl.set(fBack2Ref.current, { opacity: 1 }, 0.36);
        tl.to(mBack2Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.36);

        tl.set(fFront2Ref.current, { opacity: 1 }, 0.53);
        tl.to(mFront2Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.53);

        // ── Phase 2: DRAW OFF (strictly gapless tail-to-head chain: 0.42 → 0.565 → 0.71 → 0.855 → 1.00) ──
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
    };

    // Desktop & Mobile both run the ribbon (shorter, snappier pin distance on phones)
    mm.add("(min-width: 1024px)", () => buildTimeline("+=170%"));
    mm.add("(max-width: 1023px)", () => buildTimeline("+=120%"));

    return () => mm.revert();
  }, [heroRef]);

  return (
    <>
      {/* BACK LAYER (z-[14]): Behind the 3 girls */}
      <div className="pointer-events-none select-none absolute inset-0 z-[14] overflow-hidden">
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <mask id="physMaskBack1">
              <path
                ref={mBack1Ref}
                d={BACK_1.centerPath}
                stroke="white"
                strokeWidth="36"
                strokeLinecap="butt"
                fill="none"
              />
            </mask>
            <mask id="physMaskBack2">
              <path
                ref={mBack2Ref}
                d={BACK_2.centerPath}
                stroke="white"
                strokeWidth="36"
                strokeLinecap="butt"
                fill="none"
              />
            </mask>
          </defs>

          <path ref={fBack1Ref} d={BACK_1.fillPath} fill="#4A0808" mask="url(#physMaskBack1)" opacity="0" />
          <path ref={fBack2Ref} d={BACK_2.fillPath} fill="#4A0808" mask="url(#physMaskBack2)" opacity="0" />
        </svg>
      </div>

      {/* FRONT LAYER (z-[23]): In front of the 3 girls */}
      <div className="pointer-events-none select-none absolute inset-0 z-[23] overflow-hidden">
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <mask id="physMaskFront1">
              <path
                ref={mFront1Ref}
                d={FRONT_1.centerPath}
                stroke="white"
                strokeWidth="40"
                strokeLinecap="butt"
                fill="none"
              />
            </mask>
            <mask id="physMaskFront2">
              <path
                ref={mFront2Ref}
                d={FRONT_2.centerPath}
                stroke="white"
                strokeWidth="40"
                strokeLinecap="butt"
                fill="none"
              />
            </mask>
          </defs>

          <path ref={fFront1Ref} d={FRONT_1.fillPath} fill="#4A0808" mask="url(#physMaskFront1)" opacity="0" />
          <path ref={fFront2Ref} d={FRONT_2.fillPath} fill="#4A0808" mask="url(#physMaskFront2)" opacity="0" />
        </svg>
      </div>
    </>
  );
}
