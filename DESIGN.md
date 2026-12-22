# COLDFRONT — Design System & Concept Card

## Concept Card

- **Idea:** An atmospheric ice cream parlour where every scoop is a weather forecast — six small-batch moods served at exact sub-zero temperatures.
- **Metaphor:** Meteorological forecast desk meets tactile editorial gelato studio.
- **Signature:** Full-viewport interactive forecast stage featuring a photorealistic double-scoop waffle cone wrapped in a curved metallic spiral ribbon, surrounded by floating depth-layered ingredients, giant stacked ultra-condensed display typography, and seamless wheel/button/keyboard weather transitions.
- **Emotion:** Crisp, playful, sculptural, high-craft studio photography.
- **Motion verb:** *Drift and snap like barometric pressure shifts* — ingredients expand radially on transition, settle into gentle idle drift, and respond to pointer parallax.
- **Screenshot:** Full-screen Thunderstorm (`-12°`, electric indigo ground, giant `THUNDER / STORM` wordmark, vivid ube & blackberry waffle cone wrapped in silver spiral ribbon, floating blackberries & violet sugar crystals).

## Typography

- **Display:** `Anton` (Google Fonts) — ultra-condensed uppercase for giant backdrop weather words, headlines, and monumental footer wordmark. Negative tracking (`-0.02em`), tight leading (`0.82`–`0.92`).
- **Body / UI:** `Space Grotesk` (Google Fonts) — crisp geometric grotesk for nav, micro-specs, flavor pills, descriptions, and interactive cone builder UI.

## Forecast Palettes

| # | Forecast | Ground | Accent / Surface | Giant Type Color | Ink | Temp |
|---|---|---|---|---|---|---|
| 01 | **WHITEOUT** | `#E8ECF0` → `#D5DCE3` | `#FFFFFF` / `#CBD5E1` | `rgba(255,255,255,0.68)` | `#111827` | `-16°` |
| 02 | **MONSOON** | `#92BF87` → `#6FA364` | `#B8DCAC` / `#4E7A45` | `rgba(255,255,255,0.42)` | `#0F2411` | `-11°` |
| 03 | **GOLDEN HOUR** | `#D8A85A` → `#A86A28` | `#F5CF7B` / `#7C4818` | `rgba(255,244,214,0.36)` | `#241405` | `-10°` |
| 04 | **SUNBREAK** | `#D8C97E` → `#C69C4E` | `#F4E185` / `#8C5E1C` | `rgba(255,255,255,0.45)` | `#1F1A08` | `-14°` |
| 05 | **THUNDERSTORM** | `#251C8A` → `#130B47` | `#5F45E8` / `#0D0730` | `rgba(128,112,255,0.28)` | `#F5F3FF` | `-12°` |
| 06 | **BLACK ICE** | `#181A20` → `#090A0D` | `#323745` / `#050507` | `rgba(255,255,255,0.09)` | `#F4F4F5` | `-18°` |

## Layout Architecture

1. **Top Navigation (`fixed`, minimal):** `++ COLDFRONT` left · centered links (`Forecasts`, `Churnhouse`, `Build`, `Collection`) · pill CTA (`Build a cone →`) right. Ink adapts automatically to active forecast polarity.
2. **Hero Interactive Forecast Stage (`100svh`):** Left editorial block (eyebrow, stacked Anton headline, description, 3 note pills, CTA), giant split stacked wordmark, center floating cone with metallic spiral ribbon and 6–7 parallax ingredients, right rotating circular temperature stamp + micro-spec list (`TEMP`, `TEXTURE`, `SCOOPS`, `BEST FOR`), bottom progress bar + prev/next circular buttons.
3. **Churnhouse Section:** Asymmetric editorial craft story, temperature discipline specs, and small-batch churning cadence.
4. **Build a Cone Configurator:** Interactive customizer (choose base weather scoop 1 & 2, cone style, toppings) with live layered visual preview, dynamic price, and interactive bag drawer.
5. **Collection Grid:** All 6 weather forecasts in a responsive editorial poster grid with click-to-preview-on-stage and quick-build actions.
6. **Footer:** Monumental `COLDFRONT` wordmark, shop coordinates/hours, navigation, and dispatch signup.
