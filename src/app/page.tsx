"use client";

import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FORECASTS, type Forecast } from "@/data/forecasts";
import Navbar from "@/components/Navbar";
import ForecastHero from "@/components/ForecastHero";
import ChurnhouseSection from "@/components/ChurnhouseSection";
import ConeBuilderSection, {
  type BuiltConeItem,
} from "@/components/ConeBuilderSection";
import CollectionSection from "@/components/CollectionSection";
import BagDrawer from "@/components/BagDrawer";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scoopOne, setScoopOne] = useState<Forecast>(FORECASTS[4]); // Thunderstorm default in builder
  const [scoopTwo, setScoopTwo] = useState<Forecast | null>(FORECASTS[3]); // Sunbreak
  const [coneId, setConeId] = useState("classic-waffle");
  const [selectedToppings, setSelectedToppings] = useState<string[]>([
    "violet-sugar",
  ]);
  const [bagItems, setBagItems] = useState<BuiltConeItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  // Sync Lenis smooth scrolling cleanly with GSAP ScrollTrigger!
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
    };
  }, []);

  const handleJumpToBuilder = () => {
    document.getElementById("build")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBuildForecast = (forecast: Forecast) => {
    setScoopOne(forecast);
    handleJumpToBuilder();
  };

  const handlePreviewFromCollection = (index: number) => {
    const heroEl = document.getElementById("forecasts");
    if (!heroEl) return;
    const totalScrollable = heroEl.offsetHeight - window.innerHeight;
    const targetY =
      heroEl.offsetTop + (index / (FORECASTS.length - 1)) * totalScrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const handleToggleTopping = (id: string) => {
    setSelectedToppings((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length < 3
        ? [...prev, id]
        : prev
    );
  };

  const handleResetBuilder = () => {
    setScoopOne(FORECASTS[activeIndex]);
    setScoopTwo(null);
    setConeId("classic-waffle");
    setSelectedToppings([]);
  };

  const handleAddToBag = (item: BuiltConeItem) => {
    setBagItems((prev) => [...prev, item]);
    setBagOpen(true);
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-clip">
      <Navbar
        active={FORECASTS[activeIndex]}
        bagCount={bagItems.length}
        onOpenBag={() => setBagOpen(true)}
        onJumpToBuilder={handleJumpToBuilder}
      />

      <ForecastHero
        forecasts={FORECASTS}
        activeIndex={activeIndex}
        onActiveChange={setActiveIndex}
        onBuildForecast={handleBuildForecast}
      />

      <ChurnhouseSection />

      <ConeBuilderSection
        forecasts={FORECASTS}
        scoopOne={scoopOne}
        scoopTwo={scoopTwo}
        coneId={coneId}
        selectedToppings={selectedToppings}
        onSetScoopOne={setScoopOne}
        onSetScoopTwo={setScoopTwo}
        onSetConeId={setConeId}
        onToggleTopping={handleToggleTopping}
        onReset={handleResetBuilder}
        onAddToBag={handleAddToBag}
      />

      <CollectionSection
        forecasts={FORECASTS}
        activeId={FORECASTS[activeIndex].id}
        onPreview={handlePreviewFromCollection}
        onBuild={handleBuildForecast}
      />

      <Footer />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onRemove={(id) =>
          setBagItems((prev) => prev.filter((item) => item.id !== id))
        }
        onClear={() => setBagItems([])}
      />
    </main>
  );
}
