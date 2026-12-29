"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";

interface ReelCardProps {
  src: string;
  title: string;
  tag: string;
  poster?: string;
}

export default function ReelCard({ src, title, tag, poster }: ReelCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  // Lazy-load & auto-play video only when scrolled near viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const v = videoRef.current;
        if (entry.isIntersecting) {
          setInView(true);
          if (v && v.paused) {
            v.play()
              .then(() => setPlaying(true))
              .catch(() => {});
          }
        } else if (v && !v.paused) {
          v.pause();
          setPlaying(false);
        }
      },
      { rootMargin: "200px 0px", threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    if (!next && v.paused) {
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
    setMuted(next);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={togglePlay}
      className="group relative rounded-3xl overflow-hidden bg-[#1A1A1A] border border-[#F3EAD9]/20 aspect-[9/16] cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
    >
      <video
        ref={videoRef}
        src={inView ? src : undefined}
        poster={poster}
        loop
        muted={muted}
        playsInline
        preload={inView ? "metadata" : "none"}
        className="w-full h-full object-cover"
      />

      {/* Top tag + audio button */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
        <span className="bg-[#4A0808]/90 backdrop-blur-md text-[#F3EAD9] border border-[#C9A24B]/40 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
          {tag}
        </span>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          className="w-9 h-9 rounded-full bg-[#252525]/85 backdrop-blur-md border border-white/20 text-white hover:bg-[#9A0500] flex items-center justify-center transition-colors"
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>

      {/* Center play indicator when paused */}
      {!playing && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 z-10">
          <div className="w-14 h-14 rounded-full bg-[#9A0500] text-white flex items-center justify-center shadow-xl">
            <Play size={22} className="ml-0.5" />
          </div>
        </div>
      )}

      {/* Bottom caption */}
      <div className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex items-end justify-between gap-2 z-10">
        <p className="font-display font-bold text-white text-sm sm:text-base leading-tight">
          {title}
        </p>
        <span className="text-[10px] text-[#F3EAD9]/75 font-semibold uppercase tracking-wider shrink-0 flex items-center gap-1">
          {playing ? <Pause size={12} /> : <Play size={12} />}
          {muted ? "Tap for sound" : "Sound on"}
        </span>
      </div>
    </div>
  );
}
