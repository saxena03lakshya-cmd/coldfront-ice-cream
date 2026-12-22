"use client";

import React, { useState } from "react";
import { CheckCircle2, Trash2, X } from "lucide-react";
import type { BuiltConeItem } from "./ConeBuilderSection";

interface BagDrawerProps {
  open: boolean;
  items: BuiltConeItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export default function BagDrawer({
  open,
  items,
  onClose,
  onRemove,
  onClear,
}: BagDrawerProps) {
  const [placed, setPlaced] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.total, 0);

  const handleCheckout = () => {
    setPlaced(true);
    setTimeout(() => {
      onClear();
      setPlaced(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close bag"
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
      />

      {/* Drawer panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-white/10 bg-[#120E24] p-6 text-[#F5F3FF] shadow-2xl sm:p-8">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#A78BFA] uppercase">
                ORDER PREVIEW
              </p>
              <h2 className="font-display mt-0.5 text-2xl uppercase tracking-wide">
                YOUR BAG ({items.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close bag drawer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/75 hover:border-white hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {placed ? (
            <div className="mt-16 flex flex-col items-center text-center">
              <CheckCircle2 className="h-12 w-12 text-[#86EFAC]" />
              <h3 className="font-display mt-4 text-3xl uppercase">
                DISPATCH LOCKED
              </h3>
              <p className="mt-2 max-w-[260px] text-sm text-white/65">
                Demo preview order confirmed. Your cones are staying chilled at
                exact forecast temperature.
              </p>
            </div>
          ) : items.length === 0 ? (
            <p className="mt-12 text-sm text-white/55">
              Your bag is empty. Head to the cone builder to stack a weather
              forecast.
            </p>
          ) : (
            <ul className="mt-6 max-h-[58vh] space-y-4 overflow-y-auto pr-1">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.scoopOne.name}
                      {item.scoopTwo ? ` + ${item.scoopTwo.name}` : ""}
                    </p>
                    <p className="mt-0.5 text-xs text-white/60">
                      {item.coneName}
                    </p>
                    {item.toppings.length > 0 && (
                      <p className="mt-1 text-[11px] text-[#A78BFA]">
                        {item.toppings.join(" · ")}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="font-display text-lg">
                      ${item.total.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.scoopOne.name} cone`}
                      className="text-white/45 transition-colors hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!placed && items.length > 0 && (
          <div className="space-y-4 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/65">Subtotal</span>
              <span className="font-display text-2xl text-white">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-full bg-[#F5F3FF] py-3.5 text-sm font-semibold text-[#110A42] transition-all hover:bg-white"
            >
              Confirm demo pickup order
            </button>
            <p className="text-center text-[11px] text-white/45">
              Demo checkout — no real payment is processed.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
