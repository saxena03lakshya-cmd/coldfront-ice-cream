# COLDFRONT — Stack Your Weather

An atmospheric, editorial ice cream parlour website built with **Next.js 16**, **Tailwind CSS v4**, **GSAP**, and **Lenis** smooth scroll. Inspired by weather-themed artisanal forecast styling.

## Highlights

- **6 Interactive Weather Forecasts:** `WHITEOUT` (-16°), `MONSOON` (-11°), `GOLDEN HOUR` (-10°), `SUNBREAK` (-14°), `THUNDERSTORM` (-12°), and `BLACK ICE` (-18°).
- **Full-Viewport Forecast Stage:** Giant two-line stacked ultra-condensed display typography (`Anton`), custom 3D-shaded layered waffle cone artwork with curved brushed-silver metallic spiral ribbon, floating depth-layered ingredients, pointer parallax tilt, rotating dashed circular temperature stamp, keyboard/swipe/button switching, and adaptive navigation bar.
- **Churnhouse Section:** Craft philosophy, slow cold steep timings, and exact serving temperature standards.
- **Interactive Cone Builder:** Pick base forecast scoop, optional second scoop, vessel (`Classic Waffle`, `Charcoal Waffle`, `Matcha Waffle`, `Insulated Cup`), and up to 3 weather garnishes with live visual preview, dynamic pricing, and slide-out order preview bag drawer.
- **Collection Archive:** Responsive poster grid of all 6 weather forecasts with one-click preview-on-stage and quick-build actions.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm start
```

## Notes on Assets

Custom 3D-shaded vector studio cone artwork and floating ingredients are rendered via `src/components/ForecastConeArt.tsx` so every forecast loads instantaneously with crisp resolution and full parallax depth. You can optionally replace them with photorealistic studio renders in `public/images/<forecast-id>.png` at any time.
