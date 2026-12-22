"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { Forecast } from "@/data/forecasts";

interface CollectionSectionProps {
  forecasts: Forecast[];
  activeId: string;
  onPreview: (index: number) => void;
  onBuild: (forecast: Forecast) => void;
}

export default function CollectionSection({
  forecasts,
  activeId,
  onPreview,
  onBuild,
}: CollectionSectionProps) {
  return (
    <section
      id="collection"
      className="relative bg-[#0B0917] py-24 text-[#F5F3FF] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#A78BFA] uppercase">
              FULL ARCHIVE
            </p>
            <h2 className="font-display mt-2.5 text-[clamp(38px,5vw,68px)] uppercase leading-[0.9] tracking-[-0.02em]">
              THE 06 FORECASTS
            </h2>
          </div>
          <p className="max-w-[380px] text-sm text-white/65">
            Tap any forecast card to scroll right to it on the stage above, or
            jump straight into the cone builder with it selected.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {forecasts.map((f, idx) => {
            const isCurrent = f.id === activeId;
            return (
              <article
                key={f.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1.5"
                style={{
                  background: f.bgGradient,
                  color: f.ink,
                  boxShadow: isCurrent ? `0 0 0 2px #FFFFFF` : undefined,
                }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.2em] uppercase opacity-70">
                      {f.indexLabel} · {f.base}
                    </span>
                    <h3 className="font-display mt-1 text-3xl uppercase tracking-tight">
                      {f.name}
                    </h3>
                  </div>
                  <span className="font-display text-2xl opacity-85">{f.temp}</span>
                </div>

                {/* Photorealistic cone render */}
                <button
                  type="button"
                  onClick={() => onPreview(idx)}
                  aria-label={`Preview ${f.name} on hero stage`}
                  className="mx-auto my-3 flex h-64 w-full items-center justify-center transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2 focus:outline-none"
                >
                  <img
                    src={f.image}
                    alt={`${f.name} artisanal ice cream cone`}
                    className={`max-h-full max-w-[90%] object-contain ${
                      f.isCutout
                        ? "drop-shadow-[0_22px_32px_rgba(0,0,0,0.34)]"
                        : "cone-stage-mask rounded-2xl"
                    }`}
                  />
                </button>

                <div className="space-y-4">
                  <p className="text-xs leading-relaxed opacity-85">
                    <strong className="font-semibold">{f.lead}</strong>{" "}
                    {f.description}
                  </p>
                  <div
                    className="flex items-center justify-between gap-2 border-t pt-3.5"
                    style={{ borderColor: f.pillBorder }}
                  >
                    <span className="font-display text-xl">
                      ${f.price.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBuild(f)}
                      className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-transform duration-200 hover:scale-[1.03]"
                      style={{
                        borderColor: f.pillBorder,
                        backgroundColor: f.pillBg,
                        color: f.ink,
                      }}
                    >
                      Build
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
