"use client";

import React, { useMemo } from "react";
import { Check, Plus, RotateCcw, ShoppingBag } from "lucide-react";
import {
  CONE_OPTIONS,
  TOPPING_OPTIONS,
  type Forecast,
} from "@/data/forecasts";

export interface BuiltConeItem {
  id: string;
  scoopOne: Forecast;
  scoopTwo: Forecast | null;
  coneName: string;
  toppings: string[];
  total: number;
}

interface ConeBuilderSectionProps {
  forecasts: Forecast[];
  scoopOne: Forecast;
  scoopTwo: Forecast | null;
  coneId: string;
  selectedToppings: string[];
  onSetScoopOne: (f: Forecast) => void;
  onSetScoopTwo: (f: Forecast | null) => void;
  onSetConeId: (id: string) => void;
  onToggleTopping: (id: string) => void;
  onReset: () => void;
  onAddToBag: (item: BuiltConeItem) => void;
}

export default function ConeBuilderSection({
  forecasts,
  scoopOne,
  scoopTwo,
  coneId,
  selectedToppings,
  onSetScoopOne,
  onSetScoopTwo,
  onSetConeId,
  onToggleTopping,
  onReset,
  onAddToBag,
}: ConeBuilderSectionProps) {
  const cone = CONE_OPTIONS.find((c) => c.id === coneId) || CONE_OPTIONS[0];

  const total = useMemo(() => {
    const basePrice = scoopOne.price;
    const secondScoopPrice = scoopTwo ? 3.5 : 0;
    const toppingsPrice = selectedToppings.reduce((sum, tid) => {
      const t = TOPPING_OPTIONS.find((o) => o.id === tid);
      return sum + (t ? t.priceAdd : 0);
    }, 0);
    return basePrice + secondScoopPrice + cone.priceAdd + toppingsPrice;
  }, [scoopOne, scoopTwo, cone, selectedToppings]);

  const handleAdd = () => {
    onAddToBag({
      id: `${Date.now()}`,
      scoopOne,
      scoopTwo,
      coneName: cone.name,
      toppings: selectedToppings.map(
        (tid) => TOPPING_OPTIONS.find((o) => o.id === tid)?.name || tid
      ),
      total,
    });
  };

  return (
    <section
      id="build"
      className="relative overflow-hidden bg-[#141026] py-24 text-[#F5F3FF] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#A78BFA] uppercase">
              INTERACTIVE CONFIGURATOR
            </p>
            <h2 className="font-display mt-2.5 text-[clamp(38px,5vw,68px)] uppercase leading-[0.9] tracking-[-0.02em]">
              BUILD A CONE
            </h2>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/75 transition-colors hover:border-white/40 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset stack
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* LEFT: Live Interactive Visual Preview */}
          <div className="flex flex-col items-center justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-8 lg:col-span-5 lg:p-10">
            <div className="flex w-full items-center justify-between text-xs uppercase tracking-[0.18em] text-white/55">
              <span>LIVE STACK</span>
              <span>{scoopTwo ? "DOUBLE SCOOP" : "SINGLE SCOOP"}</span>
            </div>

            {/* Layered visual stack SVG */}
            <div className="relative my-8 flex w-full max-w-[290px] items-center justify-center">
              <div
                className="pointer-events-none absolute h-64 w-64 rounded-full blur-[70px] transition-colors duration-500"
                style={{ backgroundColor: `${scoopOne.scoopHex}55` }}
              />
              <svg
                viewBox="0 0 280 380"
                className="relative z-10 h-auto w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)]"
                aria-label="Custom cone preview"
              >
                {/* Cone or cup */}
                {cone.id === "insulated-cup" ? (
                  <g>
                    <path
                      d="M72,210 L208,210 L188,336 C186,348 176,356 164,356 L116,356 C104,356 94,348 92,336 Z"
                      fill={cone.swatch}
                    />
                    <rect x="66" y="198" width="148" height="18" rx="9" fill="#FFFFFF" opacity="0.92" />
                    <text
                      x="140"
                      y="290"
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="700"
                      fill="#1E293B"
                      letterSpacing="2"
                    >
                      COLDFRONT
                    </text>
                  </g>
                ) : (
                  <g>
                    <path
                      d="M84,205 L196,205 L145,358 C143,364 137,364 135,358 Z"
                      fill={cone.swatch}
                    />
                    <path
                      d="M92,205 L188,205 L145,358 C143,364 137,364 135,358 Z"
                      fill="rgba(0,0,0,0.14)"
                    />
                    <ellipse cx="140" cy="205" rx="58" ry="10" fill={cone.swatch} />
                  </g>
                )}

                {/* Bottom scoop (scoopOne) */}
                <g className="transition-all duration-300">
                  <path
                    d="M74,174 C70,132 98,104 140,104 C182,104 210,132 206,174 C214,188 202,212 186,214 C174,215 168,206 156,212 C144,218 128,218 116,212 C104,206 94,216 84,210 C72,204 68,188 74,174 Z"
                    fill={scoopOne.scoopHex}
                  />
                  <ellipse cx="116" cy="140" rx="26" ry="13" fill="rgba(255,255,255,0.22)" transform="rotate(-16 116 140)" />
                </g>

                {/* Top scoop (optional scoopTwo) */}
                {scoopTwo && (
                  <g className="transition-all duration-300">
                    <path
                      d="M78,102 C74,60 100,32 140,32 C180,32 206,60 202,102 C210,116 198,136 182,138 C170,140 162,130 150,136 C138,142 124,142 112,136 C100,130 92,140 82,134 C72,128 70,114 78,102 Z"
                      fill={scoopTwo.scoopHex}
                    />
                    <ellipse cx="118" cy="68" rx="24" ry="12" fill="rgba(255,255,255,0.26)" transform="rotate(-16 118 68)" />
                  </g>
                )}

                {/* Topping speckles */}
                {selectedToppings.map((tid, idx) => {
                  const t = TOPPING_OPTIONS.find((o) => o.id === tid);
                  if (!t) return null;
                  const topY = scoopTwo ? 66 : 138;
                  return (
                    <g key={tid}>
                      <circle cx={108 + idx * 14} cy={topY + (idx % 2) * 12} r="4.5" fill={t.color} />
                      <circle cx={162 - idx * 12} cy={topY + 18 - (idx % 2) * 10} r="3.8" fill={t.color} />
                      <circle cx={136 + (idx - 1) * 18} cy={topY - 12} r="3.5" fill={t.color} />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Summary & Add button */}
            <div className="w-full space-y-4 border-t border-white/10 pt-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-white">
                    {scoopOne.name}
                    {scoopTwo ? ` + ${scoopTwo.name}` : ""}
                  </p>
                  <p className="mt-0.5 text-xs text-white/60">
                    {cone.name}
                    {selectedToppings.length > 0
                      ? ` · ${selectedToppings.length} topping${selectedToppings.length > 1 ? "s" : ""}`
                      : " · No toppings"}
                  </p>
                </div>
                <span className="font-display text-3xl text-white">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F3FF] px-6 py-3.5 text-sm font-semibold text-[#110A42] transition-all duration-200 hover:bg-white hover:scale-[1.01] active:scale-[0.98]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add cone to bag · ${total.toFixed(2)}
              </button>
            </div>
          </div>

          {/* RIGHT: Controls */}
          <div className="space-y-9 lg:col-span-7">
            {/* Step 1: Base scoop */}
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-white/55 uppercase">
                01 · Base Forecast Scoop
              </p>
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {forecasts.map((f) => {
                  const active = scoopOne.id === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onSetScoopOne(f)}
                      className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                        active
                          ? "border-white bg-white/12"
                          : "border-white/10 bg-white/[0.02] hover:border-white/30"
                      }`}
                    >
                      <span
                        className="h-7 w-7 shrink-0 rounded-full border border-white/25"
                        style={{ backgroundColor: f.scoopHex }}
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold text-white">
                          {f.name}
                        </span>
                        <span className="block text-[11px] text-white/55">
                          ${f.price.toFixed(2)} · {f.temp}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Second scoop */}
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-[0.18em] text-white/55 uppercase">
                  02 · Second Scoop (Optional · +$3.50)
                </p>
                {scoopTwo && (
                  <button
                    type="button"
                    onClick={() => onSetScoopTwo(null)}
                    className="text-xs text-[#A78BFA] hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {forecasts.map((f) => {
                  const active = scoopTwo?.id === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onSetScoopTwo(active ? null : f)}
                      className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                        active
                          ? "border-[#A78BFA] bg-[#A78BFA]/15"
                          : "border-white/10 bg-white/[0.02] hover:border-white/30"
                      }`}
                    >
                      <span
                        className="h-7 w-7 shrink-0 rounded-full border border-white/25"
                        style={{ backgroundColor: f.scoopHex }}
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold text-white">
                          {f.name}
                        </span>
                        <span className="block text-[11px] text-white/55">
                          {f.base}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Vessel */}
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-white/55 uppercase">
                03 · Choose Your Vessel
              </p>
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {CONE_OPTIONS.map((c) => {
                  const active = coneId === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSetConeId(c.id)}
                      className={`flex flex-col items-start gap-2 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                        active
                          ? "border-white bg-white/12"
                          : "border-white/10 bg-white/[0.02] hover:border-white/30"
                      }`}
                    >
                      <span
                        className="h-4 w-8 rounded-full border border-white/20"
                        style={{ backgroundColor: c.swatch }}
                      />
                      <span className="text-xs font-semibold text-white">{c.name}</span>
                      <span className="text-[11px] text-white/55">
                        {c.priceAdd === 0 ? "Included" : `+$${c.priceAdd.toFixed(2)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Toppings */}
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-white/55 uppercase">
                04 · Weather Garnish (Up to 3)
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {TOPPING_OPTIONS.map((t) => {
                  const active = selectedToppings.includes(t.id);
                  const disabled = !active && selectedToppings.length >= 3;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => onToggleTopping(t.id)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
                        active
                          ? "border-white bg-white text-[#110A42]"
                          : disabled
                          ? "cursor-not-allowed border-white/10 text-white/30"
                          : "border-white/15 bg-white/[0.03] text-white/85 hover:border-white/40"
                      }`}
                    >
                      {active ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 opacity-60" />
                      )}
                      <span>{t.name}</span>
                      <span className="opacity-65">+${t.priceAdd.toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
