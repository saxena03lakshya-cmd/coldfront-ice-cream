"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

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
    <footer className="overflow-hidden border-t border-white/10 bg-[#080611] pt-20 pb-8 text-[#F5F3FF]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A78BFA] uppercase">
              WEATHER DISPATCH
            </p>
            <h3 className="font-display mt-2 text-3xl uppercase tracking-tight sm:text-4xl">
              GET THE WEEKLY DROP
            </h3>
            <p className="mt-3 max-w-sm text-sm text-white/60">
              One email every Friday morning when a new sub-zero forecast hits
              the churnhouse counter.
            </p>
            <form onSubmit={handleSubmit} className="mt-5 flex max-w-sm gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for weekly flavor dispatch"
                className="flex-1 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#A78BFA] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F3FF] text-[#110A42] transition-transform hover:scale-105"
              >
                {joined ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              </button>
            </form>
            {joined && (
              <p className="mt-2 text-xs text-[#86EFAC]">
                You&apos;re on the forecast list.
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-white/45 uppercase">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li><a href="#forecasts" className="hover:text-white">Forecasts</a></li>
                <li><a href="#churnhouse" className="hover:text-white">Churnhouse</a></li>
                <li><a href="#build" className="hover:text-white">Build a Cone</a></li>
                <li><a href="#collection" className="hover:text-white">Collection</a></li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-white/45 uppercase">
                Counter
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>42 Mercer Alley</li>
                <li>Tue–Sun · 12pm – 11pm</li>
                <li>Mon · Rest &amp; steep</li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-white/45 uppercase">
                Notes
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>Small-batch daily</li>
                <li>Dairy &amp; plant sorbets</li>
                <li>Served -18°C to -10°C</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Display Wordmark */}
        <div
          className="font-display select-none border-t border-white/10 pt-6 text-center uppercase leading-[0.82] tracking-[-0.03em] text-white/[0.92]"
          style={{ fontSize: "clamp(60px, 16vw, 240px)" }}
          aria-hidden="true"
        >
          COLDFRONT
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-[11px] tracking-wider text-white/45 sm:flex-row">
          <span>© {new Date().getFullYear()} COLDFRONT ICE CREAM STUDIO</span>
          <span>STACK YOUR WEATHER · ALL FORECASTS CHURNED FRESH</span>
        </div>
      </div>
    </footer>
  );
}
