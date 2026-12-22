"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Forecast } from "@/data/forecasts";
import WeatherAtmosphere from "./WeatherAtmosphere";

gsap.registerPlugin(ScrollTrigger);

interface ForecastHeroProps {
  forecasts: Forecast[];
  activeIndex: number;
  onActiveChange: (index: number) => void;
  onBuildForecast: (forecast: Forecast) => void;
}

/**
 * Smooth 3D pop-out scale curve: cone enters small from behind and swells
 * gently forward as it locks into the center frame (zero jerky jumps).
 */
function popOutScale(absDelta: number): number {
  if (absDelta >= 1) return 0.72;
  const t = 1 - absDelta;
  const smooth = t * t * (3 - 2 * t); // smoothstep
  const lift = Math.sin(smooth * Math.PI) * 0.06;
  return 0.74 + smooth * 0.28 + lift;
}

export default function ForecastHero({
  forecasts,
  activeIndex,
  onActiveChange,
  onBuildForecast,
}: ForecastHeroProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stampRingRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  // Permanently mounted GPU layer refs — ZERO React re-renders during scroll!
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordTopRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordBotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const copyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const coneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wipeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastIndexRef = useRef(activeIndex);

  const count = forecasts.length;
  const active = forecasts[activeIndex];

  // Apply continuous scroll state directly to DOM compositor properties (60/120fps)
  const applyScrollState = (progress: number) => {
    const floatIdx = Math.max(0, Math.min(count - 1, progress * (count - 1)));

    // Progress bar (pure scaleX — zero layout reflow)
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${progress})`;
    }

    // Outer dashed stamp ring rotates; center temp stays upright
    if (stampRingRef.current) {
      stampRingRef.current.style.transform = `rotate(${progress * 360}deg)`;
    }

    // Update each permanently mounted forecast layer
    for (let i = 0; i < count; i++) {
      const delta = floatIdx - i; // -1 entering, 0 centered, +1 exiting
      const abs = Math.abs(delta);

      // 1) Seamless background crossfade
      const bg = bgRefs.current[i];
      if (bg) {
        const bgOp = i === 0 ? 1 : Math.max(0, Math.min(1, 1 + (floatIdx - i)));
        bg.style.opacity = bgOp.toFixed(4);
      }

      // 2) Subtle liquid wave edge curtain sliding on transform ONLY (GPU compositor!)
      const wipe = wipeRefs.current[i];
      if (wipe && i > 0) {
        const frac = floatIdx - (i - 1);
        if (frac > 0.02 && frac < 0.98) {
          const xPct = (frac * 124 - 112).toFixed(2);
          wipe.style.transform = `translate3d(${xPct}%, 0, 0)`;
          wipe.style.opacity = "1";
        } else {
          wipe.style.opacity = "0";
        }
      }

      // 3) Giant stacked wordmarks gliding smoothly in opposite directions
      const wWrap = wordWrapRefs.current[i];
      const wTop = wordTopRefs.current[i];
      const wBot = wordBotRefs.current[i];
      if (wWrap && wTop && wBot) {
        const wOp = Math.max(0, 1 - abs * 1.15);
        wWrap.style.opacity = wOp.toFixed(4);
        wWrap.style.visibility = wOp > 0.005 ? "visible" : "hidden";
        if (wOp > 0.005) {
          const s = (1 + abs * 0.1).toFixed(4);
          wWrap.style.transform = `scale(${s})`;
          wTop.style.transform = `translate3d(${(-delta * 10).toFixed(2)}%, 0, 0)`;
          wBot.style.transform = `translate3d(${(delta * 10).toFixed(2)}%, 0, 0)`;
        }
      }

      // 4) Left editorial copy crossfade + subtle vertical glide
      const copy = copyRefs.current[i];
      if (copy) {
        const cOp = Math.max(0, 1 - abs * 1.55);
        copy.style.opacity = cOp.toFixed(4);
        copy.style.visibility = cOp > 0.005 ? "visible" : "hidden";
        copy.style.pointerEvents = abs < 0.45 ? "auto" : "none";
        if (cOp > 0.005) {
          copy.style.transform = `translate3d(0, calc(-50% + ${(delta * -26).toFixed(1)}px), 0)`;
        }
      }

      // 5) Center photorealistic cone — silky 3D pop-out with ONLY transform & opacity!
      const cone = coneRefs.current[i];
      if (cone) {
        const coneOp = Math.max(0, 1 - abs * 1.12);
        cone.style.opacity = coneOp.toFixed(4);
        cone.style.visibility = coneOp > 0.005 ? "visible" : "hidden";
        if (coneOp > 0.005) {
          const scale = popOutScale(abs).toFixed(4);
          const ty = (delta * -16).toFixed(2);
          const tz = (90 - abs * 210).toFixed(1);
          const ry = (delta * 26).toFixed(2);
          const rz = (delta * -9).toFixed(2);
          const rx = (abs * -8).toFixed(2);
          cone.style.transform = `translate3d(0, ${ty}%, ${tz}px) scale(${scale}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;
        }
      }

      // 6) Active dot indicator
      const dot = dotRefs.current[i];
      if (dot) {
        dot.style.opacity = abs < 0.5 ? "1" : "0.28";
        dot.style.transform = abs < 0.5 ? "scale(1.25)" : "scale(1)";
      }
    }

    // Update React activeIndex ONLY when switching forecast stop (~5 times total)
    const nearest = Math.round(floatIdx);
    if (nearest !== lastIndexRef.current && nearest >= 0 && nearest < count) {
      lastIndexRef.current = nearest;
      if (counterRef.current) {
        counterRef.current.textContent = `${forecasts[nearest].indexLabel} / 0${count}`;
      }
      onActiveChange(nearest);
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Initialize frame 0 cleanly
    applyScrollState(0);

    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.75, // Silky inertial smoothing
      onUpdate: (self) => applyScrollState(self.progress),
    });

    return () => {
      st.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  // Pre-create gsap.quickTo setters for zero-allocation pointer 3D tilt
  useEffect(() => {
    const el = tiltRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rxTo = gsap.quickTo(el, "rotateX", { duration: 0.6, ease: "power3.out" });
    const ryTo = gsap.quickTo(el, "rotateY", { duration: 0.6, ease: "power3.out" });
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });

    const section = el.closest("section");
    if (!section) return;

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      ryTo(nx * 14);
      rxTo(-ny * 9);
      xTo(nx * 20);
      yTo(ny * 12);
    };

    const onLeave = () => {
      rxTo(0);
      ryTo(0);
      xTo(0);
      yTo(0);
    };

    section.addEventListener("mousemove", onMove, { passive: true });
    section.addEventListener("mouseleave", onLeave, { passive: true });
    return () => {
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const scrollToForecast = (idx: number) => {
    const clamped = Math.max(0, Math.min(count - 1, idx));
    const track = trackRef.current;
    if (!track) return;
    const totalScrollable = track.offsetHeight - window.innerHeight;
    const targetY = track.offsetTop + (clamped / (count - 1)) * totalScrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const track = trackRef.current;
      if (!track || window.scrollY > track.offsetHeight) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollToForecast(lastIndexRef.current + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToForecast(lastIndexRef.current - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const repeatedStamp = `${active.stampLabel}${active.stampLabel}`;

  return (
    <div
      id="forecasts"
      ref={trackRef}
      className="relative w-full"
      style={{ height: `${count * 95}svh` }}
    >
      <section
        className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pt-20 pb-6 sm:pt-24 sm:pb-8"
        style={{
          color: active.ink,
          transition: "color 280ms ease",
          perspective: "1400px",
        }}
      >
        {/* Permanently mounted GPU background crossfade layers */}
        {forecasts.map((f, idx) => (
          <div
            key={`bg-${f.id}`}
            ref={(el) => {
              bgRefs.current[idx] = el;
            }}
            className="pointer-events-none absolute inset-0 -z-20"
            style={{
              background: f.bgGradient,
              opacity: idx === 0 ? 1 : 0,
              willChange: "opacity",
            }}
            aria-hidden="true"
          />
        ))}

        {/* GPU-composited wavy liquid edge sweep (pure translate3d — zero clip-path repaint!) */}
        {forecasts.map((f, idx) =>
          idx === 0 ? null : (
            <div
              key={`wipe-${f.id}`}
              ref={(el) => {
                wipeRefs.current[idx] = el;
              }}
              className="pointer-events-none absolute inset-0 -z-10 flex items-stretch opacity-0"
              style={{ willChange: "transform, opacity" }}
              aria-hidden="true"
            >
              <div
                className="h-full flex-1"
                style={{ background: f.bgGradient }}
              />
              <svg
                viewBox="0 0 120 1000"
                preserveAspectRatio="none"
                className="h-full w-20 shrink-0 -ml-px"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`wg-${f.id}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={f.bgBase} />
                    <stop offset="100%" stopColor={f.bgBase} />
                  </linearGradient>
                </defs>
                <path
                  d="M0,0 L72,0 C118,125 22,250 86,375 C132,500 28,625 92,750 C124,860 36,935 76,1000 L0,1000 Z"
                  fill={`url(#wg-${f.id})`}
                />
              </svg>
            </div>
          )
        )}

        {/* Lightweight ambient weather layer */}
        <WeatherAtmosphere id={active.id} />

        {/* Static grain */}
        <div
          className="grain-overlay pointer-events-none absolute inset-0 -z-10 opacity-30"
          aria-hidden="true"
        />

        {/* Giant two-line kinetic backdrop wordmarks */}
        <div
          className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center overflow-hidden select-none"
          aria-hidden="true"
        >
          {forecasts.map((f, idx) => (
            <div
              key={`word-${f.id}`}
              ref={(el) => {
                wordWrapRefs.current[idx] = el;
              }}
              className="absolute inset-0 flex flex-col items-center justify-center"
              style={{
                opacity: idx === 0 ? 1 : 0,
                visibility: idx === 0 ? "visible" : "hidden",
                willChange: "transform, opacity",
              }}
            >
              <div
                ref={(el) => {
                  wordTopRefs.current[idx] = el;
                }}
                className="font-display text-center uppercase leading-[0.80] tracking-[-0.025em] whitespace-nowrap"
                style={{
                  fontSize: "clamp(96px, 21.5vw, 295px)",
                  color: f.wordColor,
                  willChange: "transform",
                }}
              >
                {f.wordTop}
              </div>
              <div
                ref={(el) => {
                  wordBotRefs.current[idx] = el;
                }}
                className="font-display -mt-[0.04em] text-center uppercase leading-[0.80] tracking-[-0.025em] whitespace-nowrap"
                style={{
                  fontSize: "clamp(96px, 21.5vw, 295px)",
                  color: f.wordColor,
                  willChange: "transform",
                }}
              >
                {f.wordBottom}
              </div>
            </div>
          ))}
        </div>

        {/* Main 3-column stage */}
        <div
          className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-4 px-5 sm:px-10 lg:grid-cols-12"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* LEFT EDITORIAL COLUMN */}
          <div className="order-2 relative min-h-[210px] lg:order-1 lg:col-span-4 lg:min-h-[340px]">
            {forecasts.map((f, idx) => (
              <div
                key={`copy-${f.id}`}
                ref={(el) => {
                  copyRefs.current[idx] = el;
                }}
                className="absolute inset-x-0 top-1/2 flex flex-col items-start pr-4"
                style={{
                  opacity: idx === 0 ? 1 : 0,
                  visibility: idx === 0 ? "visible" : "hidden",
                  pointerEvents: idx === 0 ? "auto" : "none",
                  transform: "translate3d(0, -50%, 0)",
                  willChange: "transform, opacity",
                }}
              >
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase opacity-75">
                  FORECAST {f.indexLabel} / 0{count} · {f.name}
                </p>
                <h1 className="font-display mt-2.5 text-[clamp(38px,4.8vw,68px)] uppercase leading-[0.9] tracking-[-0.015em]">
                  <span className="block">{f.headline[0]}</span>
                  <span className="block">{f.headline[1]}</span>
                </h1>
                <p
                  className="mt-4 max-w-[330px] text-sm leading-relaxed sm:text-[15px]"
                  style={{ color: f.mutedInk }}
                >
                  <strong className="font-semibold" style={{ color: f.ink }}>
                    {f.lead}
                  </strong>{" "}
                  {f.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {f.notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide backdrop-blur-sm"
                      style={{
                        backgroundColor: f.pillBg,
                        borderColor: f.pillBorder,
                        color: f.ink,
                      }}
                    >
                      {note}
                    </span>
                  ))}
                </div>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onBuildForecast(f)}
                    className="group inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:px-6 sm:py-3 sm:text-[13px]"
                    style={{
                      backgroundColor: f.isDark
                        ? "rgba(255,255,255,0.12)"
                        : "rgba(0,0,0,0.06)",
                      borderColor: f.isDark
                        ? "rgba(255,255,255,0.45)"
                        : "rgba(0,0,0,0.28)",
                      color: f.ink,
                    }}
                  >
                    <span>{f.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* CENTER 3D PHOTOREALISTIC CONE STAGE */}
          <div
            className="order-1 flex items-center justify-center lg:order-2 lg:col-span-5"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              ref={tiltRef}
              className="relative flex h-[360px] w-full max-w-[360px] items-center justify-center sm:h-[500px] sm:max-w-[490px] lg:h-[640px] lg:max-w-[600px]"
              style={{ transformStyle: "preserve-3d", willChange: "transform" }}
            >
              {forecasts.map((f, idx) => (
                <div
                  key={`cone-${f.id}`}
                  ref={(el) => {
                    coneRefs.current[idx] = el;
                  }}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  style={{
                    opacity: idx === 0 ? 1 : 0,
                    visibility: idx === 0 ? "visible" : "hidden",
                    transformStyle: "preserve-3d",
                    willChange: "transform, opacity",
                  }}
                >
                  <img
                    src={f.image}
                    alt={`${f.name} — ${f.lead}`}
                    className="max-h-[96%] max-w-[96%] select-none object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.34)]"
                    draggable={false}
                    loading="eager"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT METEOROLOGY STAMP & SPECS */}
          <div className="order-3 hidden flex-col items-end justify-center gap-7 lg:col-span-3 lg:flex">
            <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
              <div
                ref={stampRingRef}
                className="absolute inset-0"
                style={{ willChange: "transform" }}
              >
                <svg
                  viewBox="0 0 140 140"
                  className="animate-slow-spin h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="stamp-circle-path"
                      d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                    />
                  </defs>
                  <circle
                    cx="70"
                    cy="70"
                    r="64"
                    fill="none"
                    stroke={active.pillBorder}
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <text
                    fill={active.ink}
                    fontSize="7.5"
                    fontWeight="600"
                    letterSpacing="2.2"
                    opacity="0.78"
                  >
                    <textPath href="#stamp-circle-path" startOffset="0%">
                      {repeatedStamp}
                    </textPath>
                  </text>
                </svg>
              </div>
              <div className="relative z-10 flex flex-col items-center leading-none">
                <span
                  className="font-display text-3xl tracking-tight sm:text-[34px]"
                  style={{ color: active.ink }}
                >
                  {active.temp}
                </span>
                <span
                  className="mt-0.5 text-[9px] font-semibold tracking-[0.2em] uppercase opacity-65"
                  style={{ color: active.ink }}
                >
                  SERVED
                </span>
              </div>
            </div>

            <dl
              className="grid grid-cols-2 gap-x-6 gap-y-3 text-right text-[11px] leading-tight transition-colors duration-250"
              style={{ color: active.ink }}
            >
              <dt className="font-semibold tracking-[0.18em] uppercase opacity-55">
                TEMP
              </dt>
              <dd className="font-semibold">{active.tempValue}</dd>

              <dt className="font-semibold tracking-[0.18em] uppercase opacity-55">
                TEXTURE
              </dt>
              <dd className="font-semibold">{active.texture}</dd>

              <dt className="font-semibold tracking-[0.18em] uppercase opacity-55">
                SCOOPS
              </dt>
              <dd className="font-semibold">{active.scoops}</dd>

              <dt className="font-semibold tracking-[0.18em] uppercase opacity-55">
                BEST FOR
              </dt>
              <dd className="font-semibold">{active.bestFor}</dd>
            </dl>
          </div>
        </div>

        {/* BOTTOM SCROLL PROGRESS & CONTROLS */}
        <div className="relative z-20 mx-auto mt-2 flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-10">
          <div className="flex items-center gap-4">
            <span
              ref={counterRef}
              className="font-mono text-xs font-semibold tracking-wider tabular-nums"
            >
              {active.indexLabel} / 0{count}
            </span>
            <div className="relative flex items-center gap-2">
              <div
                className="relative h-[2px] w-28 overflow-hidden rounded-full sm:w-40"
                style={{ backgroundColor: active.pillBorder }}
              >
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left rounded-full"
                  style={{
                    backgroundColor: active.ink,
                    transform: "scaleX(0)",
                    willChange: "transform",
                  }}
                />
              </div>
              <div className="hidden items-center gap-1.5 sm:flex">
                {forecasts.map((f, idx) => (
                  <button
                    key={f.id}
                    ref={(el) => {
                      dotRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-label={`Jump to ${f.name}`}
                    onClick={() => scrollToForecast(idx)}
                    className="h-2 w-2 rounded-full transition-transform duration-200 hover:scale-125"
                    style={{
                      backgroundColor: active.ink,
                      opacity: idx === 0 ? 1 : 0.28,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="hidden text-[10px] font-semibold tracking-[0.26em] uppercase opacity-60 md:block">
            SCROLL TO CHANGE THE WEATHER
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollToForecast(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous forecast"
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-200 hover:scale-105 active:scale-95 disabled:opacity-35"
              style={{
                borderColor: active.pillBorder,
                backgroundColor: active.pillBg,
                color: active.ink,
              }}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToForecast(activeIndex + 1)}
              disabled={activeIndex === count - 1}
              aria-label="Next forecast"
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-200 hover:scale-105 active:scale-95 disabled:opacity-35"
              style={{
                borderColor: active.ink,
                backgroundColor: active.ink,
                color: active.isDark ? "#110A42" : "#FFFFFF",
              }}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
