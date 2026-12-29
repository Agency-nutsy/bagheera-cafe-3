"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  DEFAULT_DESKTOP_RIBBON,
  DEFAULT_MOBILE_RIBBON,
  type Pt,
  type RibbonTuneState,
} from "@/components/HeroVisualEditor";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface HeroGsapDemoProps {
  heroRef: React.RefObject<HTMLElement | null>;
  mobilePinRef?: React.RefObject<HTMLDivElement | null>;
  isLoaded?: boolean;
  ribbonOverride?: RibbonTuneState;
  showRibbonHandles?: boolean;
  onRibbonChange?: (next: RibbonTuneState) => void;
}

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

type HandleKey =
  | "start"
  | "arch1"
  | "arch2"
  | "rNeck"
  | "chest"
  | "lWaist"
  | "backLoop"
  | "rSide"
  | "dress"
  | "exit";

const HANDLE_LIST: { key: HandleKey; label: string }[] = [
  { key: "start", label: "1 Start" },
  { key: "arch1", label: "2 Arch" },
  { key: "arch2", label: "3 Curve" },
  { key: "rNeck", label: "4 Neck" },
  { key: "chest", label: "5 Chest" },
  { key: "lWaist", label: "6 Waist" },
  { key: "backLoop", label: "7 Back" },
  { key: "rSide", label: "8 Side" },
  { key: "dress", label: "9 Dress" },
  { key: "exit", label: "10 Exit" },
];

export function HeroGsapCoutureRibbon({
  heroRef,
  mobilePinRef,
  isLoaded = true,
  ribbonOverride,
  showRibbonHandles = false,
  onRibbonChange,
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

  const handleSvgRef = useRef<SVGSVGElement | null>(null);
  const dragHandleRef = useRef<HandleKey | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const activePts = ribbonOverride ?? (isMobile ? DEFAULT_MOBILE_RIBBON : DEFAULT_DESKTOP_RIBBON);
  const vbW = isMobile ? 420 : 1440;
  const vbH = isMobile ? 840 : 900;

  const seg = useMemo(() => {
    const minW = isMobile ? 1.5 : 2.2;
    const backMax = Math.max(4, activePts.maxWidth - 1);
    const frontMax = activePts.maxWidth;

    const f1p1 = continueTangent(activePts.arch2, activePts.rNeck, isMobile ? 0.35 : 0.85);
    const b2p1 = continueTangent(activePts.chest, activePts.lWaist, isMobile ? 0.55 : 0.85);
    const f2p1 = continueTangent(activePts.backLoop, activePts.rSide, isMobile ? 0.65 : 0.9);

    return {
      viewBox: `0 0 ${vbW} ${vbH}`,
      backMaskW: isMobile ? 22 : 38,
      frontMaskW: isMobile ? 24 : 42,
      back1: buildCubicRibbon(activePts.start, activePts.arch1, activePts.arch2, activePts.rNeck, backMax, minW, true, true),
      front1: buildCubicRibbon(activePts.rNeck, f1p1, activePts.chest, activePts.lWaist, frontMax, minW, true, true),
      back2: buildCubicRibbon(activePts.lWaist, b2p1, activePts.backLoop, activePts.rSide, backMax, minW, true, true),
      front2: buildCubicRibbon(activePts.rSide, f2p1, activePts.dress, activePts.exit, frontMax, minW, true, false),
    };
  }, [activePts, isMobile, vbW, vbH]);

  useEffect(() => {
    if (!isLoaded) return;
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
    return () => clearTimeout(t);
  }, [isLoaded, isMobile]);

  useEffect(() => {
    if (showRibbonHandles) return; // Pause scroll scrubbing while user is dragging handles
    // Check viewport synchronously so mobile NEVER mounts a temporary pin-spacer (CLS 0.50 fix)
    if (window.matchMedia("(max-width: 1023px)").matches) return;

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
          end: `+=${activePts.scrollEndPx}`,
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

      // Phase 1: DRAW ON
      tl.set(fBack1Ref.current, { opacity: 1 }, 0.02);
      tl.to(mBack1Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.02);

      tl.set(fFront1Ref.current, { opacity: 1 }, 0.19);
      tl.to(mFront1Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.19);

      tl.set(fBack2Ref.current, { opacity: 1 }, 0.36);
      tl.to(mBack2Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.36);

      tl.set(fFront2Ref.current, { opacity: 1 }, 0.53);
      tl.to(mFront2Ref.current, { strokeDashoffset: 0, ease: "none", duration: 0.17 }, 0.53);

      // Phase 2: DRAW OFF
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
  }, [heroRef, mobilePinRef, isMobile, seg, activePts.scrollEndPx, showRibbonHandles]);

  // Mobile phones skip the GSAP ribbon completely for pure 60/120fps native scrolling
  if (isMobile && !showRibbonHandles) {
    return null;
  }

  // Convert screen pointer coordinates into SVG viewBox coordinates
  const clientToSvg = (clientX: number, clientY: number): Pt | null => {
    const svg = handleSvgRef.current;
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const res = pt.matrixTransform(ctm.inverse());
    return { x: Math.round(res.x), y: Math.round(res.y) };
  };

  const onHandlePointerDown = (key: HandleKey, e: React.PointerEvent) => {
    e.stopPropagation();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    dragHandleRef.current = key;
  };

  const onHandlePointerMove = (e: React.PointerEvent) => {
    if (!dragHandleRef.current || !onRibbonChange) return;
    const nextPt = clientToSvg(e.clientX, e.clientY);
    if (!nextPt) return;
    onRibbonChange({
      ...activePts,
      [dragHandleRef.current]: nextPt,
    });
  };

  const onHandlePointerUp = () => {
    dragHandleRef.current = null;
  };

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
          {showRibbonHandles ? (
            <>
              <path d={seg.back1.fillPath} fill="#4A0808" opacity="0.65" />
              <path d={seg.back2.fillPath} fill="#4A0808" opacity="0.65" />
            </>
          ) : (
            <>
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
            </>
          )}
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
          {showRibbonHandles ? (
            <>
              <path d={seg.front1.fillPath} fill="#4A0808" opacity="0.95" />
              <path d={seg.front2.fillPath} fill="#4A0808" opacity="0.95" />
            </>
          ) : (
            <>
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
            </>
          )}
        </svg>
      </div>

      {/* INTERACTIVE RIBBON HANDLE OVERLAY (only when Ribbon tab is active in ?edit=hero) */}
      {showRibbonHandles && (
        <div className="absolute inset-0 z-[40] touch-none">
          <svg
            ref={handleSvgRef}
            viewBox={seg.viewBox}
            className="w-full h-full touch-none"
            preserveAspectRatio={isMobile ? "xMidYMid meet" : "xMidYMid slice"}
          >
            {HANDLE_LIST.map((h) => {
              const pt = activePts[h.key];
              const r = isMobile ? 9 : 16;
              return (
                <g
                  key={h.key}
                  onPointerDown={(e) => onHandlePointerDown(h.key, e)}
                  onPointerMove={onHandlePointerMove}
                  onPointerUp={onHandlePointerUp}
                  style={{ pointerEvents: "auto", cursor: "grab", touchAction: "none" }}
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={r}
                    fill="#C9A24B"
                    stroke="#1A0505"
                    strokeWidth={isMobile ? 2.5 : 4}
                  />
                  <text
                    x={pt.x}
                    y={pt.y - r - 4}
                    textAnchor="middle"
                    fill="#1A0505"
                    fontSize={isMobile ? 10 : 18}
                    fontWeight="700"
                    className="select-none"
                  >
                    {h.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </>
  );
}
