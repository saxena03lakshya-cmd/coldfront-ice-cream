"use client";

import React, { useEffect, useState } from "react";
import {
  ThermometerSnowflake,
  Clock,
  Sparkles,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  FileJson2,
  Copy,
  Check,
  X,
} from "lucide-react";
import campaignData from "@/data/video-campaign.json";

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

const SHOTS = campaignData.shots;

export default function ChurnhouseSection() {
  const [shotIdx, setShotIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [jsonOpen, setJsonOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const shot = SHOTS[shotIdx];

  // Auto-advance shots smoothly according to the campaign JSON timing
  useEffect(() => {
    if (!playing || shot.hasVideoClip) return;
    const timer = window.setTimeout(() => {
      setShotIdx((prev) => (prev + 1) % SHOTS.length);
    }, shot.durationSec * 1000);
    return () => window.clearTimeout(timer);
  }, [playing, shotIdx, shot.durationSec, shot.hasVideoClip]);

  const copyText = (text: string, id: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    });
  };

  return (
    <section id="churnhouse" className="relative w-full bg-[#090714] text-[#F5F3FF]">
      {/* FULL-BLEED 100vw × 100svh CINEMA STAGE — ZERO BOX, ZERO ROUNDED FRAME */}
      <div className="relative h-[100svh] w-full overflow-hidden bg-black">
        {SHOTS.map((s, idx) => {
          const isActive = idx === shotIdx;
          return (
            <div
              key={s.id}
              className="absolute inset-0 transition-opacity duration-700 ease-out"
              style={{
                opacity: isActive ? 1 : 0,
                pointerEvents: isActive ? "auto" : "none",
              }}
              aria-hidden={!isActive}
            >
              {s.hasVideoClip ? (
                <video
                  src={s.outputVideo}
                  poster={s.inputImage}
                  autoPlay={isActive && playing}
                  muted
                  playsInline
                  preload="metadata"
                  onEnded={() => setShotIdx((prev) => (prev + 1) % SHOTS.length)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={s.inputImage}
                  alt={`${s.title} — ${s.subtitle}`}
                  className="h-full w-full object-cover will-change-transform"
                  style={{
                    transform: isActive ? "scale(1.06)" : "scale(1.0)",
                    transition: isActive
                      ? `transform ${s.durationSec}s cubic-bezier(0.22, 1, 0.36, 1)`
                      : "transform 0.5s ease",
                  }}
                />
              )}
            </div>
          );
        })}

        {/* Clean cinematic gradient scrims for crisp readability (no overlapping baked text) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/55 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
          aria-hidden="true"
        />

        {/* Top-left subtle campaign label */}
        <div className="absolute left-6 top-20 z-20 sm:left-12 sm:top-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-white/90 uppercase backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FDE047]" />
            {campaignData.campaign.brand} FILM · {campaignData.campaign.format}
          </span>
        </div>

        {/* Lower-left crisp HTML typography (cleanly separated from bottom bar) */}
        <div className="absolute bottom-20 left-6 right-6 z-20 max-w-2xl sm:bottom-24 sm:left-12">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#DDD6FE] uppercase">
            {shot.eyebrow} · {shot.startTime}–{shot.endTime} · {shot.lensMm}mm {shot.lensType}
          </p>
          <h2 className="font-display mt-2 text-[clamp(48px,7vw,108px)] uppercase leading-[0.86] tracking-[-0.02em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
            {shot.title}
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
            {shot.subtitle}
          </p>
        </div>

        {/* Clean slim bottom control rail — ZERO overlap with headline */}
        <div className="absolute inset-x-6 bottom-6 z-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 sm:inset-x-12">
          {/* 5-shot interactive timeline segments */}
          <div className="flex items-center gap-2">
            {SHOTS.map((s, idx) => {
              const active = idx === shotIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setShotIdx(idx)}
                  aria-label={`Jump to shot ${s.shotNumber}: ${s.title}`}
                  className="group flex flex-col items-start gap-1 py-1 focus:outline-none"
                >
                  <span
                    className="block h-[3px] rounded-full transition-all duration-300"
                    style={{
                      width: active ? "52px" : "24px",
                      backgroundColor: active ? "#FFFFFF" : "rgba(255,255,255,0.32)",
                    }}
                  />
                  <span
                    className={`hidden text-[9px] font-semibold tracking-[0.16em] uppercase sm:block ${
                      active ? "text-white" : "text-white/45 group-hover:text-white/75"
                    }`}
                  >
                    0{s.shotNumber}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right compact playback + JSON Script button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setJsonOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-3.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md transition-colors hover:border-white/55 hover:bg-black/70"
            >
              <FileJson2 className="h-3.5 w-3.5 text-[#C4B5FD]" />
              <span>JSON Script</span>
            </button>
            <button
              type="button"
              onClick={() => setShotIdx((prev) => (prev - 1 + SHOTS.length) % SHOTS.length)}
              aria-label="Previous shot"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-colors hover:border-white/60 hover:bg-black/75"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setShotIdx((prev) => (prev + 1) % SHOTS.length)}
              aria-label="Next shot"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-colors hover:border-white/60 hover:bg-black/75"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause film" : "Play film"}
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

      {/* Slide-over JSON Campaign Script Drawer (ready to paste into Veo 3 / Kling / Seedance!) */}
      {jsonOpen && (
        <div className="fixed inset-0 z-[80] flex justify-end">
          <button
            type="button"
            aria-label="Close JSON script drawer"
            onClick={() => setJsonOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <aside className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-white/15 bg-[#0E0B1D] text-[#F5F3FF] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#A78BFA] uppercase">
                  VEO 3 · GEMINI VIDEO · SEEDANCE 2.0 · KLING 4.0
                </p>
                <h3 className="font-display mt-0.5 text-2xl uppercase">
                  CAMPAIGN JSON SCRIPT
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    copyText(JSON.stringify(campaignData, null, 2), "all")
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-xs font-semibold text-[#110A42] hover:bg-white/90"
                >
                  {copiedId === "all" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied JSON
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Full JSON
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setJsonOpen(false)}
                  aria-label="Close drawer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/75 hover:border-white hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              <p className="text-xs leading-relaxed text-white/65">
                Each shot below is anchored to its high-res still in{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">
                  public/images/ugc/
                </code>
                . Drop generated MP4 clips into{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">
                  public/videos/shots/shot-01.mp4
                </code>{" "}
                …{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">
                  shot-05.mp4
                </code>{" "}
                and flip{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">
                  hasVideoClip: true
                </code>{" "}
                in <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">src/data/video-campaign.json</code>.
              </p>

              {SHOTS.map((s) => (
                <div
                  key={s.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C4B5FD] uppercase">
                        Shot 0{s.shotNumber} · {s.startTime}–{s.endTime} · {s.lensMm}mm {s.lensType}
                      </p>
                      <h4 className="font-display mt-0.5 text-xl uppercase text-white">
                        {s.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(s.modelPrompt, s.id)}
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 text-[11px] font-medium text-white/85 hover:border-white/45"
                    >
                      {copiedId === s.id ? (
                        <>
                          <Check className="h-3 w-3 text-[#86EFAC]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy Prompt
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/75">
                    {s.action}
                  </p>
                  <pre className="mt-3 max-h-36 overflow-auto rounded-xl bg-black/50 p-3 text-[11px] leading-relaxed text-white/70 whitespace-pre-wrap">
                    {s.modelPrompt}
                  </pre>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
