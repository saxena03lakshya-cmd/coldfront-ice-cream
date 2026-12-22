"use client";

import React from "react";
import type { ForecastId } from "@/data/forecasts";

interface ForecastConeArtProps {
  id: ForecastId;
  className?: string;
}

interface Palette {
  scoopTop: string;
  scoopTopLight: string;
  scoopTopDark: string;
  scoopBot: string;
  scoopBotLight: string;
  scoopBotDark: string;
  ripple: string;
  drip: string;
  coneLight: string;
  coneMid: string;
  coneDark: string;
  coneLine: string;
  ribbonDark: string;
  ribbonMid: string;
  ribbonBright: string;
  shadow: string;
}

const PALETTES: Record<ForecastId, Palette> = {
  whiteout: {
    scoopTop: "#F2EFE8",
    scoopTopLight: "#FFFFFF",
    scoopTopDark: "#D5CFC3",
    scoopBot: "#ECE6DA",
    scoopBotLight: "#FCFBF8",
    scoopBotDark: "#CBC2B2",
    ripple: "#C6A47E",
    drip: "#F5F2EC",
    coneLight: "#E8BA78",
    coneMid: "#C98F49",
    coneDark: "#8D5B23",
    coneLine: "#784919",
    ribbonDark: "#64748B",
    ribbonMid: "#CBD5E1",
    ribbonBright: "#FFFFFF",
    shadow: "rgba(15, 23, 42, 0.20)",
  },
  monsoon: {
    scoopTop: "#6FA14F",
    scoopTopLight: "#9FCE76",
    scoopTopDark: "#3F692A",
    scoopBot: "#5F9141",
    scoopBotLight: "#8DC265",
    scoopBotDark: "#355C22",
    ripple: "#ECF5E4",
    drip: "#689C48",
    coneLight: "#E2B16E",
    coneMid: "#BC823E",
    coneDark: "#7F4F1C",
    coneLine: "#693F14",
    ribbonDark: "#334155",
    ribbonMid: "#94A3B8",
    ribbonBright: "#F1F5F9",
    shadow: "rgba(15, 36, 17, 0.28)",
  },
  "golden-hour": {
    scoopTop: "#E8B055",
    scoopTopLight: "#FBE098",
    scoopTopDark: "#B4721C",
    scoopBot: "#DA963A",
    scoopBotLight: "#F6CE73",
    scoopBotDark: "#9A5A12",
    ripple: "#7C390B",
    drip: "#C47A20",
    coneLight: "#E5B472",
    coneMid: "#C08540",
    coneDark: "#804F1B",
    coneLine: "#6B3F12",
    ribbonDark: "#4B5563",
    ribbonMid: "#CBD5E1",
    ribbonBright: "#FFFBEB",
    shadow: "rgba(69, 35, 6, 0.34)",
  },
  sunbreak: {
    scoopTop: "#F2C94C",
    scoopTopLight: "#FFF099",
    scoopTopDark: "#C48A18",
    scoopBot: "#E8B432",
    scoopBotLight: "#FFE378",
    scoopBotDark: "#B3740D",
    ripple: "#C26D10",
    drip: "#D99214",
    coneLight: "#E8BA78",
    coneMid: "#C58943",
    coneDark: "#85521F",
    coneLine: "#704216",
    ribbonDark: "#374151",
    ribbonMid: "#B8C4D4",
    ribbonBright: "#FFFFFF",
    shadow: "rgba(66, 48, 8, 0.28)",
  },
  thunderstorm: {
    scoopTop: "#9B6CE2",
    scoopTopLight: "#CBB0FA",
    scoopTopDark: "#532693",
    scoopBot: "#814ECE",
    scoopBotLight: "#B68CF5",
    scoopBotDark: "#421B7A",
    ripple: "#1E0836",
    drip: "#360E52",
    coneLight: "#E8B472",
    coneMid: "#BE813D",
    coneDark: "#7C4A19",
    coneLine: "#623811",
    ribbonDark: "#312E81",
    ribbonMid: "#CBD5E1",
    ribbonBright: "#FFFFFF",
    shadow: "rgba(10, 5, 35, 0.55)",
  },
  "black-ice": {
    scoopTop: "#363B48",
    scoopTopLight: "#61697C",
    scoopTopDark: "#14171F",
    scoopBot: "#282C37",
    scoopBotLight: "#4D5466",
    scoopBotDark: "#0F1117",
    ripple: "#0A0B0F",
    drip: "#1B1E26",
    coneLight: "#414652",
    coneMid: "#23262E",
    coneDark: "#0D0F14",
    coneLine: "#08090C",
    ribbonDark: "#475569",
    ribbonMid: "#CBD5E1",
    ribbonBright: "#FFFFFF",
    shadow: "rgba(0, 0, 0, 0.65)",
  },
};

function Blackberry({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const drupelets = [
    [0, -14], [-8, -11], [8, -11], [-12, -3], [-4, -4], [4, -4], [12, -3],
    [-10, 6], [-2, 5], [6, 5], [11, 6], [-6, 13], [2, 13], [0, 1],
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="15" ry="17" fill="#12061E" />
      {drupelets.map(([dx, dy], i) => (
        <g key={i}>
          <circle cx={dx} cy={dy} r="5.4" fill="#1E0B30" stroke="#0C0314" strokeWidth="0.6" />
          <circle cx={dx - 1.6} cy={dy - 1.6} r="1.7" fill="rgba(220,195,255,0.58)" />
        </g>
      ))}
    </g>
  );
}

function VioletCrystal({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <polygon points="0,-16 12,-5 9,12 -4,16 -13,4 -9,-9" fill="#8B5CF6" opacity="0.88" />
      <polygon points="0,-16 12,-5 0,1 -9,-9" fill="#DDD6FE" opacity="0.72" />
      <polygon points="0,1 12,-5 9,12 -4,16" fill="#5B21B6" opacity="0.78" />
      <polygon points="0,1 -9,-9 -13,4 -4,16" fill="#A78BFA" opacity="0.65" />
    </g>
  );
}

function PassionfruitHalf({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const seeds = [
    [-7, -6], [0, -8], [8, -5], [-10, 2], [-3, 1], [5, 2], [11, 3], [-6, 9], [2, 10], [8, 9],
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="22" ry="19" fill="#4A173B" />
      <ellipse cx="0" cy="0" rx="18" ry="15" fill="#F8E7B9" />
      <ellipse cx="0" cy="0" rx="15" ry="12.5" fill="#D98218" />
      {seeds.map(([sx, sy], i) => (
        <g key={i}>
          <ellipse cx={sx} cy={sy} rx="2.6" ry="2" fill="#FDE047" opacity="0.72" />
          <ellipse cx={sx} cy={sy} rx="1.6" ry="1.1" fill="#2A0B1E" />
        </g>
      ))}
    </g>
  );
}

function CitrusSlice({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <circle cx="0" cy="0" r="18" fill="#8B9E38" />
      <circle cx="0" cy="0" r="15.5" fill="#F8F7DA" />
      <circle cx="0" cy="0" r="13.5" fill="#F4D35E" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line
          key={a}
          x1="0"
          y1="0"
          x2={Math.cos((a * Math.PI) / 180) * 14}
          y2={Math.sin((a * Math.PI) / 180) * 14}
          stroke="#F8F7DA"
          strokeWidth="1.2"
        />
      ))}
      <circle cx="0" cy="0" r="2.2" fill="#F8F7DA" />
    </g>
  );
}

function MatchaLeaf({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path
        d="M0,-20 C12,-10 14,8 0,20 C-14,8 -12,-10 0,-20 Z"
        fill="#2D6A2E"
      />
      <path
        d="M0,-20 C7,-10 8,8 0,20 C-2,8 -2,-10 0,-20 Z"
        fill="#4E9443"
        opacity="0.7"
      />
      <path d="M0,-16 L0,17" stroke="#A7D98A" strokeWidth="1" opacity="0.75" />
    </g>
  );
}

function Pistachio({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="11" ry="7.5" fill="#7FB054" />
      <ellipse cx="-2" cy="-2" rx="6" ry="3" fill="#B6DC88" opacity="0.65" />
      <path d="M-8,1 C-2,5 5,4 9,-1" stroke="#4D6E2E" strokeWidth="1.1" fill="none" opacity="0.6" />
    </g>
  );
}

function CoconutCurl({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path
        d="M-16,4 C-12,-10 8,-14 18,-2 C12,0 2,2 -6,12 Z"
        fill="#FFFFFF"
        stroke="#B89B7A"
        strokeWidth="1.2"
      />
      <path
        d="M-16,4 C-8,-2 6,-4 18,-2"
        stroke="#6B4423"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

function HoneycombShard({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <polygon points="-14,-8 6,-15 16,-2 10,12 -11,10" fill="#E39D25" stroke="#9C5E08" strokeWidth="1" />
      <circle cx="-4" cy="-3" r="3" fill="#9C5E08" opacity="0.45" />
      <circle cx="5" cy="-1" r="2.6" fill="#9C5E08" opacity="0.45" />
      <circle cx="1" cy="6" r="3.2" fill="#9C5E08" opacity="0.45" />
      <polygon points="-14,-8 6,-15 1,-4 -9,-1" fill="#FDE08D" opacity="0.55" />
    </g>
  );
}

function CacaoCurl({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path
        d="M-16,6 C-12,-12 8,-14 18,0 C10,-4 -2,-2 -10,10 Z"
        fill="#1E2028"
        stroke="#64748B"
        strokeWidth="0.9"
      />
      <path
        d="M-12,0 C-4,-8 8,-8 15,0"
        stroke="rgba(226,232,240,0.45)"
        strokeWidth="1.2"
        fill="none"
      />
    </g>
  );
}

function FloatingIngredients({ id }: { id: ForecastId }) {
  switch (id) {
    case "thunderstorm":
      return (
        <g>
          <g className="float-el" data-depth="1.4"><Blackberry x={275} y={108} s={1.08} rot={-14} /></g>
          <g className="float-el" data-depth="0.9"><Blackberry x={435} y={176} s={1.15} rot={18} /></g>
          <g className="float-el" data-depth="1.2"><Blackberry x={125} y={248} s={0.78} rot={26} /></g>
          <g className="float-el" data-depth="1.5"><VioletCrystal x={148} y={392} s={1.2} rot={-20} /></g>
          <g className="float-el" data-depth="0.8"><VioletCrystal x={445} y={310} s={1.05} rot={34} /></g>
          <g className="float-el" data-depth="1.3"><Blackberry x={198} y={472} s={0.85} rot={-32} /></g>
          <g className="float-el" data-depth="1.1"><Blackberry x={378} y={448} s={0.95} rot={12} /></g>
        </g>
      );
    case "sunbreak":
      return (
        <g>
          <g className="float-el" data-depth="1.3"><PassionfruitHalf x={115} y={168} s={1.08} rot={-18} /></g>
          <g className="float-el" data-depth="1.1"><PassionfruitHalf x={435} y={182} s={1.18} rot={16} /></g>
          <g className="float-el" data-depth="0.9"><CitrusSlice x={385} y={115} s={0.76} rot={14} /></g>
          <g className="float-el" data-depth="1.4"><PassionfruitHalf x={410} y={365} s={0.92} rot={-28} /></g>
          <g className="float-el" data-depth="1.2"><CitrusSlice x={135} y={385} s={0.98} rot={-12} /></g>
          <g className="float-el" data-depth="0.8"><MatchaLeaf x={455} y={258} s={0.82} rot={42} /></g>
        </g>
      );
    case "monsoon":
      return (
        <g>
          <g className="float-el" data-depth="1.3"><MatchaLeaf x={130} y={145} s={1.05} rot={-38} /></g>
          <g className="float-el" data-depth="1.1"><MatchaLeaf x={445} y={165} s={1.12} rot={46} /></g>
          <g className="float-el" data-depth="0.9"><Pistachio x={125} y={325} s={1.35} rot={-22} /></g>
          <g className="float-el" data-depth="1.4"><MatchaLeaf x={425} y={358} s={0.95} rot={-15} /></g>
          <g className="float-el" data-depth="1.2"><Pistachio x={388} y={118} s={1.18} rot={19} /></g>
          <g className="float-el" data-depth="1.0"><MatchaLeaf x={165} y={425} s={0.85} rot={25} /></g>
        </g>
      );
    case "golden-hour":
      return (
        <g>
          <g className="float-el" data-depth="1.3"><HoneycombShard x={130} y={155} s={1.25} rot={-18} /></g>
          <g className="float-el" data-depth="1.1"><HoneycombShard x={432} y={185} s={1.3} rot={24} /></g>
          <g className="float-el" data-depth="0.9"><HoneycombShard x={392} y={385} s={1.15} rot={-28} /></g>
          <g className="float-el" data-depth="1.4"><HoneycombShard x={148} y={390} s={1.08} rot={32} /></g>
          <g className="float-el" data-depth="1.2"><circle cx="118" cy="272" r="7" fill="#FDE08D" opacity="0.72" /></g>
          <g className="float-el" data-depth="0.8"><circle cx="445" cy="295" r="9" fill="#FBBF24" opacity="0.65" /></g>
        </g>
      );
    case "whiteout":
      return (
        <g>
          <g className="float-el" data-depth="1.3"><CoconutCurl x={130} y={168} s={1.22} rot={-24} /></g>
          <g className="float-el" data-depth="1.1"><CoconutCurl x={428} y={192} s={1.18} rot={28} /></g>
          <g className="float-el" data-depth="1.4"><CoconutCurl x={152} y={392} s={1.05} rot={18} /></g>
          <g className="float-el" data-depth="0.9"><CoconutCurl x={410} y={375} s={1.25} rot={-15} /></g>
          <g className="float-el" data-depth="1.0"><circle cx="170" cy="260" r="6" fill="#FFFFFF" opacity="0.85" /></g>
          <g className="float-el" data-depth="1.2"><circle cx="442" cy="300" r="8" fill="#FFFFFF" opacity="0.75" /></g>
        </g>
      );
    case "black-ice":
      return (
        <g>
          <g className="float-el" data-depth="1.3"><CacaoCurl x={128} y={162} s={1.25} rot={-20} /></g>
          <g className="float-el" data-depth="1.1"><CacaoCurl x={432} y={182} s={1.28} rot={24} /></g>
          <g className="float-el" data-depth="1.4"><CacaoCurl x={148} y={392} s={1.12} rot={15} /></g>
          <g className="float-el" data-depth="0.9"><CacaoCurl x={412} y={372} s={1.18} rot={-32} /></g>
          <g className="float-el" data-depth="1.2"><polygon points="108,265 114,258 120,265 114,272" fill="#E2E8F0" opacity="0.85" /></g>
          <g className="float-el" data-depth="0.8"><polygon points="444,285 450,278 456,285 450,292" fill="#E2E8F0" opacity="0.8" /></g>
        </g>
      );
  }
}

export default function ForecastConeArt({ id, className = "" }: ForecastConeArtProps) {
  const p = PALETTES[id];
  const uid = `cone-${id}`;

  return (
    <svg
      viewBox="0 0 560 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${uid}-scoop-top`} cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor={p.scoopTopLight} />
          <stop offset="52%" stopColor={p.scoopTop} />
          <stop offset="100%" stopColor={p.scoopTopDark} />
        </radialGradient>

        <radialGradient id={`${uid}-scoop-bot`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor={p.scoopBotLight} />
          <stop offset="54%" stopColor={p.scoopBot} />
          <stop offset="100%" stopColor={p.scoopBotDark} />
        </radialGradient>

        <linearGradient id={`${uid}-cone`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={p.coneDark} />
          <stop offset="28%" stopColor={p.coneLight} />
          <stop offset="62%" stopColor={p.coneMid} />
          <stop offset="100%" stopColor={p.coneDark} />
        </linearGradient>

        <linearGradient id={`${uid}-ribbon-front`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={p.ribbonDark} />
          <stop offset="35%" stopColor={p.ribbonBright} />
          <stop offset="68%" stopColor={p.ribbonMid} />
          <stop offset="100%" stopColor={p.ribbonDark} />
        </linearGradient>

        <linearGradient id={`${uid}-ribbon-back`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={p.ribbonDark} />
          <stop offset="50%" stopColor={p.ribbonMid} />
          <stop offset="100%" stopColor={p.ribbonDark} />
        </linearGradient>

        <filter id={`${uid}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor={p.shadow} floodOpacity="1" />
        </filter>

        <clipPath id={`${uid}-cone-clip`}>
          <path d="M214,312 L346,312 L286,518 C283.5,526 276.5,526 274,518 Z" />
        </clipPath>
      </defs>

      {/* Subtle ambient glow behind cone */}
      <ellipse cx="280" cy="278" rx="145" ry="185" fill="rgba(255,255,255,0.06)" />

      {/* BACK spiral metallic ribbon arc (goes behind waffle cone) */}
      <path
        d="M352,298 C392,315 390,362 325,382 C255,402 188,424 226,456 C248,474 282,478 308,468"
        stroke={`url(#${uid}-ribbon-back)`}
        strokeWidth="13"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* MAIN CONE & SCOOPS GROUP */}
      <g filter={`url(#${uid}-shadow)`}>
        {/* Waffle Cone Body */}
        <path
          d="M214,312 L346,312 L286,518 C283.5,526 276.5,526 274,518 Z"
          fill={`url(#${uid}-cone)`}
        />

        {/* Waffle diamond grid texture */}
        <g clipPath={`url(#${uid}-cone-clip)`} stroke={p.coneLine} strokeWidth="2.1" opacity="0.42">
          {[-140, -100, -60, -20, 20, 60, 100, 140, 180, 220].map((offset) => (
            <line key={`a-${offset}`} x1={180 + offset} y1="280" x2={380 + offset - 160} y2="540" />
          ))}
          {[-140, -100, -60, -20, 20, 60, 100, 140, 180, 220].map((offset) => (
            <line key={`b-${offset}`} x1={380 - offset} y1="280" x2={180 - offset + 160} y2="540" />
          ))}
        </g>

        {/* Top shadow cast onto cone from bottom scoop */}
        <path
          d="M214,312 L346,312 L338,342 C310,356 250,356 222,342 Z"
          fill="rgba(0,0,0,0.22)"
          clipPath={`url(#${uid}-cone-clip)`}
        />

        {/* Crispy waffle rim highlight */}
        <ellipse cx="280" cy="312" rx="68" ry="12" fill={p.coneLight} opacity="0.85" />

        {/* BOTTOM SCOOP */}
        <g>
          <path
            d="M202,272 C196,228 228,198 280,198 C332,198 364,228 358,272 C366,288 356,314 338,318 C326,320 318,310 306,316 C294,322 276,324 260,315 C246,307 232,320 218,314 C202,308 194,290 202,272 Z"
            fill={`url(#${uid}-scoop-bot)`}
          />
          {/* Rich flavor ripple across bottom scoop */}
          <path
            d="M216,258 C242,248 265,280 296,262 C320,248 334,274 348,262"
            stroke={p.ripple}
            strokeWidth="11"
            strokeLinecap="round"
            opacity="0.62"
          />
          {/* Glossy scoop drip */}
          <path
            d="M242,308 L242,344 C242,350 250,350 250,344 L250,312 Z"
            fill={p.drip}
          />
          <path
            d="M312,312 L312,334 C312,340 319,340 319,334 L319,310 Z"
            fill={p.drip}
          />
          {/* Specular sheen */}
          <ellipse cx="250" cy="238" rx="34" ry="18" fill="rgba(255,255,255,0.20)" transform="rotate(-16 250 238)" />
        </g>

        {/* TOP SCOOP */}
        <g>
          <path
            d="M206,184 C200,136 232,102 280,102 C328,102 360,136 354,184 C364,200 352,226 334,230 C322,232 314,222 302,228 C290,234 270,236 256,226 C244,218 228,230 216,224 C202,216 198,200 206,184 Z"
            fill={`url(#${uid}-scoop-top)`}
          />
          {/* Marbled ripple across top scoop */}
          <path
            d="M222,162 C250,148 272,188 308,166 C324,156 336,174 344,168"
            stroke={p.ripple}
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path
            d="M236,196 C258,186 286,210 322,196"
            stroke={p.ripple}
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.45"
          />
          {/* Crown specular highlight */}
          <ellipse cx="252" cy="142" rx="38" ry="20" fill="rgba(255,255,255,0.28)" transform="rotate(-18 252 142)" />
          <ellipse cx="242" cy="134" rx="14" ry="7" fill="rgba(255,255,255,0.42)" transform="rotate(-18 242 134)" />
        </g>

        {/* Crown garnish for Thunderstorm / Whiteout / Monsoon */}
        {id === "thunderstorm" && (
          <g>
            <Blackberry x={272} y={96} s={0.78} rot={-12} />
            <Blackberry x={306} y={108} s={0.68} rot={20} />
          </g>
        )}
        {id === "monsoon" && (
          <g>
            <MatchaLeaf x={302} y={104} s={0.82} rot={36} />
            <Pistachio x={262} y={102} s={0.88} rot={-16} />
          </g>
        )}
        {id === "sunbreak" && (
          <g>
            <CitrusSlice x={312} y={108} s={0.72} rot={18} />
          </g>
        )}
        {id === "golden-hour" && (
          <g>
            <HoneycombShard x={294} y={98} s={0.88} rot={14} />
          </g>
        )}
        {id === "whiteout" && (
          <g>
            <CoconutCurl x={288} y={102} s={0.92} rot={-10} />
          </g>
        )}
        {id === "black-ice" && (
          <g>
            <CacaoCurl x={286} y={100} s={0.95} rot={12} />
          </g>
        )}
      </g>

      {/* FRONT spiral metallic chrome ribbon curving in front of the cone */}
      <path
        d="M352,298 C312,286 248,308 214,344 C192,368 232,390 296,386 C362,382 372,418 308,468"
        stroke="rgba(0,0,0,0.22)"
        strokeWidth="17"
        strokeLinecap="round"
        transform="translate(0 7)"
        style={{ filter: "blur(3px)" }}
      />
      <path
        d="M214,344 C194,368 236,390 298,386 C364,382 372,418 308,468"
        stroke={`url(#${uid}-ribbon-front)`}
        strokeWidth="15"
        strokeLinecap="round"
      />
      {/* Sharp chrome edge highlight */}
      <path
        d="M220,348 C206,367 244,384 298,381 C354,378 364,409 314,458"
        stroke="rgba(255,255,255,0.68)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* FLOATING PARALLAX INGREDIENTS */}
      <FloatingIngredients id={id} />
    </svg>
  );
}
