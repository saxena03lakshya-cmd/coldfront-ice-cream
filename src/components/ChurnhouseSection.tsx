"use client";

import React, { useRef, useState } from "react";
import {
  ThermometerSnowflake,
  Clock,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";

const PILLARS = [
  {
    icon: ThermometerSnowflake,
    metric: "-18°C to -10°C",
    title: "Exact Serving Climate",
    body: "Sorbet needs bite. Roasted ube needs plush give. Every batch rests in its own temperature-locked cabinet until the moment it hits the cone.",
  },
  {
    icon: Clock,
    metric: "14 hrs",
    title: "Slow Cold Steep",
    body: "Botanicals, Kashmiri saffron, Uji matcha, and toasted sesame infuse overnight in raw cream before seeing the steel drum.",
  },
  {
    icon: Sparkles,
    metric: "06",
    title: "Daily Weather Drops",
    body: "We never hold forty mediocre tubs. Six forecasts rotate with the barometer, pressed fresh every morning in small 12-litre runs.",
  },
];

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function ChurnhouseSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const restart = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play();
    setPlaying(true);
  };

  return (
    <section id="churnhouse" className="relative w-full bg-[#090714] text-[#F5F3FF]">
      {/* FULL-BLEED 100vw × 100svh REAL GEMINI VIDEO STAGE — ZERO BOX, ZERO ROUNDED FRAME */}
      <div className="relative h-[100svh] w-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={`${BASE}/videos/coldfront-film.mp4`}
          poster={`${BASE}/videos/coldfront-film-poster.jpg`}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onClick={togglePlay}
          className="h-full w-full cursor-pointer object-cover"
        />

        {/* Subtle cinematic top/bottom scrims for crisp UI contrast */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
          aria-hidden="true"
        />

        {/* Clean lower-left editorial title */}
        <div className="pointer-events-none absolute bottom-16 left-6 z-20 max-w-xl sm:bottom-20 sm:left-12">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#DDD6FE] uppercase">
            COLDFRONT FILM · THE CHURNHOUSE
          </p>
          <h2 className="font-display mt-2 text-[clamp(44px,6.5vw,92px)] uppercase leading-[0.86] tracking-[-0.02em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
            TASTE THE SHIFT.
          </h2>
        </div>

        {/* Clean slim bottom control bar */}
        <div className="absolute inset-x-6 bottom-5 z-20 flex items-center justify-between gap-4 sm:inset-x-12 sm:bottom-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-white/90 uppercase backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FDE047]" />
            HD FILM · 16:9
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-colors hover:border-white/60 hover:bg-black/75"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={restart}
              aria-label="Restart video"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-colors hover:border-white/60 hover:bg-black/75"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause video" : "Play video"}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-[11px] font-semibold text-[#110A42] transition-transform hover:scale-105 active:scale-95"
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Craft Manifesto Strip cleanly BELOW the full-screen film */}
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-24">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A78BFA]/60 hover:bg-white/[0.06]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl tracking-tight text-white sm:text-4xl">
                    {pillar.metric}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A78BFA]/30 bg-[#A78BFA]/10 text-[#C4B5FD] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-white sm:text-lg">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
