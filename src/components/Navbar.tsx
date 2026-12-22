"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import type { Forecast } from "@/data/forecasts";

interface NavbarProps {
  active: Forecast;
  bagCount: number;
  onOpenBag: () => void;
  onJumpToBuilder: () => void;
}

export default function Navbar({
  active,
  bagCount,
  onOpenBag,
  onJumpToBuilder,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navInk = scrolled ? "#F5F3FF" : active.ink;
  const navBorder = scrolled
    ? "rgba(255,255,255,0.12)"
    : active.pillBorder;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(11, 9, 24, 0.78)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
        color: navInk,
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:h-20 sm:px-10">
        {/* Brand mark */}
        <a
          href="#forecasts"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
          aria-label="COLDFRONT Home"
        >
          <svg
            width="22"
            height="14"
            viewBox="0 0 22 14"
            fill="none"
            className="transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          >
            <path d="M5 1L6.2 5.2L10 6.5L6.2 7.8L5 12L3.8 7.8L0 6.5L3.8 5.2L5 1Z" fill="currentColor" />
            <path d="M16 3L16.9 5.9L19.8 6.8L16.9 7.7L16 10.6L15.1 7.7L12.2 6.8L15.1 5.9L16 3Z" fill="currentColor" />
          </svg>
          <span className="font-display text-lg tracking-[0.06em] uppercase sm:text-xl">
            COLDFRONT
          </span>
        </a>

        {/* Centered nav links */}
        <nav className="hidden items-center gap-8 text-[13px] font-medium tracking-wide md:flex">
          {[
            { href: "#forecasts", label: "Forecasts" },
            { href: "#churnhouse", label: "Churnhouse" },
            { href: "#build", label: "Build" },
            { href: "#collection", label: "Collection" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 opacity-75 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 focus:outline-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          {bagCount > 0 && (
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
              style={{
                borderColor: navBorder,
                backgroundColor: scrolled ? "rgba(255,255,255,0.12)" : active.pillBg,
                color: navInk,
              }}
              aria-label={`Open bag with ${bagCount} items`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{bagCount}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onJumpToBuilder}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold tracking-wide transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] sm:h-10 sm:px-5 sm:text-[13px]"
            style={{
              borderColor: navBorder,
              backgroundColor: scrolled ? "rgba(255,255,255,0.1)" : active.pillBg,
              color: navInk,
            }}
          >
            <span>Build a cone</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
