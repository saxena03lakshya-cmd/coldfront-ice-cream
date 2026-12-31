"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Snowflake } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  };

  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-b from-[#EDF3F9] via-[#D8E5F1] to-[#B6CCE0] text-[#0B192C]">
      {/* Organic frosted icicle seam separating dark store from glacial ice footer */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block h-12 w-full sm:h-16"
        aria-hidden="true"
      >
        <path
          d="M0,0 L1440,0 L1440,18 C1340,56 1245,10 1140,42 C1020,76 920,16 800,38 C680,60 580,12 460,46 C340,78 240,14 120,40 C60,54 25,28 0,20 Z"
          fill="#090811"
        />
      </svg>

      {/* Subtle crystalline glare overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 20% 25%, rgba(255,255,255,0.9), transparent 70%), radial-gradient(ellipse 55% 45% at 85% 70%, rgba(255,255,255,0.65), transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Floating 3D frosted glass ice prisms */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="prism-float-a absolute right-[9%] top-[20%] h-16 w-16 border border-white/90 bg-gradient-to-br from-white/75 to-sky-100/25 shadow-[0_20px_40px_rgba(30,64,110,0.12)] backdrop-blur-sm" />
        <div className="prism-float-b absolute bottom-[36%] left-[5%] h-11 w-11 border border-white/85 bg-gradient-to-br from-white/70 to-blue-100/25 shadow-[0_16px_30px_rgba(30,64,110,0.10)] backdrop-blur-sm" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-14 pb-8 sm:px-10 sm:pt-20">
        {/* Top grid */}
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-12">
          {/* Dispatch signup (underlined minimalist input, no pill bloat) */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2 border border-[#0B192C]/15 bg-white/55 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#0B192C] uppercase backdrop-blur-sm">
              <Snowflake className="h-3 w-3 text-[#2563EB]" />
              <span>-14°C · CHURNHOUSE OPEN</span>
            </div>

            <h3 className="font-display mt-5 text-[clamp(36px,4vw,54px)] uppercase leading-[0.9] tracking-[-0.02em] text-[#0B192C]">
              GET THE
              <br />
              WEEKLY DROP
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#0B192C]/70">
              One Friday morning dispatch when a new sub-zero forecast hits the
              stainless counter.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-6 flex max-w-sm items-center border-b-2 border-[#0B192C] pb-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for weekly flavor dispatch"
                className="flex-1 bg-transparent font-mono text-sm text-[#0B192C] placeholder:text-[#0B192C]/45 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-[0.16em] text-[#0B192C] uppercase transition-transform hover:translate-x-0.5"
              >
                {joined ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" />
                    <span>Joined</span>
                  </>
                ) : (
                  <>
                    <span>Send</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
            {joined && (
              <p className="mt-2 font-mono text-[11px] font-medium text-emerald-800">
                You&apos;re locked on the Friday forecast list.
              </p>
            )}
          </div>

          {/* Right clean architectural links */}
          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] font-bold tracking-[0.22em] text-[#0B192C]/50 uppercase">
                Navigate
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#0B192C]/85">
                <li><a href="#forecasts" className="hover:text-[#0B192C] hover:underline underline-offset-4">Forecasts</a></li>
                <li><a href="#churnhouse" className="hover:text-[#0B192C] hover:underline underline-offset-4">Brand Film</a></li>
                <li><a href="#build" className="hover:text-[#0B192C] hover:underline underline-offset-4">Lab Bench</a></li>
                <li><a href="#collection" className="hover:text-[#0B192C] hover:underline underline-offset-4">The 06 Store</a></li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] font-bold tracking-[0.22em] text-[#0B192C]/50 uppercase">
                Flagship Counter
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#0B192C]/85">
                <li>42 Mercer Alley</li>
                <li>Tue–Sun · 12pm – 11pm</li>
                <li>Mon · Rest &amp; steep</li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] font-bold tracking-[0.22em] text-[#0B192C]/50 uppercase">
                Climate Notes
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#0B192C]/85">
                <li>12L runs churned daily</li>
                <li>Dairy, Sorbet &amp; Plant</li>
                <li>Served -18°C to -10°C</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental frosted 3D-extruded ice wordmark */}
        <div
          className="font-display select-none border-t border-[#0B192C]/15 pt-5 text-center uppercase leading-[0.80] tracking-[-0.03em] text-white/85"
          style={{
            fontSize: "clamp(60px, 16vw, 248px)",
            textShadow:
              "0 2px 0 rgba(255,255,255,0.98), 0 4px 0 rgba(214,229,244,0.9), 0 7px 0 rgba(182,204,224,0.85), 0 11px 0 rgba(145,175,204,0.7), 0 24px 48px rgba(15,40,75,0.28)",
          }}
          aria-hidden="true"
        >
          COLDFRONT
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#0B192C]/10 pt-4 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#0B192C]/55 uppercase sm:flex-row">
          <span>© 2026 COLDFRONT ICE CREAM STUDIO</span>
          <span>STACK YOUR WEATHER · SUB-ZERO SMALL BATCH</span>
        </div>
      </div>
    </footer>
  );
}
