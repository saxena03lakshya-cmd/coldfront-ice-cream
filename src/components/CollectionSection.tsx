"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Forecast } from "@/data/forecasts";

interface CollectionSectionProps {
  forecasts: Forecast[];
  activeId: string;
  onPreview: (index: number) => void;
  onBuild: (forecast: Forecast) => void;
}

const FILTERS = ["All", "Dairy", "Sorbet", "Plant"] as const;
type FilterType = (typeof FILTERS)[number];

export default function CollectionSection({
  forecasts,
  activeId,
  onPreview,
  onBuild,
}: CollectionSectionProps) {
  const [filter, setFilter] = useState<FilterType>("All");

  const visible =
    filter === "All"
      ? forecasts
      : forecasts.filter((f) => f.base === filter);

  return (
    <section
      id="collection"
      className="relative w-full bg-[#090811] py-20 text-[#F5F3FF] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Clean editorial store header + underline filter tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#A78BFA] uppercase">
              FLAGSHIP COUNTER · 12L DAILY RUNS
            </p>
            <h2 className="font-display mt-2 text-[clamp(44px,5.8vw,84px)] uppercase leading-[0.86] tracking-[-0.02em]">
              THE 06 FORECASTS
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-6"
            role="tablist"
            aria-label="Filter forecasts by base"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={`relative pb-2 font-mono text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                    active ? "text-white" : "text-white/45 hover:text-white/80"
                  }`}
                >
                  {item === "All" ? `All (${forecasts.length})` : item}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-white" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sharp architectural 2/3-column lookbook grid */}
        <div className="mt-10 grid grid-cols-1 border-l border-t border-white/12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((f) => {
            const origIndex = forecasts.findIndex((item) => item.id === f.id);
            const isCurrent = f.id === activeId;
            return (
              <article
                key={f.id}
                className="group relative flex flex-col justify-between border-b border-r border-white/12 bg-[#0D0B18] transition-colors duration-300 hover:bg-[#131024]"
              >
                {/* Top metadata bar */}
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">
                  <span className={isCurrent ? "text-[#C4B5FD]" : "text-white/55"}>
                    {f.indexLabel} · {f.base}
                  </span>
                  <span className="text-white/80">{f.tempValue}</span>
                </div>

                {/* Color-blocked cone poster stage */}
                <button
                  type="button"
                  onClick={() => onPreview(origIndex)}
                  aria-label={`Jump to ${f.name} on the hero stage`}
                  className="relative flex h-72 w-full items-center justify-center overflow-hidden p-6 transition-transform duration-500 focus:outline-none"
                  style={{ background: f.bgGradient }}
                >
                  <span
                    className="font-display pointer-events-none absolute inset-x-0 text-center uppercase leading-none opacity-25 select-none"
                    style={{
                      fontSize: "88px",
                      color: f.ink,
                    }}
                    aria-hidden="true"
                  >
                    {f.wordTop}
                  </span>
                  <img
                    src={f.image}
                    alt={`${f.name} artisanal ice cream cone`}
                    className="relative z-10 max-h-full max-w-full object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.34)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2"
                    loading="lazy"
                  />
                </button>

                {/* Crisp product spec footer */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-3xl uppercase tracking-tight text-white">
                      {f.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                      <strong className="font-semibold text-white/90">
                        {f.lead}
                      </strong>{" "}
                      {f.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px] text-white/55 uppercase">
                      {f.notes.map((n, i) => (
                        <span key={n}>
                          {n}
                          {i < f.notes.length - 1 ? " ·" : ""}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-display text-2xl tabular-nums text-white">
                      ${f.price.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBuild(f)}
                      className="inline-flex items-center gap-1.5 border border-white/25 bg-transparent px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-white hover:bg-white hover:text-[#090811]"
                    >
                      Add to Bench
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
