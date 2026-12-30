export type ForecastId =
  | "whiteout"
  | "monsoon"
  | "golden-hour"
  | "sunbreak"
  | "thunderstorm"
  | "black-ice";

export interface Forecast {
  id: ForecastId;
  indexLabel: string;
  name: string;
  wordTop: string;
  wordBottom: string;
  headline: [string, string];
  lead: string;
  description: string;
  notes: [string, string, string];
  temp: string;
  tempValue: string;
  texture: string;
  scoops: string;
  bestFor: string;
  stampLabel: string;
  ctaLabel: string;
  image: string;
  isCutout: boolean;
  bgBase: string;
  bgGradient: string;
  glowColor: string;
  wordColor: string;
  ink: string;
  mutedInk: string;
  pillBg: string;
  pillBorder: string;
  accentHex: string;
  scoopHex: string;
  isDark: boolean;
  price: number;
  base: "Dairy" | "Sorbet" | "Plant";
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const FORECASTS: Forecast[] = [
  {
    id: "whiteout",
    indexLabel: "01",
    name: "WHITEOUT",
    wordTop: "WHITE",
    wordBottom: "OUT",
    headline: ["FIRST SNOW,", "QUIET CREAM."],
    lead: "Toasted Coconut & Vanilla Bean.",
    description:
      "Slow-steeped Madagascar vanilla bean folded into cold-pressed coconut cream, finished with crisp toasted shavings and sea air.",
    notes: ["Toasted coconut", "Vanilla bean", "Whipped cream"],
    temp: "-16°",
    tempValue: "-16°C",
    texture: "Silky",
    scoops: "Two",
    bestFor: "Resetting the palate",
    stampLabel: "COLD FRONT · WHITEOUT · -16°C · ",
    ctaLabel: "Build a whiteout cone",
    image: `${BASE}/images/whiteout.png`,
    isCutout: true,
    bgBase: "#DDE3EA",
    bgGradient:
      "radial-gradient(circle at 50% 44%, #EFF3F7 0%, #DDE3EA 52%, #C9D2DC 100%)",
    glowColor: "rgba(255, 255, 255, 0.85)",
    wordColor: "rgba(255, 255, 255, 0.72)",
    ink: "#101828",
    mutedInk: "rgba(16, 24, 40, 0.68)",
    pillBg: "rgba(255, 255, 255, 0.55)",
    pillBorder: "rgba(16, 24, 40, 0.14)",
    accentHex: "#475569",
    scoopHex: "#EFECE6",
    isDark: false,
    price: 7.5,
    base: "Plant",
  },
  {
    id: "monsoon",
    indexLabel: "02",
    name: "MONSOON",
    wordTop: "MON",
    wordBottom: "SOON",
    headline: ["GREEN", "AFTER RAIN."],
    lead: "Uji Matcha & Roasted Pistachio.",
    description:
      "Shade-grown matcha churned low with Sicilian pistachio paste and bright pandan cream ribbons that cool like wet leaves.",
    notes: ["Uji matcha", "Pistachio", "Pandan cream"],
    temp: "-11°",
    tempValue: "-11°C",
    texture: "Velvet",
    scoops: "Two",
    bestFor: "Humid afternoons",
    stampLabel: "HUMIDITY HIGH · MONSOON · -11°C · ",
    ctaLabel: "Build a monsoon cone",
    image: `${BASE}/images/monsoon.png`,
    isCutout: true,
    bgBase: "#82B377",
    bgGradient:
      "radial-gradient(circle at 50% 42%, #9CCB91 0%, #82B377 54%, #64925A 100%)",
    glowColor: "rgba(203, 240, 192, 0.48)",
    wordColor: "rgba(255, 255, 255, 0.46)",
    ink: "#0F2411",
    mutedInk: "rgba(15, 36, 17, 0.74)",
    pillBg: "rgba(255, 255, 255, 0.22)",
    pillBorder: "rgba(15, 36, 17, 0.18)",
    accentHex: "#2F5E28",
    scoopHex: "#7CA95E",
    isDark: false,
    price: 8.0,
    base: "Dairy",
  },
  {
    id: "golden-hour",
    indexLabel: "03",
    name: "GOLDEN HOUR",
    wordTop: "GOLDEN",
    wordBottom: "HOUR",
    headline: ["LATE LIGHT,", "SLOW GOLD."],
    lead: "Saffron Honeycomb & Salted Caramel.",
    description:
      "Steeped Kashmiri saffron cream threaded with bitter-sweet burnt caramel and crisp shattered honeycomb that melts at 6 pm.",
    notes: ["Saffron", "Honeycomb", "Burnt caramel"],
    temp: "-10°",
    tempValue: "-10°C",
    texture: "Dense",
    scoops: "Two",
    bestFor: "Golden hour walks",
    stampLabel: "LOW SUN · GOLDEN HOUR · -10°C · ",
    ctaLabel: "Build a golden hour cone",
    image: `${BASE}/images/golden-hour.png`,
    isCutout: true,
    bgBase: "#C18C43",
    bgGradient:
      "radial-gradient(circle at 50% 42%, #D49E52 0%, #C18C43 54%, #9A6421 100%)",
    glowColor: "rgba(255, 232, 168, 0.45)",
    wordColor: "rgba(255, 245, 220, 0.36)",
    ink: "#231405",
    mutedInk: "rgba(35, 20, 5, 0.74)",
    pillBg: "rgba(255, 248, 225, 0.24)",
    pillBorder: "rgba(35, 20, 5, 0.18)",
    accentHex: "#7C450E",
    scoopHex: "#E0A44B",
    isDark: false,
    price: 8.5,
    base: "Dairy",
  },
  {
    id: "sunbreak",
    indexLabel: "04",
    name: "SUNBREAK",
    wordTop: "SUN",
    wordBottom: "BREAK",
    headline: ["CLOUDS", "PART HERE."],
    lead: "Passionfruit & Yuzu Sorbet.",
    description:
      "A dairy-free sorbet that tastes like the first sun after a grey week: passionfruit pulp, yuzu zest and nothing heavy at all.",
    notes: ["Passionfruit", "Yuzu", "Dairy-free"],
    temp: "-14°",
    tempValue: "-14°C",
    texture: "Icy-bright",
    scoops: "Two",
    bestFor: "Brightening up",
    stampLabel: "UV RISING · SUNBREAK · -14°C · ",
    ctaLabel: "Build a sunbreak cone",
    image: `${BASE}/images/sunbreak.png`,
    isCutout: true,
    bgBase: "#D2BA6F",
    bgGradient:
      "radial-gradient(circle at 50% 42%, #E6D58F 0%, #D2BA6F 55%, #B89347 100%)",
    glowColor: "rgba(255, 242, 165, 0.55)",
    wordColor: "rgba(255, 255, 255, 0.5)",
    ink: "#1E1907",
    mutedInk: "rgba(30, 25, 7, 0.72)",
    pillBg: "rgba(255, 255, 255, 0.24)",
    pillBorder: "rgba(30, 25, 7, 0.16)",
    accentHex: "#8C5E1C",
    scoopHex: "#EBC24E",
    isDark: false,
    price: 7.5,
    base: "Sorbet",
  },
  {
    id: "thunderstorm",
    indexLabel: "05",
    name: "THUNDERSTORM",
    wordTop: "THUNDER",
    wordBottom: "STORM",
    headline: ["LOUD, PURPLE,", "ELECTRIC."],
    lead: "Ube & Blackberry.",
    description:
      "Roasted ube cream with a blackberry ripple that lands like a bass note, under a crackle of violet sugar.",
    notes: ["Roasted ube", "Blackberry", "Violet sugar"],
    temp: "-12°",
    tempValue: "-12°C",
    texture: "Plush",
    scoops: "Two",
    bestFor: "Turning the lights off",
    stampLabel: "STORM CELL · THUNDERSTORM · -12°C · ",
    ctaLabel: "Build a thunderstorm cone",
    image: `${BASE}/images/thunderstorm.png`,
    isCutout: true,
    bgBase: "#1F1775",
    bgGradient:
      "radial-gradient(circle at 52% 40%, #372CB5 0%, #1F1775 55%, #110A42 100%)",
    glowColor: "rgba(130, 102, 255, 0.42)",
    wordColor: "rgba(130, 118, 255, 0.30)",
    ink: "#F5F3FF",
    mutedInk: "rgba(245, 243, 255, 0.72)",
    pillBg: "rgba(255, 255, 255, 0.10)",
    pillBorder: "rgba(255, 255, 255, 0.20)",
    accentHex: "#A78BFA",
    scoopHex: "#8E5CD9",
    isDark: true,
    price: 8.5,
    base: "Dairy",
  },
  {
    id: "black-ice",
    indexLabel: "06",
    name: "BLACK ICE",
    wordTop: "BLACK",
    wordBottom: "ICE",
    headline: ["DARK, SHARP,", "MIDNIGHT."],
    lead: "Black Sesame & Smoked Cacao.",
    description:
      "Stone-ground toasted black sesame churned with 72% smoked dark chocolate ganache and a whisper of flaky Maldon salt.",
    notes: ["Black sesame", "Smoked cacao", "Sea salt"],
    temp: "-18°",
    tempValue: "-18°C",
    texture: "Crisp-dense",
    scoops: "Two",
    bestFor: "Late night drives",
    stampLabel: "FREEZE WARNING · BLACK ICE · -18°C · ",
    ctaLabel: "Build a black ice cone",
    image: `${BASE}/images/black-ice.png`,
    isCutout: true,
    bgBase: "#12141A",
    bgGradient:
      "radial-gradient(circle at 50% 42%, #242834 0%, #12141A 56%, #07080B 100%)",
    glowColor: "rgba(148, 163, 184, 0.22)",
    wordColor: "rgba(255, 255, 255, 0.08)",
    ink: "#F4F4F5",
    mutedInk: "rgba(244, 244, 245, 0.66)",
    pillBg: "rgba(255, 255, 255, 0.08)",
    pillBorder: "rgba(255, 255, 255, 0.16)",
    accentHex: "#94A3B8",
    scoopHex: "#2D313C",
    isDark: true,
    price: 8.5,
    base: "Plant",
  },
];

export interface ConeOption {
  id: string;
  name: string;
  detail: string;
  priceAdd: number;
  swatch: string;
}

export const CONE_OPTIONS: ConeOption[] = [
  {
    id: "classic-waffle",
    name: "Classic Waffle",
    detail: "Brown butter & Madagascar vanilla",
    priceAdd: 0,
    swatch: "#D4A364",
  },
  {
    id: "charcoal-waffle",
    name: "Charcoal Waffle",
    detail: "Activated bamboo & toasted sesame",
    priceAdd: 1.0,
    swatch: "#26282E",
  },
  {
    id: "matcha-waffle",
    name: "Matcha Waffle",
    detail: "Crisp green tea batter, lightly sweet",
    priceAdd: 1.0,
    swatch: "#6F9B64",
  },
  {
    id: "insulated-cup",
    name: "Insulated Cup",
    detail: "Keeps scoops cold 25 min longer",
    priceAdd: 0,
    swatch: "#E2E8F0",
  },
];

export interface ToppingOption {
  id: string;
  name: string;
  priceAdd: number;
  color: string;
}

export const TOPPING_OPTIONS: ToppingOption[] = [
  { id: "violet-sugar", name: "Violet Sugar Crackle", priceAdd: 1.0, color: "#A78BFA" },
  { id: "honeycomb", name: "Shattered Honeycomb", priceAdd: 1.25, color: "#F59E0B" },
  { id: "coconut-flakes", name: "Toasted Coconut Curls", priceAdd: 0.75, color: "#F5EFE6" },
  { id: "blackberry-ripple", name: "Blackberry Jam Swirl", priceAdd: 1.25, color: "#4C1D95" },
  { id: "pistachio-dust", name: "Sicilian Pistachio Dust", priceAdd: 1.5, color: "#84CC16" },
  { id: "sea-salt", name: "Flaky Sea Salt", priceAdd: 0.5, color: "#CBD5E1" },
];
