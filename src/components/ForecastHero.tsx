"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Forecast } from "@/data/forecasts";
import ForecastConeArt from "./ForecastConeArt";
import TempStamp from "./TempStamp";

interface ForecastHeroProps {
  forecasts: Forecast[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onBuildForecast: (forecast: Forecast) => void;
}

export default function ForecastHero({
  forecasts,
  activeIndex,
  onSelectIndex,
  onBuildForecast,
}: ForecastHeroProps) {
  const active = forecasts[activeIndex];
  const stageRef = useRef<HTMLElement>(null);
  const coneWrapRef = useRef<HTMLDivElement>(null);
  const wordTopRef = useRef<HTMLDivElement>(null);
  const wordBottomRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const prev = () => onSelectIndex((activeIndex - 1 + forecasts.length) % forecasts.length);
  const next = () => onSelectIndex((activeIndex + 1) % forecasts.length);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight") {
        onSelectIndex((activeIndex + 1) % forecasts.length);
      } else if (e.key === "ArrowLeft") {
        onSelectIndex((activeIndex - 1 + forecasts.length) % forecasts.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, forecasts.length, onSelectIndex]);

  // Animate forecast transitions via GSAP
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (wordTopRef.current && wordBottomRef.current) {
        tl.fromTo(
          wordTopRef.current,
          { xPercent: -5, opacity: 0.25 },
          { xPercent: 0, opacity: 1, duration: 0.85 },
          0
        ).fromTo(
          wordBottomRef.current,
          { xPercent: 5, opacity: 0.25 },
          { xPercent: 0, opacity: 1, duration: 0.85 },
          0.04
        );
      }

      if (coneWrapRef.current) {
        tl.fromTo(
          coneWrapRef.current,
          { scale: 0.88, y: 24, rotation: -4, opacity: 0 },
          { scale: 1, y: 0, rotation: 0, opacity: 1, duration: 0.78, ease: "back.out(1.25)" },
          0
        );
        const floats = coneWrapRef.current.querySelectorAll(".float-el");
        if (floats.length) {
          tl.fromTo(
            floats,
            { scale: 0.5, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.65, stagger: 0.045, ease: "back.out(1.5)" },
            0.12
          );
        }
      }

      if (contentRef.current) {
        const items = contentRef.current.querySelectorAll("[data-stagger]");
        tl.fromTo(
          items,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.05 },
          0.06
        );
      }

      if (stampRef.current) {
        tl.fromTo(
          stampRef.current,
          { scale: 0.84, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6 },
          0.12
        );
      }
    });

    return () => mm.revert();
  }, [activeIndex]);

  // Subtle pointer parallax on desktop
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!stageRef.current || !coneWrapRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(coneWrapRef.current, {
      x: nx * 18,
      y: ny * 12,
      rotation: nx * 2.4,
      duration: 0.8,
      ease: "power2.out",
      overwrite: "auto",
    });

    const floats = coneWrapRef.current.querySelectorAll<SVGGElement>(".float-el");
    floats.forEach((el) => {
      const depth = parseFloat(el.dataset.depth || "1");
      gsap.to(el, {
        x: nx * 26 * depth,
        y: ny * 22 * depth,
        duration: 0.9,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  };

  const handleMouseLeave = () => {
    if (!coneWrapRef.current) return;
    gsap.to(coneWrapRef.current, {
      x: 0,
      y: 0,
      rotation: 0,
      duration: 1,
      ease: "power3.out",
      overwrite: "auto",
    });
    const floats = coneWrapRef.current.querySelectorAll<SVGGElement>(".float-el");
    floats.forEach((el) => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 1,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  };

  return (
    <section
      id="forecasts"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (delta > 50) prev();
        if (delta < -50) next();
        touchStartX.current = null;
      }}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-20 pb-6 transition-[background] duration-700 sm:pt-24 sm:pb-8"
      style={{
        background: active.bgGradient,
        color: active.ink,
      }}
    >
      {/* Subtle radial atmosphere glow behind center cone */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px] transition-colors duration-700"
        style={{ backgroundColor: active.glowColor }}
        aria-hidden="true"
      />
      <div
        className="grain-overlay pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />

      {/* Giant Two-Line Backdrop Wordmark */}
      <div
        className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center overflow-hidden select-none"
        aria-hidden="true"
      >
        <div
          ref={wordTopRef}
          className="font-display text-center uppercase leading-[0.82] tracking-[-0.025em] whitespace-nowrap"
          style={{
            fontSize: "clamp(108px, 24vw, 310px)",
            color: active.wordColor,
          }}
        >
          {active.wordTop}
        </div>
        <div
          ref={wordBottomRef}
          className="font-display -mt-[0.04em] text-center uppercase leading-[0.82] tracking-[-0.025em] whitespace-nowrap"
          style={{
            fontSize: "clamp(108px, 24vw, 310px)",
            color: active.wordColor,
          }}
        >
          {active.wordBottom}
        </div>
      </div>

      {/* Main Stage Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-6 px-5 sm:px-10 lg:grid-cols-12">
        {/* LEFT EDITORIAL COLUMN */}
        <div
          ref={contentRef}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-4"
        >
          <p
            data-stagger
            className="text-[11px] font-semibold tracking-[0.22em] uppercase opacity-75"
          >
            FORECAST {active.indexLabel} / 0{forecasts.length} · {active.name}
          </p>

          <h1
            data-stagger
            className="font-display mt-3 text-[clamp(44px,5.2vw,72px)] uppercase leading-[0.9] tracking-[-0.015em]"
          >
            <span className="block">{active.headline[0]}</span>
            <span className="block">{active.headline[1]}</span>
          </h1>

          <p
            data-stagger
            className="mt-4 max-w-[360px] text-sm leading-relaxed sm:text-[15px]"
            style={{ color: active.mutedInk }}
          >
            <strong className="font-semibold" style={{ color: active.ink }}>
              {active.lead}
            </strong>{" "}
            {active.description}
          </p>

          {/* Flavor notes pills */}
          <div data-stagger className="mt-5 flex flex-wrap gap-2">
            {active.notes.map((note) => (
              <span
                key={note}
                className="rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide"
                style={{
                  backgroundColor: active.pillBg,
                  borderColor: active.pillBorder,
                  color: active.ink,
                }}
              >
                {note}
              </span>
            ))}
          </div>

          {/* Primary forecast CTA */}
          <div data-stagger className="mt-6">
            <button
              type="button"
              onClick={() => onBuildForecast(active)}
              className="group inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] sm:px-6 sm:py-3 sm:text-[13px]"
              style={{
                backgroundColor: active.isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.06)",
                borderColor: active.isDark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.28)",
                color: active.ink,
              }}
            >
              <span>{active.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* CENTER CONE HERO */}
        <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-5">
          <div
            ref={coneWrapRef}
            className="animate-cone-drift relative aspect-square w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[540px]"
          >
            <ForecastConeArt
              id={active.id}
              className="h-full w-full drop-shadow-[0_32px_50px_rgba(0,0,0,0.24)]"
            />
          </div>
        </div>

        {/* RIGHT METEOROLOGY STAMP & SPECS */}
        <div
          ref={stampRef}
          className="order-3 hidden flex-col items-end justify-center gap-7 lg:col-span-3 lg:flex"
        >
          <TempStamp
            temp={active.temp}
            label={active.stampLabel}
            ink={active.ink}
            borderColor={active.pillBorder}
          />

          <dl
            className="grid grid-cols-2 gap-x-6 gap-y-3 text-right text-[11px] leading-tight"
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

      {/* BOTTOM CONTROLS BAR */}
      <div className="relative z-20 mx-auto mt-4 flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-10">
        {/* Progress counter & clickable forecast bars */}
        <div className="flex items-center gap-3.5">
          <span className="font-mono text-xs font-semibold tracking-wider tabular-nums">
            {active.indexLabel} / 0{forecasts.length}
          </span>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Select forecast">
            {forecasts.map((f, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View forecast ${f.indexLabel}: ${f.name}`}
                  onClick={() => onSelectIndex(idx)}
                  className="group relative py-2 focus:outline-none"
                >
                  <span
                    className="block h-[3px] rounded-full transition-all duration-300"
                    style={{
                      width: isCurrent ? "32px" : "12px",
                      backgroundColor: active.ink,
                      opacity: isCurrent ? 1 : 0.28,
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Center subtle hint */}
        <p className="hidden text-[10px] font-semibold tracking-[0.26em] uppercase opacity-55 md:block">
          USE ARROWS OR CLICK TO CHANGE THE WEATHER
        </p>

        {/* Prev / Next circular controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous forecast"
            className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 hover:scale-105 active:scale-95"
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
            onClick={next}
            aria-label="Next forecast"
            className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 hover:scale-105 active:scale-95"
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
  );
}
