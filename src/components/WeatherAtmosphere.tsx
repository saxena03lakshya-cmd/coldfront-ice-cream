"use client";

import React from "react";
import type { ForecastId } from "@/data/forecasts";

interface WeatherAtmosphereProps {
  id: ForecastId;
}

const PARTICLES = [
  { left: "8%", top: "14%", size: 5, dur: "7.5s", delay: "0s" },
  { left: "18%", top: "62%", size: 3, dur: "9.2s", delay: "-2s" },
  { left: "26%", top: "28%", size: 6, dur: "8.4s", delay: "-4s" },
  { left: "38%", top: "76%", size: 4, dur: "6.8s", delay: "-1.5s" },
  { left: "48%", top: "18%", size: 3, dur: "10s", delay: "-3s" },
  { left: "62%", top: "70%", size: 5, dur: "7.8s", delay: "-5s" },
  { left: "74%", top: "22%", size: 4, dur: "9.5s", delay: "-2.5s" },
  { left: "84%", top: "58%", size: 6, dur: "8.1s", delay: "-1s" },
  { left: "92%", top: "32%", size: 3, dur: "7.2s", delay: "-3.5s" },
  { left: "14%", top: "82%", size: 4, dur: "8.9s", delay: "-6s" },
  { left: "68%", top: "12%", size: 5, dur: "6.6s", delay: "-0.8s" },
  { left: "80%", top: "80%", size: 4, dur: "9.1s", delay: "-4.2s" },
];

export default function WeatherAtmosphere({ id }: WeatherAtmosphereProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      {/* SUNBREAK: rotating warm sun rays radiating from behind the cone */}
      {id === "sunbreak" && (
        <div
          className="animate-slow-spin absolute left-1/2 top-1/2 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 opacity-[0.16]"
          style={{
            background:
              "repeating-conic-gradient(from 0deg, rgba(255,248,200,0.9) 0deg 8deg, transparent 8deg 24deg)",
            maskImage: "radial-gradient(circle, black 0%, transparent 62%)",
            WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 62%)",
          }}
        />
      )}

      {/* THUNDERSTORM: subtle ambient electric lightning pulse */}
      {id === "thunderstorm" && (
        <>
          <div className="lightning-pulse absolute inset-0 bg-[radial-gradient(circle_at_68%_28%,rgba(167,139,250,0.38),transparent_48%)]" />
          <svg
            viewBox="0 0 1200 700"
            className="lightning-bolt absolute right-[8%] top-[6%] h-[58%] w-auto opacity-30"
            fill="none"
          >
            <path
              d="M680 0 L620 175 L695 190 L575 410 L650 422 L540 660"
              stroke="#DDD6FE"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </>
      )}

      {/* MONSOON: crisp diagonal rain streaks */}
      {id === "monsoon" && (
        <div className="absolute inset-0 opacity-25">
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="rain-streak absolute block w-[1.5px] rounded-full bg-white/80"
              style={{
                left: p.left,
                top: "-15%",
                height: `${38 + (i % 3) * 24}px`,
                animationDuration: `${1.1 + (i % 4) * 0.25}s`,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* WHITEOUT / GOLDEN HOUR / BLACK ICE: floating depth particles */}
      {(id === "whiteout" || id === "golden-hour" || id === "black-ice") && (
        <div className="absolute inset-0">
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="mote-drift absolute rounded-full"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size * (id === "golden-hour" ? 2.4 : 1.4)}px`,
                height: `${p.size * (id === "golden-hour" ? 2.4 : 1.4)}px`,
                backgroundColor:
                  id === "golden-hour"
                    ? "rgba(255, 240, 185, 0.45)"
                    : id === "whiteout"
                    ? "rgba(255, 255, 255, 0.72)"
                    : "rgba(203, 213, 225, 0.48)",
                filter: id === "golden-hour" ? "blur(2px)" : "blur(0.4px)",
                animationDuration: p.dur,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
