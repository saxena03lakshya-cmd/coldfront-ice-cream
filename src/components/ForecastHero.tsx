"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Forecast } from "@/data/forecasts";
import TempStamp from "./TempStamp";
import WeatherAtmosphere from "./WeatherAtmosphere";

gsap.registerPlugin(ScrollTrigger);

interface ForecastHeroProps {
  forecasts: Forecast[];
  activeIndex: number;
  onActiveChange: (index: number) => void;
  onBuildForecast: (forecast: Forecast) => void;
}

/**
 * Generates an organic wavy vertical clip-path polygon matching the liquid-melt
 * wipe transition seen in the reference reel (sweeping left -> right with soft waves).
 * progress: 0 = hidden off-left, 1 = completely covering viewport.
 */
function liquidWaveClipPath(progress: number): string {
  if (progress <= 0.001) return "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)";
  if (progress >= 0.999) return "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

  const baseX = progress * 116 - 8; // sweeps -8% -> 108%
  const amp = 8.5 * Math.sin(progress * Math.PI); // peaks mid-transition, flattens at ends
  const pts: string[] = ["0% 0%"];
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = t * 100;
    const wave =
      Math.sin(t * Math.PI * 3.2 + progress * 6.0) * amp +
      Math.cos(t * Math.PI * 6.0 - progress * 4.0) * (amp * 0.42);
    const x = Math.max(0, Math.min(100, baseX + wave));
    pts.push(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  }
  pts.push("0% 100%");
  return `polygon(${pts.join(", ")})`;
}

/**
 * Smooth 3D pop-out curve: as the cone enters (delta goes -1 -> 0), it jumps
 * sharply forward out of the screen (scale 0.56 -> 1.12 -> 1.0, translateZ 0 -> 140px).
 */
function popOutScale(absDelta: number): number {
  if (absDelta >= 1) return 0.56;
  const t = 1 - absDelta; // 0 at edge, 1 at center
  // Smooth ease-out-back overshoot peak near t = 0.85
  const overshoot = Math.sin(t * Math.PI) * 0.14 * t;
  return 0.58 + t * 0.46 + overshoot;
}

export default function ForecastHero({
  forecasts,
  activeIndex,
  onActiveChange,
  onBuildForecast,
}: ForecastHeroProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const stampRotateRef = useRef<HTMLDivElement>(null);
  const [scrollProg, setScrollProg] = useState(0); // 0 .. count - 1
  const lastIndexRef = useRef(activeIndex);

  const count = forecasts.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.45,
      onUpdate: (self) => {
        const floatIdx = self.progress * (count - 1);
        setScrollProg(floatIdx);

        if (stampRotateRef.current) {
          gsap.set(stampRotateRef.current, {
            rotation: self.progress * 420,
          });
        }

        const nearest = Math.round(floatIdx);
        if (nearest !== lastIndexRef.current && nearest >= 0 && nearest < count) {
          lastIndexRef.current = nearest;
          onActiveChange(nearest);
        }
      },
    });

    return () => {
      st.kill();
    };
  }, [count, onActiveChange]);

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

  // Dramatic 3D mouse-move tilt + lift out of screen
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!tiltRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(tiltRef.current, {
      rotateY: nx * 18,
      rotateX: -ny * 12,
      z: 60,
      x: nx * 24,
      y: ny * 16,
      duration: 0.65,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    if (!tiltRef.current) return;
    gsap.to(tiltRef.current, {
      rotateY: 0,
      rotateX: 0,
      z: 0,
      x: 0,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const baseIdx = Math.floor(scrollProg);
  const nextIdx = Math.min(count - 1, baseIdx + 1);
  const frac = scrollProg - baseIdx; // 0..1 liquid wipe progress between baseIdx and nextIdx
  const baseForecast = forecasts[baseIdx];
  const nextForecast = forecasts[nextIdx];
  const active = forecasts[activeIndex];
  const progressPct = (scrollProg / (count - 1)) * 100;

  return (
    <div
      id="forecasts"
      ref={trackRef}
      className="relative w-full"
      style={{ height: `${count * 100}svh` }}
    >
      <section
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pt-20 pb-6 sm:pt-24 sm:pb-8"
        style={{
          color: active.ink,
          transition: "color 320ms ease",
          perspective: "1400px",
        }}
      >
        {/* BASE forecast background */}
        <div
          className="pointer-events-none absolute inset-0 -z-20"
          style={{ background: baseForecast.bgGradient }}
          aria-hidden="true"
        />

        {/* LIQUID-MELT WAVE WIPE revealing the next forecast color underneath */}
        {nextIdx !== baseIdx && frac > 0.01 && (
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background: nextForecast.bgGradient,
              clipPath: liquidWaveClipPath(frac),
              WebkitClipPath: liquidWaveClipPath(frac),
              willChange: "clip-path",
            }}
            aria-hidden="true"
          />
        )}

        {/* Glowing liquid edge mist sweep */}
        {nextIdx !== baseIdx && frac > 0.02 && frac < 0.98 && (
          <div
            className="pointer-events-none absolute inset-y-0 -z-10 w-36 blur-[44px]"
            style={{
              left: `calc(${frac * 100}% - 72px)`,
              background: nextForecast.glowColor,
              opacity: Math.sin(frac * Math.PI) * 0.9,
              willChange: "left, opacity",
            }}
            aria-hidden="true"
          />
        )}

        {/* Weather-specific atmospheric effects (rain, lightning, sun rays, motes) */}
        <WeatherAtmosphere id={active.id} />

        {/* Ambient atmosphere radial bloom behind cone */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[125px] transition-colors duration-500"
          style={{ backgroundColor: active.glowColor }}
          aria-hidden="true"
        />
        <div
          className="grain-overlay pointer-events-none absolute inset-0 -z-10 opacity-35"
          aria-hidden="true"
        />

        {/* GIANT TWO-LINE KINETIC WORDMARKS (behind the cone!) */}
        <div
          className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center overflow-hidden select-none"
          aria-hidden="true"
        >
          {forecasts.map((f, idx) => {
            const delta = scrollProg - idx;
            const abs = Math.abs(delta);
            const opacity = Math.max(0, 1 - abs * 1.15);
            if (opacity <= 0.01) return null;
            const wordScale = 1 + abs * 0.14;
            return (
              <div
                key={`word-${f.id}`}
                className="absolute inset-0 flex flex-col items-center justify-center"
                style={{
                  opacity,
                  transform: `scale(${wordScale})`,
                  willChange: "transform, opacity",
                }}
              >
                <div
                  className="font-display text-center uppercase leading-[0.79] tracking-[-0.025em] whitespace-nowrap"
                  style={{
                    fontSize: "clamp(108px, 25vw, 325px)",
                    color: f.wordColor,
                    transform: `translate3d(${-delta * 14}%, 0, 0)`,
                  }}
                >
                  {f.wordTop}
                </div>
                <div
                  className="font-display -mt-[0.04em] text-center uppercase leading-[0.79] tracking-[-0.025em] whitespace-nowrap"
                  style={{
                    fontSize: "clamp(108px, 25vw, 325px)",
                    color: f.wordColor,
                    transform: `translate3d(${delta * 14}%, 0, 0)`,
                  }}
                >
                  {f.wordBottom}
                </div>
              </div>
            );
          })}
        </div>

        {/* MAIN 3-COLUMN STAGE GRID */}
        <div
          className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-4 px-5 sm:px-10 lg:grid-cols-12"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* LEFT EDITORIAL COLUMN with clipped upward headline reveal */}
          <div className="order-2 relative min-h-[210px] lg:order-1 lg:col-span-4 lg:min-h-[320px]">
            {forecasts.map((f, idx) => {
              const delta = scrollProg - idx;
              const abs = Math.abs(delta);
              const opacity = Math.max(0, 1 - abs * 1.65);
              const isInteractive = abs < 0.45;
              if (opacity <= 0.01) return null;
              const revealPct = Math.min(100, abs * 130);
              return (
                <div
                  key={`copy-${f.id}`}
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-start"
                  style={{
                    opacity,
                    transform: `translate3d(0, calc(-50% + ${delta * -42}px), 0)`,
                    pointerEvents: isInteractive ? "auto" : "none",
                    willChange: "transform, opacity",
                  }}
                >
                  <p className="text-[11px] font-semibold tracking-[0.22em] uppercase opacity-75">
                    FORECAST {f.indexLabel} / 0{count} · {f.name}
                  </p>
                  <div className="mt-2.5 overflow-hidden">
                    <h1
                      className="font-display text-[clamp(38px,5.2vw,72px)] uppercase leading-[0.89] tracking-[-0.015em]"
                      style={{
                        clipPath: `inset(0 0 ${revealPct * 0.65}% 0)`,
                        transform: `translate3d(0, ${delta * -18}px, 0)`,
                      }}
                    >
                      <span className="block">{f.headline[0]}</span>
                      <span className="block">{f.headline[1]}</span>
                    </h1>
                  </div>
                  <p
                    className="mt-3.5 max-w-[360px] text-sm leading-relaxed sm:text-[15px]"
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
                      className="group inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] sm:px-6 sm:py-3 sm:text-[13px]"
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
              );
            })}
          </div>

          {/* CENTER 3D "JUMP OUT OF SCREEN" CONE STAGE */}
          <div
            className="order-1 flex items-center justify-center lg:order-2 lg:col-span-5"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              ref={tiltRef}
              className="relative flex h-[360px] w-full max-w-[360px] items-center justify-center sm:h-[500px] sm:max-w-[490px] lg:h-[650px] lg:max-w-[610px]"
              style={{ transformStyle: "preserve-3d", willChange: "transform" }}
            >
              {forecasts.map((f, idx) => {
                const delta = scrollProg - idx; // -1 entering, 0 centered, +1 leaving
                const abs = Math.abs(delta);
                const opacity = Math.max(0, 1 - abs * 1.18);
                if (opacity <= 0.01) return null;

                // TRUE 3D POP-OUT: lifts toward the viewer with overshoot + tilt + growing shadow!
                const scale = popOutScale(abs);
                const translateZ = Math.max(-220, 160 - abs * 360);
                const translateY = delta * -22;
                const rotateZ = delta * -14;
                const rotateY = delta * 34;
                const rotateX = Math.abs(delta) * -12;
                const blurPx = abs > 0.35 ? (abs - 0.35) * 8 : 0;

                return (
                  <div
                    key={`cone-${f.id}`}
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    style={{
                      opacity,
                      transform: `translate3d(0, ${translateY}%, ${translateZ}px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
                      filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
                      transformStyle: "preserve-3d",
                      willChange: "transform, opacity, filter",
                    }}
                  >
                    <img
                      src={f.image}
                      alt={`${f.name} — ${f.lead}`}
                      className={`max-h-[98%] max-w-[98%] select-none object-contain ${
                        f.isCutout
                          ? "drop-shadow-[0_48px_68px_rgba(0,0,0,0.48)]"
                          : "cone-stage-mask rounded-full"
                      }`}
                      draggable={false}
                      loading={idx <= 1 ? "eager" : "lazy"}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT METEOROLOGY STAMP & MICRO-SPECS */}
          <div className="order-3 hidden flex-col items-end justify-center gap-7 lg:col-span-3 lg:flex">
            <div ref={stampRotateRef} style={{ willChange: "transform" }}>
              <TempStamp
                temp={active.temp}
                label={active.stampLabel}
                ink={active.ink}
                borderColor={active.pillBorder}
              />
            </div>

            <dl
              className="grid grid-cols-2 gap-x-6 gap-y-3 text-right text-[11px] leading-tight transition-colors duration-300"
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

        {/* BOTTOM SCROLL PROGRESS & CONTROLS BAR */}
        <div className="relative z-20 mx-auto mt-2 flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-10">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-semibold tracking-wider tabular-nums">
              {active.indexLabel} / 0{count}
            </span>
            <div className="relative flex items-center gap-2">
              <div
                className="relative h-[2px] w-28 overflow-hidden rounded-full sm:w-40"
                style={{ backgroundColor: active.pillBorder }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: active.ink,
                    willChange: "width",
                  }}
                />
              </div>
              <div className="hidden items-center gap-1.5 sm:flex">
                {forecasts.map((f, idx) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-label={`Jump to ${f.name}`}
                    onClick={() => scrollToForecast(idx)}
                    className="h-2 w-2 rounded-full transition-transform duration-200 hover:scale-125"
                    style={{
                      backgroundColor: active.ink,
                      opacity: idx === activeIndex ? 1 : 0.25,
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
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-35"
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
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-35"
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
