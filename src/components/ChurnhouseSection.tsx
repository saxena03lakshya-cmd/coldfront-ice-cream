"use client";

import React from "react";
import { ThermometerSnowflake, Clock, Sparkles } from "lucide-react";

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
  return (
    <section
      id="churnhouse"
      className="relative overflow-hidden bg-[#0E0B1D] py-24 text-[#F5F3FF] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Top split header */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-white/10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#A78BFA] uppercase">
              THE CHURNHOUSE
            </p>
            <h2 className="font-display mt-3 text-[clamp(42px,6vw,84px)] uppercase leading-[0.88] tracking-[-0.02em]">
              STACK YOUR
              <br />
              WEATHER.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[460px] text-base leading-relaxed text-white/70 sm:text-lg">
              Most scoop shops treat cold as an afterthought. We treat it as the
              first ingredient. Each forecast is dialed to a distinct density,
              melt curve, and aromatics profile so the final bite hits like a
              sudden shift in the sky.
            </p>
          </div>
        </div>

        {/* Three asymmetric editorial pillars */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group border-t border-white/15 pt-7 transition-colors duration-300 hover:border-[#A78BFA]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl tracking-tight text-white sm:text-4xl">
                    {pillar.metric}
                  </span>
                  <Icon className="h-5 w-5 text-[#A78BFA] transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65">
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
