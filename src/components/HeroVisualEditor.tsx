"use client";

import React, { useRef, useState } from "react";
import { Check, Copy, GripHorizontal, Move, RotateCcw, SlidersHorizontal, X } from "lucide-react";

export type Pt = { x: number; y: number };

export interface RibbonTuneState {
  start: Pt;
  arch1: Pt;
  arch2: Pt;
  rNeck: Pt;
  chest: Pt;
  lWaist: Pt;
  backLoop: Pt;
  rSide: Pt;
  dress: Pt;
  exit: Pt;
  maxWidth: number;
  scrollEndPx: number; // used on mobile (e.g. 220px)
}

export const DEFAULT_MOBILE_RIBBON: RibbonTuneState = {
  start: { x: 42, y: 245 },
  arch1: { x: 165, y: 350 },
  arch2: { x: 375, y: 445 },
  rNeck: { x: 365, y: 535 },
  chest: { x: 110, y: 565 },
  lWaist: { x: 40, y: 605 },
  backLoop: { x: 385, y: 625 },
  rSide: { x: 374, y: 665 },
  dress: { x: 265, y: 730 },
  exit: { x: 210, y: 790 },
  maxWidth: 8.5,
  scrollEndPx: 220,
};

export const DEFAULT_DESKTOP_RIBBON: RibbonTuneState = {
  start: { x: 265, y: 292 },
  arch1: { x: 465, y: 205 },
  arch2: { x: 965, y: 245 },
  rNeck: { x: 996, y: 368 },
  chest: { x: 350, y: 468 },
  lWaist: { x: 318, y: 580 },
  backLoop: { x: 1095, y: 455 },
  rSide: { x: 1072, y: 535 },
  dress: { x: 870, y: 715 },
  exit: { x: 720, y: 908 },
  maxWidth: 13.5,
  scrollEndPx: 1400,
};

export interface HeroEditState {
  heroHeightSvh: number;
  logoX: number;
  logoY: number;
  logoScale: number;
  logoScaleX: number;
  logoScaleY: number;
  girlsX: number;
  girlsY: number;
  girlsScale: number;
  girlsScaleX: number;
  girlsScaleY: number;
  ctaX: number;
  ctaY: number;
  ctaScale: number;
  ribbon: RibbonTuneState;
}

export const DEFAULT_MOBILE_HERO: HeroEditState = {
  heroHeightSvh: 75,
  logoX: 0,
  logoY: 0,
  logoScale: 1,
  logoScaleX: 1,
  logoScaleY: 1,
  girlsX: 0,
  girlsY: 0,
  girlsScale: 1,
  girlsScaleX: 1,
  girlsScaleY: 1,
  ctaX: 0,
  ctaY: 0,
  ctaScale: 1,
  ribbon: DEFAULT_MOBILE_RIBBON,
};

export const DEFAULT_DESKTOP_HERO: HeroEditState = {
  heroHeightSvh: 100,
  logoX: 0,
  logoY: 0,
  logoScale: 1,
  logoScaleX: 1,
  logoScaleY: 1,
  girlsX: 0,
  girlsY: 0,
  girlsScale: 1,
  girlsScaleX: 1,
  girlsScaleY: 1,
  ctaX: 0,
  ctaY: 0,
  ctaScale: 1,
  ribbon: DEFAULT_DESKTOP_RIBBON,
};

export type HeroLayerKey = "girls" | "logo" | "cta" | "marquee" | "ribbon";

interface HeroVisualEditorProps {
  activeLayer: HeroLayerKey;
  setActiveLayer: (layer: HeroLayerKey) => void;
  values: HeroEditState;
  onChange: (next: HeroEditState) => void;
  onReset: () => void;
  modeLabel: "Mobile" | "Desktop";
}

function SliderRow({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[11px] font-semibold text-[#F3EAD9]/90">
        <span>{label}</span>
        <span className="font-mono text-[#C9A24B]">
          {Number.isInteger(step) ? value : value.toFixed(2)}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-[#C9A24B] cursor-pointer h-1.5"
      />
    </div>
  );
}

export default function HeroVisualEditor({
  activeLayer,
  setActiveLayer,
  values,
  onChange,
  onReset,
  modeLabel,
}: HeroVisualEditorProps) {
  const [minimized, setMinimized] = useState(false);
  const [copied, setCopied] = useState(false);

  // Movable panel position offset
  const [panelPos, setPanelPos] = useState({ x: 0, y: 0 });
  const dragPanelRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(
    null
  );

  const startPanelDrag = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragPanelRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: panelPos.x,
      origY: panelPos.y,
    };
  };

  const movePanelDrag = (e: React.PointerEvent) => {
    if (!dragPanelRef.current) return;
    setPanelPos({
      x: dragPanelRef.current.origX + (e.clientX - dragPanelRef.current.startX),
      y: dragPanelRef.current.origY + (e.clientY - dragPanelRef.current.startY),
    });
  };

  const endPanelDrag = () => {
    dragPanelRef.current = null;
  };

  const setField = (key: Exclude<keyof HeroEditState, "ribbon">, val: number) => {
    onChange({ ...values, [key]: val });
  };

  const setRibbonField = (key: "maxWidth" | "scrollEndPx", val: number) => {
    onChange({ ...values, ribbon: { ...values.ribbon, [key]: val } });
  };

  const handleCopy = async () => {
    const payload = JSON.stringify({ mode: modeLabel, ...values }, null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        style={{ transform: `translate(${panelPos.x}px, ${panelPos.y}px)` }}
        className="fixed bottom-4 left-4 z-[9998] inline-flex items-center gap-2 rounded-full bg-[#4A0808] text-[#F3EAD9] border-2 border-[#C9A24B] px-4 py-2.5 text-xs font-bold uppercase tracking-wider shadow-2xl"
      >
        <SlidersHorizontal size={14} /> Hero Tuner ({modeLabel})
      </button>
    );
  }

  return (
    <div
      style={{ transform: `translate(${panelPos.x}px, ${panelPos.y}px)` }}
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 sm:w-[345px] z-[9998] rounded-2xl bg-[#1A0505]/95 backdrop-blur-md text-[#F3EAD9] border border-[#C9A24B]/50 shadow-2xl p-3.5 text-xs"
    >
      {/* Draggable Header */}
      <div
        onPointerDown={startPanelDrag}
        onPointerMove={movePanelDrag}
        onPointerUp={endPanelDrag}
        style={{ touchAction: "none" }}
        className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/10 cursor-grab active:cursor-grabbing select-none"
      >
        <div className="flex items-center gap-1.5 font-bold text-[11px] uppercase tracking-wider text-[#C9A24B]">
          <GripHorizontal size={14} />
          <Move size={12} /> Tuner · {modeLabel}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onReset}
            title="Reset all"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            <RotateCcw size={13} />
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#C9A24B] text-[#1A0505] font-bold text-[10px] uppercase tracking-wider"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            title="Minimize"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X size={13} />
          </button>
        </div>
      </div>

      {/* Layer Tabs */}
      <div className="grid grid-cols-5 gap-1 mb-3">
        {(
          [
            { id: "girls", label: "Girls" },
            { id: "logo", label: "Logo" },
            { id: "ribbon", label: "Ribbon" },
            { id: "cta", label: "CTA" },
            { id: "marquee", label: "Bar" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveLayer(tab.id)}
            className={`py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors ${
              activeLayer === tab.id
                ? "bg-[#9A0500] text-white"
                : "bg-white/10 text-[#F3EAD9]/75 hover:bg-white/15"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active Layer Sliders */}
      <div className="space-y-2.5 max-h-[32vh] overflow-y-auto pr-1">
        {activeLayer === "girls" && (
          <>
            <p className="text-[10px] text-[#F3EAD9]/60">
              Drag the girls directly on screen or use sliders. Down (+) hides behind marquee.
            </p>
            <SliderRow
              label="Up / Down (Hide in Marquee)"
              value={values.girlsY}
              min={-160}
              max={180}
              unit="px"
              onChange={(v) => setField("girlsY", v)}
            />
            <SliderRow
              label="Left / Right"
              value={values.girlsX}
              min={-140}
              max={140}
              unit="px"
              onChange={(v) => setField("girlsX", v)}
            />
            <SliderRow
              label="Zoom (Overall Size)"
              value={values.girlsScale}
              min={0.6}
              max={1.7}
              step={0.02}
              unit="x"
              onChange={(v) => setField("girlsScale", v)}
            />
            <SliderRow
              label="Height Stretch / Shorten"
              value={values.girlsScaleY}
              min={0.7}
              max={1.6}
              step={0.02}
              unit="x"
              onChange={(v) => setField("girlsScaleY", v)}
            />
            <SliderRow
              label="Width Stretch"
              value={values.girlsScaleX}
              min={0.7}
              max={1.5}
              step={0.02}
              unit="x"
              onChange={(v) => setField("girlsScaleX", v)}
            />
          </>
        )}

        {activeLayer === "logo" && (
          <>
            <p className="text-[10px] text-[#F3EAD9]/60">
              Drag BAGHEERA DELHI directly on screen. Move down (+) to tuck behind girls&apos; heads.
            </p>
            <SliderRow
              label="Above / Below"
              value={values.logoY}
              min={-160}
              max={220}
              unit="px"
              onChange={(v) => setField("logoY", v)}
            />
            <SliderRow
              label="Left / Right"
              value={values.logoX}
              min={-120}
              max={120}
              unit="px"
              onChange={(v) => setField("logoX", v)}
            />
            <SliderRow
              label="Zoom (Overall Size)"
              value={values.logoScale}
              min={0.5}
              max={1.8}
              step={0.02}
              unit="x"
              onChange={(v) => setField("logoScale", v)}
            />
            <SliderRow
              label="Width Stretch (L/R)"
              value={values.logoScaleX}
              min={0.7}
              max={1.6}
              step={0.02}
              unit="x"
              onChange={(v) => setField("logoScaleX", v)}
            />
            <SliderRow
              label="Arch / Height Stretch"
              value={values.logoScaleY}
              min={0.6}
              max={2.2}
              step={0.02}
              unit="x"
              onChange={(v) => setField("logoScaleY", v)}
            />
          </>
        )}

        {activeLayer === "ribbon" && (
          <>
            <p className="text-[10px] text-[#C9A24B]">
              Drag the gold/red dots directly on the hero to reshape the GSAP ribbon around the girls!
            </p>
            <SliderRow
              label="Ribbon Thickness"
              value={values.ribbon.maxWidth}
              min={4}
              max={22}
              step={0.5}
              unit="px"
              onChange={(v) => setRibbonField("maxWidth", v)}
            />
            <SliderRow
              label="Scroll Distance (Speed)"
              value={values.ribbon.scrollEndPx}
              min={120}
              max={1800}
              step={20}
              unit="px"
              onChange={(v) => setRibbonField("scrollEndPx", v)}
            />
          </>
        )}

        {activeLayer === "cta" && (
          <>
            <SliderRow
              label="Above / Below"
              value={values.ctaY}
              min={-100}
              max={180}
              unit="px"
              onChange={(v) => setField("ctaY", v)}
            />
            <SliderRow
              label="Left / Right"
              value={values.ctaX}
              min={-120}
              max={120}
              unit="px"
              onChange={(v) => setField("ctaX", v)}
            />
            <SliderRow
              label="Scale"
              value={values.ctaScale}
              min={0.75}
              max={1.35}
              step={0.02}
              unit="x"
              onChange={(v) => setField("ctaScale", v)}
            />
          </>
        )}

        {activeLayer === "marquee" && (
          <>
            <SliderRow
              label="Marquee Position (Hero Height)"
              value={values.heroHeightSvh}
              min={55}
              max={100}
              unit="svh"
              onChange={(v) => setField("heroHeightSvh", v)}
            />
          </>
        )}
      </div>
    </div>
  );
}
