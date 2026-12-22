"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Forecast } from "@/data/forecasts";
import TempStamp from "./TempStamp";

gsap.registerPlugin(ScrollTrigger);

interface ForecastHeroProps {
  forecasts: Forecast[];
  activeIndex: number;
  onActiveChange: (index: number) => void;
  onBuildForecast: (forecast: Forecast) => void;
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
  const [scrollProg, setScrollProg] = useState(0); // 0 to forecasts.length - 1
  const lastIndexRef = useRef(activeIndex);

  const count = forecasts.length;

  // Bind continuous scroll progress across the 600svh sticky track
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
            rotation: self.progress * 360,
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

  // Keyboard arrow navigation scrolls smoothly between forecasts while near the hero
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const track = trackRef.current;
      if (!track || window.scrollY > track.offsetHeight) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          scrollToForecast(lastIndexRef.current + 1);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToForecast(lastIndexRef.current - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // Subtle 3D mouse-move tilt on the cone stage
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!tiltRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(tiltRef.current, {
      rotateY: nx * 12,
      rotateX: -ny * 8,
      x: nx * 18,
      y: ny * 12,
      duration: 0.7,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    if (!tiltRef.current) return;
    gsap.to(tiltRef.current, {
      rotateY: 0,
      rotateX: 0,
      x: 0,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const active = forecasts[activeIndex];
  const progressPct = (scrollProg / (count - 1)) * 100;

  return (
    <div
      id="forecasts"
      ref={trackRef}
      className="relative w-full"
      style={{ height: `${count * 95}svh` }}
    >
      {/* Sticky full-viewport cinematic stage */}
      <section
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pt-20 pb-6 sm:pt-24 sm:pb-8"
        style={{
          color: active.ink,
          transition: "color 350ms ease",
          perspective: "1200px",
        }}
      >
        {/* Crossfading seamless background layers driven continuously by scroll */}
        {forecasts.map((f, idx) => {
          const delta = Math.abs(scrollProg - idx);
          const opacity = Math.max(0, 1 - delta);
          if (opacity <= 0.005) return null;
          return (
            <div
              key={`bg-${f.id}`}
              className="pointer-events-none absolute inset-0 -z-20"
              style={{
                background: f.bgGradient,
                opacity,
                willChange: "opacity",
              }}
              aria-hidden="true"
            />
          );
        })}

        {/* Ambient atmosphere radial bloom behind cone */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-colors duration-500"
          style={{ backgroundColor: active.glowColor }}
          aria-hidden="true"
        />
        <div
          className="grain-overlay pointer-events-none absolute inset-0 -z-10 opacity-35"
          aria-hidden="true"
        />

        {/* Giant two-line kinetic backdrop wordmarks (scroll-linked horizontal glide!) */}
        <div
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
          aria-hidden="true"
        >
          {forecasts.map((f, idx) => {
            const delta = scrollProg - idx;
            const abs = Math.abs(delta);
            const opacity = Math.max(0, 1 - abs * 1.15);
            if (opacity <= 0.01) return null;
            return (
              <div
                key={`word-${f.id}`}
                className="absolute inset-0 flex flex-col items-center justify-center"
                style={{ opacity, willChange: "transform, opacity" }}
              >
                <div
                  className="font-display text-center uppercase leading-[0.80] tracking-[-0.025em] whitespace-nowrap"
                  style={{
                    fontSize: "clamp(104px, 24vw, 315px)",
                    color: f.wordColor,
                    transform: `translate3d(${-delta * 10}%, 0, 0)`,
                  }}
                >
                  {f.wordTop}
                </div>
                <div
                  className="font-display -mt-[0.04em] text-center uppercase leading-[0.80] tracking-[-0.025em] whitespace-nowrap"
                  style={{
                    fontSize: "clamp(104px, 24vw, 315px)",
                    color: f.wordColor,
                    transform: `translate3d(${delta * 10}%, 0, 0)`,
                  }}
                >
                  {f.wordBottom}
                </div>
              </div>
            );
          })}
        </div>

        {/* Main 3-column stage grid */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-4 px-5 sm:px-10 lg:grid-cols-12">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="order-2 relative min-h-[210px] lg:order-1 lg:col-span-4 lg:min-h-[320px]">
            {forecasts.map((f, idx) => {
              const delta = scrollProg - idx;
              const abs = Math.abs(delta);
              const opacity = Math.max(0, 1 - abs * 1.55);
              const isInteractive = abs < 0.45;
              if (opacity <= 0.01) return null;
              return (
                <div
                  key={`copy-${f.id}`}
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-start"
                  style={{
                    opacity,
                    transform: `translate3d(0, calc(-50% + ${delta * -36}px), 0)`,
                    pointerEvents: isInteractive ? "auto" : "none",
                    willChange: "transform, opacity",
                  }}
                >
                  <p className="text-[11px] font-semibold tracking-[0.22em] uppercase opacity-75">
                    FORECAST {f.indexLabel} / 0{count} · {f.name}
                  </p>
                  <h1 className="font-display mt-2.5 text-[clamp(38px,5.2vw,72px)] uppercase leading-[0.89] tracking-[-0.015em]">
                    <span className="block">{f.headline[0]}</span>
                    <span className="block">{f.headline[1]}</span>
                  </h1>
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

          {/* CENTER PHOTOREALISTIC CONE STAGE */}
          <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-5">
            <div
              ref={tiltRef}
              className="relative flex h-[340px] w-full max-w-[340px] items-center justify-center sm:h-[480px] sm:max-w-[460px] lg:h-[620px] lg:max-w-[580px]"
              style={{ transformStyle: "preserve-3d", willChange: "transform" }}
            >
              {forecasts.map((f, idx) => {
                const delta = scrollProg - idx; // negative when coming up, 0 when centered, positive when leaving
                const abs = Math.abs(delta);
                const opacity = Math.max(0, 1 - abs * 1.25);
                if (opacity <= 0.01) return null;

                const scale = Math.max(0.72, 1.04 - abs * 0.24);
                const translateY = delta * -18; // vh-like smooth vertical sweep
                const rotateZ = delta * -10; // smooth 3D rotation as you scroll!
                const rotateY = delta * 24;

                return (
                  <div
                    key={`cone-${f.id}`}
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    style={{
                      opacity,
                      transform: `translate3d(0, ${translateY}%, 0) scale(${scale}) rotateZ(${rotateZ}deg) rotateY(${rotateY}deg)`,
                      willChange: "transform, opacity",
                    }}
                  >
                    <img
                      src={f.image}
                      alt={`${f.name} — ${f.lead}`}
                      className={`max-h-[96%] max-w-[96%] select-none object-contain ${
                        f.isCutout
                          ? "drop-shadow-[0_34px_52px_rgba(0,0,0,0.38)]"
                          : "cone-stage-mask rounded-full"
                      }`}
                      draggable={false}
                      loading={idx === 0 ? "eager" : "lazy"}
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
          {/* Continuous scroll progress counter & clickable track */}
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

          {/* Prev / Next scroll-to-forecast controls */}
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
