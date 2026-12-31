"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal } from "lucide-react";
import type { Forecast } from "@/data/forecasts";

interface CollectionSectionProps {
  forecasts: Forecast[];
  activeId: string;
  onPreview: (index: number) => void;
  onBuild: (forecast: Forecast) => void;
}

export default function CollectionSection({
  forecasts,
  onPreview,
  onBuild,
}: CollectionSectionProps) {
  const count = forecasts.length;
  const stepDeg = 360 / count;

  const [angle, setAngle] = useState(0); // current ring rotation in degrees
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);

  // Smooth slow auto-orbit when idle
  useEffect(() => {
    if (dragging || hovered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setAngle((prev) => prev - 0.14);
    }, 16);
    return () => window.clearInterval(id);
  }, [dragging, hovered]);

  // Compute front-most forecast index from current angle
  const normalized = ((-angle % 360) + 360) % 360;
  const frontIdx = Math.round(normalized / stepDeg) % count;
  const front = forecasts[frontIdx];

  const snapTo = (idx: number) => {
    const target = -idx * stepDeg;
    // Choose shortest rotation path
    const diff = ((((target - angle) % 360) + 540) % 360) - 180;
    setAngle((prev) => prev + diff);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    dragStartX.current = e.clientX;
    dragStartAngle.current = angle;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX.current;
    setAngle(dragStartAngle.current + dx * 0.35);
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    // Snap cleanly to nearest cone
    const nearest = Math.round((-angle) / stepDeg) * stepDeg;
    setAngle(-nearest);
  };

  return (
    <section
      id="collection"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#07060F] py-20 text-[#F5F3FF] select-none sm:py-24"
    >
      {/* Dynamic radiant 3D spotlight matching the front-most cone */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: `${front.scoopHex}38` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#090811] to-transparent"
        aria-hidden="true"
      />

      {/* Top Header */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-end sm:px-10">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.26em] text-[#A78BFA] uppercase">
            INTERACTIVE 3D ARCHIVE · DRAG TO ORBIT
          </p>
          <h2 className="font-display mt-2 text-[clamp(44px,5.8vw,84px)] uppercase leading-[0.86] tracking-[-0.02em]">
            SPIN THE FORECAST
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-white/75 uppercase">
          <MoveHorizontal className="h-3.5 w-3.5 text-[#C4B5FD]" />
          <span>Drag or click arrows</span>
        </div>
      </div>

      {/* TRUE 3D CYLINDRICAL ORBITING STAGE */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`relative z-10 my-6 flex h-[430px] w-full items-center justify-center sm:h-[510px] ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ perspective: "1450px" }}
      >
        {/* Two angled spinning 3D orbital rings around the cone cylinder */}
        <div
          className="orbit-ring-spin pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] max-w-[96vw] rounded-full border border-white/15"
          aria-hidden="true"
        />
        <div
          className="orbit-ring-spin-reverse pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] max-w-[82vw] rounded-full border border-dashed border-[#A78BFA]/35"
          aria-hidden="true"
        />

        {/* Floating 3D crystalline shard accents */}
        <div
          className="prism-float-a pointer-events-none absolute left-[10%] top-[16%] h-6 w-6 border border-white/30 bg-white/10 backdrop-blur-sm"
          aria-hidden="true"
        />
        <div
          className="prism-float-b pointer-events-none absolute right-[12%] top-[22%] h-8 w-8 border border-[#A78BFA]/40 bg-[#A78BFA]/10 backdrop-blur-sm"
          aria-hidden="true"
        />
        <div
          className="prism-float-a pointer-events-none absolute bottom-[22%] left-[18%] h-5 w-5 border border-white/25 bg-white/10"
          style={{ animationDelay: "-3.5s" }}
          aria-hidden="true"
        />
        <div
          className="prism-float-b pointer-events-none absolute bottom-[26%] right-[16%] h-6 w-6 border border-white/25 bg-white/10"
          style={{ animationDelay: "-5s" }}
          aria-hidden="true"
        />

        {/* Floor reflective ellipse */}
        <div
          className="pointer-events-none absolute bottom-4 left-1/2 h-24 w-[680px] max-w-[92vw] -translate-x-1/2 rounded-[100%] border border-white/10 bg-white/[0.02] blur-[1px]"
          style={{ transform: "translateX(-50%) rotateX(74deg)" }}
          aria-hidden="true"
        />

        {/* Rotating 3D ring */}
        <div
          className="relative h-[320px] w-[260px] sm:h-[390px] sm:w-[300px]"
          style={{
            transformStyle: "preserve-3d",
            transform: `translateZ(-240px) rotateY(${angle}deg)`,
            transition: dragging ? "none" : "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {forecasts.map((f, idx) => {
            const itemAngle = idx * stepDeg;
            const isFront = idx === frontIdx;
            return (
              <div
                key={f.id}
                onClick={() => {
                  if (!isFront) {
                    snapTo(idx);
                  } else {
                    onPreview(idx);
                  }
                }}
                className="absolute inset-0 flex flex-col items-center justify-center"
                style={{
                  transform: `rotateY(${itemAngle}deg) translateZ(360px) scale(${isFront ? 1.1 : 0.84})`,
                  opacity: isFront ? 1 : 0.42,
                  transition: dragging
                    ? "opacity 0.25s ease"
                    : "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease",
                  backfaceVisibility: "visible",
                }}
              >
                <img
                  src={f.image}
                  alt={`${f.name} 3D orbiting cone`}
                  draggable={false}
                  className="pointer-events-none max-h-[92%] max-w-[92%] select-none object-contain drop-shadow-[0_32px_40px_rgba(0,0,0,0.65)]"
                />
                <span
                  className={`mt-2 font-mono text-[10px] font-bold tracking-[0.22em] uppercase transition-opacity ${
                    isFront ? "text-white opacity-100" : "text-white/50 opacity-60"
                  }`}
                >
                  {f.indexLabel} · {f.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Active Forecast Info & 3D Controls */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 border-t border-white/12 px-5 pt-7 sm:flex-row sm:items-center sm:px-10">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#C4B5FD] uppercase">
            {front.indexLabel} / 0{count} · {front.base} · {front.tempValue}
          </p>
          <h3 className="font-display mt-1 text-4xl uppercase tracking-tight text-white sm:text-5xl">
            {front.name}
          </h3>
          <p className="mt-1 max-w-md text-xs text-white/65 sm:text-sm">
            <strong className="text-white/90">{front.lead}</strong>{" "}
            {front.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display mr-2 text-3xl tabular-nums text-white">
            ${front.price.toFixed(2)}
          </span>
          <button
            type="button"
            onClick={() => onBuild(front)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-xs font-bold tracking-[0.14em] text-[#0B0917] uppercase transition-transform hover:scale-105 active:scale-95"
          >
            <span>Build This Cone</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => snapTo((frontIdx - 1 + count) % count)}
            aria-label="Orbit previous cone"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/[0.04] text-white transition-colors hover:border-white hover:bg-white/15"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => snapTo((frontIdx + 1) % count)}
            aria-label="Orbit next cone"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/[0.04] text-white transition-colors hover:border-white hover:bg-white/15"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
