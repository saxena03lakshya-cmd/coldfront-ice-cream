"use client";

import React from "react";

interface TempStampProps {
  temp: string;
  label: string;
  ink: string;
  borderColor: string;
  scrollRotation?: number;
}

export default function TempStamp({
  temp,
  label,
  ink,
  borderColor,
  scrollRotation = 0,
}: TempStampProps) {
  const repeated = `${label}${label}`;
  return (
    <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
      {/* ONLY the outer circular ring & curved text rotate — temperature stays upright! */}
      <div
        className="absolute inset-0"
        style={{
          transform: `rotate(${scrollRotation}deg)`,
          willChange: "transform",
        }}
      >
        <svg
          viewBox="0 0 140 140"
          className="animate-slow-spin h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <path
              id="stamp-circle-path"
              d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
            />
          </defs>
          <circle
            cx="70"
            cy="70"
            r="64"
            fill="none"
            stroke={borderColor}
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <text
            fill={ink}
            fontSize="7.5"
            fontWeight="600"
            letterSpacing="2.2"
            opacity="0.78"
          >
            <textPath href="#stamp-circle-path" startOffset="0%">
              {repeated}
            </textPath>
          </text>
        </svg>
      </div>

      {/* Upright temperature readout */}
      <div className="relative z-10 flex flex-col items-center leading-none">
        <span
          className="font-display text-3xl tracking-tight sm:text-[34px]"
          style={{ color: ink }}
        >
          {temp}
        </span>
        <span
          className="mt-0.5 text-[9px] font-semibold tracking-[0.2em] uppercase opacity-65"
          style={{ color: ink }}
        >
          SERVED
        </span>
      </div>
    </div>
  );
}
