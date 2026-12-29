"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  MessageSquarePlus,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

type PlanConfig = {
  id: string;
  title: string;
  tag: string;
  tilt: string;
  reaction: string;
  step2Prompt: string;
  groups: { id: string; label: string; sub: string }[];
  step3Prompt: string;
  times: string[];
  extrasLabel: string;
  extras: string[];
};

const PLAN_CONFIGS: PlanConfig[] = [
  {
    id: "Random Chill",
    title: "Random Chill",
    tag: "No Cap",
    tilt: "-rotate-1",
    reaction: "Sorted! Scene set hai.",
    step2Prompt: "Kitne dost aa rahe hain?",
    groups: [
      { id: "Just 2", label: "Just 2", sub: "Quick catch-up" },
      { id: "3–5 Friends", label: "3 – 5 Friends", sub: "Usual table" },
      { id: "6–10 Squad", label: "6 – 10 Squad", sub: "Corner booth" },
      { id: "10+ Gang", label: "10+ Gang", sub: "Full takeover" },
    ],
    step3Prompt: "Date, time & notes lock karo",
    times: ["1:00 PM", "4:30 PM", "7:30 PM", "10:00 PM"],
    extrasLabel: "Koi demand?",
    extras: ["Terrace Spot", "Indoor AC", "Sheesha Set", "Custom / Other"],
  },
  {
    id: "Bday Blast",
    title: "Bday Blast",
    tag: "Main Character",
    tilt: "rotate-1",
    reaction: "HBD energy! Full scene bana denge.",
    step2Prompt: "Party squad kitna bada hai?",
    groups: [
      { id: "4–6 Close Ones", label: "4 – 6 People", sub: "Cozy cake cut" },
      { id: "6–10 Squad", label: "6 – 10 People", sub: "Prime booth" },
      { id: "10–18 Big Bash", label: "10 – 18 People", sub: "Party zone" },
      { id: "20+ Full Scene", label: "20+ Guests", sub: "Custom setup" },
    ],
    step3Prompt: "Party date & notes drop karo",
    times: ["3:00 PM", "6:30 PM", "8:30 PM", "10:30 PM"],
    extrasLabel: "Kya arrange karein?",
    extras: ["Cake Table", "Clean Decor", "DJ Ke Paas", "Custom / Other"],
  },
  {
    id: "Farewell / Fresher's",
    title: "Farewell / Fresher's",
    tag: "Core Memory",
    tilt: "rotate-1",
    reaction: "Iconic! North Campus yaad rakhega.",
    step2Prompt: "Batch size batao?",
    groups: [
      { id: "10–20 Crew", label: "10 – 20", sub: "Society gang" },
      { id: "20–35 Batch", label: "20 – 35", sub: "Half terrace" },
      { id: "35–60 Event", label: "35 – 60", sub: "Big floor" },
      { id: "60+ Buyout", label: "60+", sub: "Full venue" },
    ],
    step3Prompt: "Event date & notes set karo",
    times: ["1:00 PM", "4:00 PM", "7:00 PM", "9:30 PM"],
    extrasLabel: "Package mood?",
    extras: ["Starters + Drinks", "Full Meal", "DJ Floor", "Custom / Other"],
  },
  {
    id: "Date Scene",
    title: "Date Scene",
    tag: "Lowkey",
    tilt: "-rotate-1",
    reaction: "Oho! Best table rakh denge.",
    step2Prompt: "Setup kaisa chahiye?",
    groups: [
      { id: "Table for 2", label: "Table for 2", sub: "Classic cozy" },
      { id: "Corner Booth", label: "Corner Booth", sub: "Extra privacy" },
      { id: "Anniversary (2)", label: "Anniversary", sub: "Special vibe" },
      { id: "Double Date (4)", label: "Double Date", sub: "Two couples" },
    ],
    step3Prompt: "Date & special notes set karo",
    times: ["5:00 PM", "7:30 PM", "9:00 PM", "10:30 PM"],
    extrasLabel: "Special touch?",
    extras: ["Quiet Corner", "Dessert / Candle", "Terrace Lights", "Custom / Other"],
  },
];

const CUSTOM_PLAN: PlanConfig = {
  id: "Custom",
  title: "Custom Scene",
  tag: "Your Rules",
  tilt: "rotate-0",
  reaction: "Apna scene khud set karo!",
  step2Prompt: "Kitne log aa rahe hain?",
  groups: [
    { id: "2–4 People", label: "2 – 4 People", sub: "Small table" },
    { id: "5–10 Squad", label: "5 – 10 Squad", sub: "Group booth" },
    { id: "10–20 Crew", label: "10 – 20 Crew", sub: "Big section" },
    { id: "20+ Takeover", label: "20+ Guests", sub: "Full scene" },
  ],
  step3Prompt: "Date, time & custom notes",
  times: ["1:00 PM", "4:30 PM", "7:30 PM", "10:00 PM"],
  extrasLabel: "Vibe check?",
  extras: ["Terrace Spot", "Indoor AC", "Sheesha Set", "Custom / Other"],
};

function getTodayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function QuickBookingForm({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [planId, setPlanId] = useState<string>("Random Chill");
  const [hasPickedPlan, setHasPickedPlan] = useState(false);

  const [showCustomPlanInput, setShowCustomPlanInput] = useState(false);
  const [customPlanText, setCustomPlanText] = useState("");

  const [group, setGroup] = useState<string>("");
  const [showCustomGroupInput, setShowCustomGroupInput] = useState(false);
  const [customGroupText, setCustomGroupText] = useState("");

  const [date, setDate] = useState<string>(getTodayISO);
  const [time, setTime] = useState<string>("7:30 PM");
  const [extra, setExtra] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const notesRef = useRef<HTMLTextAreaElement | null>(null);

  const activePlan =
    planId === "Custom"
      ? CUSTOM_PLAN
      : PLAN_CONFIGS.find((p) => p.id === planId) ?? PLAN_CONFIGS[0];

  const displayScene =
    planId === "Custom" && customPlanText.trim()
      ? customPlanText.trim()
      : activePlan.title;

  const pickPlan = (plan: PlanConfig) => {
    setPlanId(plan.id);
    setHasPickedPlan(true);
    setShowCustomPlanInput(false);
    setGroup(plan.groups[1]?.id ?? plan.groups[0].id);
    setTime(plan.times[2] ?? plan.times[0]);
    setExtra(plan.extras[0]);
    setTimeout(() => setStep(2), 140);
  };

  const confirmCustomPlan = () => {
    setPlanId("Custom");
    setHasPickedPlan(true);
    setGroup(CUSTOM_PLAN.groups[1].id);
    setTime(CUSTOM_PLAN.times[2]);
    setExtra("Custom / Other");
    setStep(2);
  };

  const pickGroup = (val: string) => {
    setGroup(val);
    setShowCustomGroupInput(false);
    setTimeout(() => setStep(3), 140);
  };

  const confirmCustomGroup = () => {
    setGroup(customGroupText.trim() || "Custom Group");
    setStep(3);
  };

  const handleExtraClick = (ex: string) => {
    setExtra(ex);
    if (ex === "Custom / Other") {
      setTimeout(() => notesRef.current?.focus(), 80);
    }
  };

  const resetAll = () => {
    setStep(1);
    setHasPickedPlan(false);
    setShowCustomPlanInput(false);
    setCustomPlanText("");
    setGroup("");
    setShowCustomGroupInput(false);
    setCustomGroupText("");
    setExtra("");
    setName("");
    setNotes("");
  };

  const formattedDate = date
    ? new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })
    : "Today";

  const messagePreview = [
    `Yo Bagheera Delhi! Table lock karni hai:`,
    `Scene: ${displayScene}`,
    ...(group ? [`Squad: ${group}`] : []),
    `When: ${formattedDate} at ${time || activePlan.times[0]}`,
    ...(extra ? [`Vibe: ${extra}`] : []),
    ...(name.trim() ? [`Name: ${name.trim()}`] : []),
    ...(notes.trim() ? [`Notes: ${notes.trim()}`] : []),
  ].join("\n");

  const handleSendWhatsApp = () => {
    const url = `${BUSINESS_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
      messagePreview
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className={`relative rounded-[2rem] border-2 border-[#252525] bg-[#FAF5EB] shadow-[8px_8px_0px_#252525] ${
        compact ? "p-5 sm:p-7" : "p-6 sm:p-8 md:p-9"
      }`}
    >
      {/* Gen-Z Ticket Header / Progress Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b-2 border-dashed border-[#4A0808]/15">
        <div className="flex items-center gap-1.5">
          {[
            { num: 1, label: "01 Scene" },
            { num: 2, label: "02 Squad" },
            { num: 3, label: "03 Lock It" },
          ].map((item) => {
            const isActive = step === item.num;
            const isDone = step > item.num;
            return (
              <button
                key={item.num}
                type="button"
                disabled={item.num > step && !hasPickedPlan}
                onClick={() => {
                  if (item.num <= step || hasPickedPlan) {
                    setStep(item.num as 1 | 2 | 3);
                  }
                }}
                className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] px-3 py-1.5 rounded-full border transition-all ${
                  isActive
                    ? "bg-[#9A0500] text-white border-[#9A0500] shadow-[2px_2px_0px_#252525]"
                    : isDone
                    ? "bg-[#4A0808] text-[#F3EAD9] border-[#4A0808] cursor-pointer"
                    : "bg-[#F3EAD9] text-[#252525]/45 border-[#4A0808]/15 cursor-default"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#252525] hover:text-[#9A0500] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </button>
          )}
          {hasPickedPlan && (
            <button
              type="button"
              onClick={resetAll}
              aria-label="Start over"
              className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#4A0808]/60 hover:text-[#9A0500] transition-colors"
            >
              <RotateCcw size={12} /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Prompt Heading */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`prompt-${step}-${activePlan.id}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="mb-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#252525] tracking-[-0.03em] leading-tight">
              {step === 1 && "Kya plan hai?"}
              {step === 2 && activePlan.step2Prompt}
              {step === 3 && activePlan.step3Prompt}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#252525]/65 mt-1">
            {step === 1 && "Tap your vibe — ya apna custom scene likho."}
            {step === 2 && `${displayScene} ke liye squad size pick karo.`}
            {step === 3 && "Date, time & custom notes daalo — aur Confirm Booking dabao."}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {/* STEP 1: Sticker Grid + Custom/Other */}
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="space-y-3.5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PLAN_CONFIGS.map((p) => {
                const selected = hasPickedPlan && planId === p.id;
                return (
                  <motion.button
                    key={p.id}
                    type="button"
                    whileHover={{ y: -3, rotate: 0 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => pickPlan(p)}
                    className={`text-left p-5 sm:p-6 rounded-2xl border-2 transition-colors ${p.tilt} ${
                      selected
                        ? "bg-[#4A0808] text-white border-[#252525] shadow-[4px_4px_0px_#9A0500]"
                        : "bg-[#F3EAD9] text-[#252525] border-[#252525]/25 hover:border-[#252525] hover:bg-white shadow-[4px_4px_0px_rgba(37,37,37,0.14)]"
                    }`}
                  >
                    <span
                      className={`inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full mb-2.5 ${
                        selected
                          ? "bg-[#C9A24B] text-[#252525]"
                          : "bg-[#4A0808]/10 text-[#4A0808]"
                      }`}
                    >
                      {p.tag}
                    </span>
                    <p className="font-display text-2xl sm:text-[1.65rem] font-bold leading-none">
                      {p.title}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Custom / Other Scene Option */}
            {!showCustomPlanInput ? (
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowCustomPlanInput(true)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 border-dashed transition-all flex items-center justify-between gap-3 ${
                  hasPickedPlan && planId === "Custom"
                    ? "bg-[#4A0808] text-white border-[#252525]"
                    : "bg-white/70 text-[#252525] border-[#4A0808]/35 hover:border-[#9A0500] hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#9A0500]/12 text-[#9A0500] flex items-center justify-center shrink-0">
                    <Sparkles size={17} />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold leading-tight">
                      Custom / Other
                    </p>
                    <p className="text-xs opacity-65">
                      Kuch aur plan hai? Apna scene khud likho
                    </p>
                  </div>
                </div>
                <ArrowRight size={17} className="text-[#9A0500] shrink-0" />
              </motion.button>
            ) : (
              <div className="p-4 rounded-2xl bg-white border-2 border-[#252525] shadow-[4px_4px_0px_#9A0500] space-y-3">
                <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A0808]">
                  Apna Custom Scene Likho
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    autoFocus
                    value={customPlanText}
                    onChange={(e) => setCustomPlanText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        confirmCustomPlan();
                      }
                    }}
                    placeholder="e.g. Society Meet, Proposal, Reunion..."
                    className="flex-1 rounded-xl bg-[#FAF5EB] border-2 border-[#4A0808]/20 focus:border-[#9A0500] focus:outline-none px-3.5 py-2.5 text-sm font-semibold text-[#252525]"
                  />
                  <button
                    type="button"
                    onClick={confirmCustomPlan}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#9A0500] hover:bg-[#4A0808] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* STEP 2: Squad Size Stickers + Custom */}
        {step === 2 && (
          <motion.div
            key={`step-2-${activePlan.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="space-y-3.5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {activePlan.groups.map((g, idx) => {
                const selected = group === g.id;
                return (
                  <motion.button
                    key={g.id}
                    type="button"
                    whileHover={{ y: -3, rotate: 0 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => pickGroup(g.id)}
                    className={`text-left p-5 sm:p-6 rounded-2xl border-2 transition-colors ${
                      idx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]"
                    } ${
                      selected
                        ? "bg-[#4A0808] text-white border-[#252525] shadow-[4px_4px_0px_#9A0500]"
                        : "bg-[#F3EAD9] text-[#252525] border-[#252525]/25 hover:border-[#252525] hover:bg-white shadow-[4px_4px_0px_rgba(37,37,37,0.14)]"
                    }`}
                  >
                    <p className="font-display text-2xl sm:text-[1.65rem] font-bold leading-tight">
                      {g.label}
                    </p>
                    <p
                      className={`text-xs sm:text-sm mt-1 ${
                        selected ? "text-[#F3EAD9]/80" : "text-[#252525]/60"
                      }`}
                    >
                      {g.sub}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {!showCustomGroupInput ? (
              <button
                type="button"
                onClick={() => setShowCustomGroupInput(true)}
                className="w-full text-left p-4 rounded-2xl border-2 border-dashed border-[#4A0808]/35 bg-white/70 hover:bg-white hover:border-[#9A0500] transition-all flex items-center justify-between"
              >
                <div>
                  <p className="font-display text-base font-bold text-[#252525]">
                    Custom / Other Count
                  </p>
                  <p className="text-xs text-[#252525]/60">
                    Exact headcount ya special seating likho
                  </p>
                </div>
                <ArrowRight size={16} className="text-[#9A0500]" />
              </button>
            ) : (
              <div className="p-4 rounded-2xl bg-white border-2 border-[#252525] shadow-[4px_4px_0px_#9A0500] flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  autoFocus
                  value={customGroupText}
                  onChange={(e) => setCustomGroupText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      confirmCustomGroup();
                    }
                  }}
                  placeholder="e.g. 14 log + outdoor sofa..."
                  className="flex-1 rounded-xl bg-[#FAF5EB] border-2 border-[#4A0808]/20 focus:border-[#9A0500] focus:outline-none px-3.5 py-2.5 text-sm font-semibold text-[#252525]"
                />
                <button
                  type="button"
                  onClick={confirmCustomGroup}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#9A0500] hover:bg-[#4A0808] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                >
                  Next <ArrowRight size={14} />
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* STEP 3: Date, Time, Vibe, Custom Notes & Gen-Z WhatsApp CTA */}
        {step === 3 && (
          <motion.div
            key={`step-3-${activePlan.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {/* Live Scene + Squad Badge Strip */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-[#4A0808] text-[#F3EAD9] px-3 py-1 rounded-full">
                {displayScene}
              </span>
              {group && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-[#C9A24B]/25 text-[#4A0808] border border-[#C9A24B] px-3 py-1 rounded-full">
                  {group}
                </span>
              )}
            </div>

            {/* Date + Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A0808] mb-1.5">
                  <Calendar size={13} className="text-[#9A0500]" /> Exact Date
                </label>
                <input
                  type="date"
                  min={getTodayISO()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl bg-white border-2 border-[#252525]/25 focus:border-[#9A0500] focus:outline-none px-3.5 py-2.5 text-sm font-bold text-[#252525] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A0808] mb-1.5">
                  Your Name <span className="font-normal opacity-60">(optional)</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kabir"
                  className="w-full rounded-xl bg-white border-2 border-[#252525]/25 focus:border-[#9A0500] focus:outline-none px-3.5 py-2.5 text-sm font-semibold text-[#252525] placeholder:text-[#252525]/40"
                />
              </div>
            </div>

            {/* Arrival Time */}
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A0808] mb-2">
                <Clock size={13} className="text-[#9A0500]" /> Arrival Time
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {activePlan.times.map((t) => {
                  const selected = (time || activePlan.times[0]) === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTime(t)}
                      className={`py-2.5 px-2.5 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all ${
                        selected
                          ? "bg-[#4A0808] text-white border-[#252525] shadow-[3px_3px_0px_#9A0500]"
                          : "bg-[#F3EAD9] text-[#252525] border-[#252525]/20 hover:border-[#252525] hover:bg-white"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Extras / Custom Option */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A0808] mb-2">
                {activePlan.extrasLabel}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {activePlan.extras.map((ex) => {
                  const selected = extra === ex;
                  return (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => handleExtraClick(ex)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border-2 transition-all ${
                        selected
                          ? "bg-[#9A0500] text-white border-[#252525] shadow-[3px_3px_0px_#4A0808]"
                          : "bg-[#F3EAD9] text-[#252525] border-[#252525]/20 hover:border-[#252525] hover:bg-white"
                      }`}
                    >
                      {ex}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Notes Box */}
            <div>
              <label className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A0808] mb-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquarePlus size={13} className="text-[#9A0500]" />
                  Custom Notes / Requests
                </span>
                <span className="text-[10px] font-semibold normal-case tracking-normal text-[#252525]/55">
                  Optional
                </span>
              </label>
              <textarea
                ref={notesRef}
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write anything — cake flavour, corner booth, sheesha preference, song request, timings..."
                className="w-full rounded-2xl bg-white border-2 border-dashed border-[#4A0808]/35 focus:border-solid focus:border-[#9A0500] focus:outline-none px-3.5 py-2.5 text-sm font-medium text-[#252525] placeholder:text-[#252525]/40 resize-none"
              />
            </div>

            {/* Gen-Z Confirm Booking CTA */}
            <div className="pt-2">
              <motion.button
                type="button"
                whileHover={{ y: -3, x: -1 }}
                whileTap={{ scale: 0.98, y: 1 }}
                onClick={handleSendWhatsApp}
                className="relative w-full overflow-hidden rounded-2xl bg-[#25D366] hover:bg-[#1FBF5B] text-[#111111] border-2 border-[#252525] shadow-[6px_6px_0px_#252525] p-4 sm:p-5 flex items-center justify-between gap-3 transition-all group"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="w-11 h-11 rounded-xl bg-[#111111] text-[#25D366] border-2 border-[#252525] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_rgba(17,17,17,0.25)]">
                    <svg viewBox="0 0 32 32" className="w-6 h-6 fill-current" aria-hidden="true">
                      <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29l6.77-1.78a12.76 12.76 0 0 0 6.14 1.57h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2zm7.46 18.23c-.31.88-1.83 1.68-2.53 1.79-.64.1-1.45.14-2.34-.15-.54-.17-1.24-.4-2.13-.79-3.74-1.61-6.19-5.38-6.38-5.63-.19-.25-1.52-2.02-1.52-3.86 0-1.84.96-2.74 1.3-3.12.34-.37.75-.47 1-.47.25 0 .5 0 .72.01.23.01.54-.09.84.64.31.75 1.06 2.59 1.15 2.78.09.19.16.41.03.66-.12.25-.19.41-.37.62-.19.22-.39.49-.56.66-.19.19-.38.39-.16.77.22.37.98 1.62 2.1 2.62 1.44 1.29 2.66 1.69 3.03 1.88.37.19.59.16.81-.09.22-.25.94-1.1 1.19-1.47.25-.37.5-.31.84-.19.34.12 2.18 1.03 2.55 1.22.37.19.62.28.72.44.09.16.09.91-.22 1.79z" />
                    </svg>
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111]/80 mb-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#111111] animate-pulse" />
                      {formattedDate} • {time}
                    </span>
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#111111] leading-none tracking-[-0.02em]">
                      Confirm Booking
                    </p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#111111] text-[#25D366] flex items-center justify-center shrink-0 group-hover:translate-x-1 transition-all">
                  <ArrowUpRight size={19} />
                </div>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
