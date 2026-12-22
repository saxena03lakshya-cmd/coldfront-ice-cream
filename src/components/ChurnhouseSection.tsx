"use client";

import React, { useRef, useState } from "react";
import {
  ThermometerSnowflake,
  Clock,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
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

export default function ChurnhouseSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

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

  const restart = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play();
    setPlaying(true);
  };

  return (
    <section
      id="churnhouse"
      className="relative overflow-hidden bg-gradient-to-b from-[#090714] via-[#120D28] to-[#141026] py-20 text-[#F5F3FF] sm:py-28"
    >
      {/* Ambient background glow behind the launch film */}
      <div
        className="pointer-events-none absolute left-1/2 top-[38%] h-[620px] w-[1050px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4F39C8]/20 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Compact high-impact header */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#A78BFA] uppercase">
              MOTION SHOWREEL · THE CHURNHOUSE
            </p>
            <h2 className="font-display mt-2.5 text-[clamp(42px,5.6vw,78px)] uppercase leading-[0.88] tracking-[-0.02em]">
              STACK YOUR WEATHER.
            </h2>
          </div>
          <p className="max-w-[420px] text-sm leading-relaxed text-white/70 sm:text-[15px]">
            Once the barometer drops, the craft takes over. Watch all six
            sub-zero forecasts come together in our motion reel — churned small,
            served at exact climate.
          </p>
        </div>

        {/* Full-bleed After-Effects-style Launch Film Container */}
        <div className="group relative mt-10 overflow-hidden rounded-[28px] border border-white/15 bg-[#0C081E] shadow-[0_38px_90px_rgba(0,0,0,0.65)]">
          <div className="relative aspect-video w-full overflow-hidden">
            <video
              ref={videoRef}
              src="/videos/coldfront-showcase.mp4"
              poster="/videos/coldfront-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
              onClick={togglePlay}
            />

            {/* Subtle top/bottom vignette for crisp control contrast */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 to-transparent"
              aria-hidden="true"
            />

            {/* Sleek floating controls */}
            <div className="absolute inset-x-5 bottom-4 flex items-center justify-between sm:inset-x-7 sm:bottom-6">
              <div className="flex items-center gap-2.5 rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-white/90 uppercase backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#A78BFA]" />
                <span>COLDFRONT FILM · 11.7s</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={restart}
                  aria-label="Restart showcase film"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition-transform duration-200 hover:scale-105 hover:bg-black/75 active:scale-95"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause showcase film" : "Play showcase film"}
                  className="flex h-10 items-center gap-2 rounded-full border border-white/30 bg-white px-4 text-xs font-semibold text-[#110A42] transition-transform duration-200 hover:scale-105 active:scale-95"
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
        </div>

        {/* Elevated glass editorial manifesto strip */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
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
