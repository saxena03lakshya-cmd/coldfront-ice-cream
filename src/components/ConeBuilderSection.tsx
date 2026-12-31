"use client";

import React, { useMemo } from "react";
import { ArrowRight, Check, Plus, RotateCcw } from "lucide-react";
import Tilt3DCard from "./Tilt3DCard";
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

  const numericTemp = parseInt(scoopOne.temp, 10) || -12;
  const meltPercent = Math.max(18, Math.min(95, (numericTemp + 22) * 8));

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
      className="relative w-full overflow-hidden border-y border-slate-300 bg-gradient-to-b from-[#F1F5F9] via-[#EBF0F5] to-[#E2E8F0] py-20 text-[#0F172A] sm:py-28"
    >
      {/* Subtle architectural hairline grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      {/* Floating 3D glass ice prisms in the lab bench */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="prism-float-a absolute left-[5%] top-[18%] h-14 w-14 border border-white/80 bg-gradient-to-br from-white/75 to-sky-200/35 shadow-[0_18px_36px_rgba(15,23,42,0.08)] backdrop-blur-sm"
        />
        <div
          className="prism-float-b absolute right-[6%] top-[24%] h-10 w-10 border border-white/75 bg-gradient-to-br from-white/80 to-indigo-200/30 shadow-[0_14px_28px_rgba(15,23,42,0.08)] backdrop-blur-sm"
        />
        <div
          className="prism-float-a absolute bottom-[16%] left-[12%] h-9 w-9 border border-white/70 bg-gradient-to-br from-white/70 to-slate-200/30 backdrop-blur-sm"
          style={{ animationDelay: "-4s" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Stark editorial section header */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-900/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-slate-500 uppercase">
              LAB BENCH 01 · CUSTOM DISPATCH
            </p>
            <h2 className="font-display mt-2 text-[clamp(44px,5.8vw,84px)] uppercase leading-[0.86] tracking-[-0.02em] text-[#0F172A]">
              BUILD YOUR CONE
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase md:inline">
              SERVED AT {scoopOne.tempValue}
            </span>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 border border-slate-900/20 bg-white/70 px-4 py-2 text-xs font-semibold tracking-wide text-slate-800 uppercase transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Bench
            </button>
          </div>
        </div>

        {/* 3-Column Architectural Lab Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: 3D Tilt Stainless Plinth & Live Climate Readout */}
          <Tilt3DCard
            className="flex flex-col justify-between border border-slate-900/15 bg-white/65 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] backdrop-blur-sm lg:col-span-4 lg:p-7"
            maxTilt={7}
            glareOpacity={0.22}
          >
            <div className="flex items-center justify-between font-mono text-[10px] font-semibold tracking-[0.18em] text-slate-500 uppercase">
              <span>SPECIMEN · {scoopOne.indexLabel}</span>
              <span>{scoopTwo ? "DOUBLE" : "SINGLE"}</span>
            </div>

            {/* Cone resting above brushed plinth */}
            <div className="relative my-6 flex h-[320px] items-center justify-center sm:h-[360px]">
              <div
                className="pointer-events-none absolute h-52 w-52 rounded-full blur-[64px] transition-colors duration-500"
                style={{ backgroundColor: `${scoopOne.scoopHex}55` }}
              />
              <img
                key={scoopOne.id}
                src={scoopOne.image}
                alt={`${scoopOne.name} custom cone preview`}
                className="relative z-10 max-h-[92%] max-w-[92%] select-none object-contain drop-shadow-[0_26px_30px_rgba(15,23,42,0.22)] transition-transform duration-500 hover:scale-105"
                draggable={false}
              />
              {/* Steel plinth shadow ellipse */}
              <div
                className="pointer-events-none absolute bottom-3 left-1/2 h-4 w-44 -translate-x-1/2 rounded-full bg-slate-900/15 blur-md"
                aria-hidden="true"
              />
            </div>

            {/* Live Climate & Melt Meters */}
            <div className="space-y-3 border-t border-slate-900/12 pt-4 font-mono text-[11px]">
              <div className="flex items-center justify-between">
                <span className="tracking-[0.14em] text-slate-500 uppercase">
                  Serving Temp
                </span>
                <span className="font-bold text-slate-900">
                  {scoopOne.tempValue}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="tracking-[0.14em] text-slate-500 uppercase">
                  Melt Curve
                </span>
                <span className="font-semibold text-slate-800">
                  {numericTemp <= -15 ? "Slow / Firm" : numericTemp <= -12 ? "Balanced" : "Plush / Quick"}
                </span>
              </div>
              <div className="h-[3px] w-full bg-slate-200">
                <div
                  className="h-full bg-slate-900 transition-all duration-500"
                  style={{ width: `${meltPercent}%` }}
                />
              </div>
            </div>
          </Tilt3DCard>

          {/* MIDDLE: Crisp Tactile Lab Selectors */}
          <div className="space-y-8 lg:col-span-5">
            {/* 01 Base Scoop */}
            <div>
              <div className="flex items-baseline justify-between border-b border-slate-900/12 pb-2">
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-700 uppercase">
                  01 · Base Forecast
                </span>
                <span className="font-mono text-[10px] text-slate-400 uppercase">
                  Required
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {forecasts.map((f) => {
                  const active = scoopOne.id === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onSetScoopOne(f)}
                      className={`group flex items-center gap-3 border p-3 text-left transition-all duration-150 ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-900/15 bg-white/75 text-slate-900 hover:border-slate-900/60"
                      }`}
                    >
                      <span
                        className="h-6 w-6 shrink-0 border border-black/15"
                        style={{ backgroundColor: f.scoopHex }}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-bold tracking-wide uppercase">
                          {f.name}
                        </span>
                        <span
                          className={`block font-mono text-[10px] ${
                            active ? "text-white/70" : "text-slate-500"
                          }`}
                        >
                          {f.temp} · ${f.price.toFixed(2)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 02 Second Scoop */}
            <div>
              <div className="flex items-baseline justify-between border-b border-slate-900/12 pb-2">
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-700 uppercase">
                  02 · Second Scoop (+$3.50)
                </span>
                {scoopTwo ? (
                  <button
                    type="button"
                    onClick={() => onSetScoopTwo(null)}
                    className="font-mono text-[10px] font-semibold text-slate-600 underline underline-offset-2 hover:text-slate-900"
                  >
                    CLEAR
                  </button>
                ) : (
                  <span className="font-mono text-[10px] text-slate-400 uppercase">
                    Optional
                  </span>
                )}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {forecasts.map((f) => {
                  const active = scoopTwo?.id === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onSetScoopTwo(active ? null : f)}
                      className={`flex flex-col items-start gap-1.5 border px-2.5 py-2.5 text-left transition-all duration-150 ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-900/15 bg-white/75 text-slate-900 hover:border-slate-900/60"
                      }`}
                    >
                      <span
                        className="h-2.5 w-full"
                        style={{ backgroundColor: f.scoopHex }}
                      />
                      <span className="w-full truncate text-[10px] font-bold tracking-wide uppercase">
                        {f.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 03 Vessel */}
            <div>
              <div className="flex items-baseline justify-between border-b border-slate-900/12 pb-2">
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-700 uppercase">
                  03 · Vessel
                </span>
                <span className="font-mono text-[10px] text-slate-400 uppercase">
                  Choose 1
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {CONE_OPTIONS.map((c) => {
                  const active = coneId === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSetConeId(c.id)}
                      className={`flex items-center justify-between gap-2 border px-3 py-2.5 text-left transition-all duration-150 ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-900/15 bg-white/75 text-slate-900 hover:border-slate-900/60"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="h-4 w-4 border border-black/15"
                          style={{ backgroundColor: c.swatch }}
                        />
                        <span className="text-[11px] font-bold tracking-wide uppercase">
                          {c.name}
                        </span>
                      </span>
                      <span
                        className={`font-mono text-[10px] ${
                          active ? "text-white/70" : "text-slate-500"
                        }`}
                      >
                        {c.priceAdd === 0 ? "INCL" : `+$${c.priceAdd.toFixed(0)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 04 Garnish */}
            <div>
              <div className="flex items-baseline justify-between border-b border-slate-900/12 pb-2">
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-700 uppercase">
                  04 · Garnish
                </span>
                <span className="font-mono text-[10px] text-slate-500 uppercase">
                  {selectedToppings.length} / 3 Selected
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {TOPPING_OPTIONS.map((t) => {
                  const active = selectedToppings.includes(t.id);
                  const disabled = !active && selectedToppings.length >= 3;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => onToggleTopping(t.id)}
                      className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[11px] transition-all duration-150 ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white"
                          : disabled
                          ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
                          : "border-slate-900/15 bg-white/80 text-slate-800 hover:border-slate-900"
                      }`}
                    >
                      {active ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <Plus className="h-3 w-3 opacity-50" />
                      )}
                      <span>{t.name}</span>
                      <span className="opacity-65">+${t.priceAdd.toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: 3D Tilt Printed Thermal Receipt Ticket */}
          <div className="flex flex-col justify-between lg:col-span-3">
            <Tilt3DCard
              className="flex flex-col justify-between border border-slate-900/20 bg-[#FAF9F6] p-6 font-mono text-slate-900 shadow-[0_24px_54px_rgba(15,23,42,0.14)]"
              maxTilt={6}
              glareOpacity={0.14}
            >
              <div>
                {/* Receipt Header */}
                <div className="border-b border-dashed border-slate-400 pb-4 text-center">
                  <p className="font-display text-2xl tracking-[0.06em] uppercase">
                    COLDFRONT
                  </p>
                  <p className="mt-0.5 text-[10px] tracking-[0.18em] text-slate-500 uppercase">
                    CHURNHOUSE DISPATCH TICKET
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    42 MERCER ALLEY · {scoopOne.tempValue}
                  </p>
                </div>

                {/* Live Itemized Rows */}
                <div className="space-y-3 border-b border-dashed border-slate-400 py-5 text-[11px]">
                  <div className="flex justify-between gap-2">
                    <span className="uppercase">
                      01 {scoopOne.name}
                    </span>
                    <span className="tabular-nums">${scoopOne.price.toFixed(2)}</span>
                  </div>

                  {scoopTwo && (
                    <div className="flex justify-between gap-2">
                      <span className="uppercase">02 {scoopTwo.name}</span>
                      <span className="tabular-nums">$3.50</span>
                    </div>
                  )}

                  <div className="flex justify-between gap-2 text-slate-600">
                    <span className="uppercase">{cone.name}</span>
                    <span className="tabular-nums">
                      {cone.priceAdd === 0 ? "$0.00" : `$${cone.priceAdd.toFixed(2)}`}
                    </span>
                  </div>

                  {selectedToppings.map((tid) => {
                    const t = TOPPING_OPTIONS.find((o) => o.id === tid);
                    if (!t) return null;
                    return (
                      <div key={tid} className="flex justify-between gap-2 text-slate-600">
                        <span className="uppercase">+ {t.name}</span>
                        <span className="tabular-nums">${t.priceAdd.toFixed(2)}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Total */}
                <div className="flex items-baseline justify-between py-5">
                  <span className="text-xs font-bold tracking-[0.18em] uppercase">
                    TOTAL DUE
                  </span>
                  <span className="font-display text-4xl tracking-tight tabular-nums">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="group flex w-full items-center justify-center gap-2 bg-slate-900 px-5 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#1F1775]"
              >
                <span>Stamp Order</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <p className="mt-4 text-center text-[9px] tracking-[0.2em] text-slate-400 uppercase">
                CHURNED DAILY · SMALL 12L RUN
              </p>

              {/* Serrated thermal receipt bottom edge */}
              <div
                className="pointer-events-none absolute -bottom-[7px] inset-x-0 h-[7px]"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #FAF9F6 50%, transparent 50%), linear-gradient(225deg, #FAF9F6 50%, transparent 50%)",
                  backgroundSize: "14px 14px",
                  backgroundPosition: "0 0",
                }}
                aria-hidden="true"
              />
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
