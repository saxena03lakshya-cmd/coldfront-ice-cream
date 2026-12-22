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

            {/* Photorealistic live preview */}
            <div className="relative my-6 flex h-[320px] w-full max-w-[320px] items-center justify-center">
              <div
                className="pointer-events-none absolute h-64 w-64 rounded-full blur-[80px] transition-colors duration-500"
                style={{ backgroundColor: `${scoopOne.scoopHex}70` }}
              />
              <img
                key={scoopOne.id}
                src={scoopOne.image}
                alt={`${scoopOne.name} preview cone`}
                className={`relative z-10 max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105 hover:rotate-1 ${
                  scoopOne.isCutout
                    ? "drop-shadow-[0_26px_42px_rgba(0,0,0,0.55)]"
                    : "cone-stage-mask rounded-2xl"
                }`}
              />
              {scoopTwo && (
                <div className="absolute right-0 top-3 z-20 flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 backdrop-blur-md">
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-white/40"
                    style={{ backgroundColor: scoopTwo.scoopHex }}
                  />
                  <span className="text-[11px] font-semibold text-white">
                    + {scoopTwo.name}
                  </span>
                </div>
              )}
              {selectedToppings.length > 0 && (
                <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 backdrop-blur-md">
                  {selectedToppings.map((tid) => {
                    const t = TOPPING_OPTIONS.find((o) => o.id === tid);
                    if (!t) return null;
                    return (
                      <span
                        key={tid}
                        title={t.name}
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: t.color }}
                      />
                    );
                  })}
                  <span className="ml-1 text-[10px] font-medium text-white/80">
                    {cone.name}
                  </span>
                </div>
              )}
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
