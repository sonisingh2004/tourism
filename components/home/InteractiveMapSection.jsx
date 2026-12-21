"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Droplets, MapPin, Wind } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ODISHA_DISTRICTS, getDistrictById } from "@/data/odishaDistricts";
import { DESTINATIONS } from "@/data/destinations";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { SlideReveal } from "@/components/ui/MotionPrimitives";
import RegionTabs from "./explorer/RegionTabs";
import DistrictCombobox from "./explorer/DistrictCombobox";
import DistrictWeatherPanel from "./explorer/DistrictWeatherPanel";
import AttractionShowcaseCard from "./explorer/AttractionShowcaseCard";
import WeatherIcon from "./explorer/WeatherIcon";
import { useDistrictWeather } from "./explorer/useDistrictWeather";

function MapLoadingFrame() {
  return (
    <div className="flex h-[448px] flex-col items-center justify-center bg-gradient-to-br from-[#FBF7F0] via-[#F4EFE4] to-[#E6F4F2] sm:h-[508px] lg:h-full">
      <div className="flex items-center gap-2.5 rounded-full border border-white/80 bg-white/85 px-4 py-2 text-xs font-medium text-ink shadow-sm backdrop-blur-md">
        <span className="h-2 w-2 animate-ping rounded-full bg-brand-primary" />
        Preparing interactive 3D Odisha atlas...
      </div>
    </div>
  );
}

const OdishaDistrictMap = dynamic(
  () => import("./explorer/OdishaDistrictMap"),
  {
    ssr: false,
    loading: () => <MapLoadingFrame />,
  }
);

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function InteractiveMapSection({ embedded = false }) {
  const [selectedId, setSelectedId] = useState("puri");
  const [hoveredId, setHoveredId] = useState(null);
  const [regionFilter, setRegionFilter] = useState("all");
  const [rightTab, setRightTab] = useState("places");
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || shouldLoadMap) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setShouldLoadMap(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  const selectedDistrict = getDistrictById(selectedId);
  const {
    status: weatherStatus,
    data: weatherData,
    error: weatherError,
    retry: retryWeather,
  } = useDistrictWeather(selectedDistrict);

  const filteredDistricts = useMemo(
    () =>
      [...ODISHA_DISTRICTS]
        .filter(
          (district) =>
            regionFilter === "all" || district.region === regionFilter
        )
        .sort((a, b) => a.name.localeCompare(b.name)),
    [regionFilter]
  );

  const districtDestination = DESTINATIONS.find(
    (destination) => destination.slug === selectedDistrict.destinationSlug
  );
  const districtImage =
    districtDestination?.heroImage ||
    selectedDistrict.places?.[0]?.image ||
    "/images/temple-city-heritage.jpg";
  const districtHref = selectedDistrict.destinationSlug
    ? `/destinations/${selectedDistrict.destinationSlug}`
    : `/regions/${selectedDistrict.region}`;

  const selectDistrict = (nextId) => {
    setSelectedId(nextId);
    const nextDistrict = getDistrictById(nextId);
    if (regionFilter !== "all" && nextDistrict.region !== regionFilter) {
      setRegionFilter("all");
    }
  };

  const handleRegionFilter = (nextRegion) => {
    setRegionFilter(nextRegion);
    if (nextRegion !== "all" && selectedDistrict.region !== nextRegion) {
      const firstInRegion = ODISHA_DISTRICTS.find(
        (district) => district.region === nextRegion
      );
      if (firstInRegion) setSelectedId(firstInRegion.id);
    }
  };

  const stepDistrict = (delta) => {
    const pool = filteredDistricts.length ? filteredDistricts : ODISHA_DISTRICTS;
    const currentIndex = pool.findIndex((d) => d.id === selectedDistrict.id);
    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + delta + pool.length) % pool.length;
    setSelectedId(pool[nextIndex].id);
  };

  const liveCurrent = weatherData?.districtWeather?.current;

  const content = (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-3xl border border-white/75 bg-white/55 shadow-[0_38px_90px_-52px_rgba(21,43,60,0.6)] backdrop-blur-xl"
    >
      {/* Unified Full-Width Top Explorer Toolbar */}
      <div className="flex flex-col gap-3 border-b border-white/75 bg-white/72 px-4 py-3.5 backdrop-blur-xl sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div className="min-w-0">
          <RegionTabs
            value={regionFilter}
            onChange={handleRegionFilter}
            layoutId="explorer-region-pill"
          />
        </div>

        <div className="w-full shrink-0 sm:w-[19rem]">
          <DistrictCombobox
            districts={filteredDistricts}
            value={selectedId}
            onSelect={selectDistrict}
            label="Search or jump to a district"
          />
        </div>
      </div>

      {/* Matched-Height Two-Column Stage */}
      <div className="grid grid-cols-1 lg:h-[615px] lg:grid-cols-12">
        {/* LEFT — Interactive 3D Map */}
        <div className="flex min-h-0 min-w-0 flex-col border-b border-white/70 bg-gradient-to-br from-white/88 via-[#FBF7F0]/80 to-brand-teal-soft/55 lg:col-span-7 lg:h-full lg:border-b-0">
          {shouldLoadMap ? (
            <OdishaDistrictMap
              selectedId={selectedDistrict.id}
              hoveredId={hoveredId}
              regionFilter={regionFilter}
              onSelect={selectDistrict}
              onHover={setHoveredId}
              onStepDistrict={stepDistrict}
              embeddedInFrame
            />
          ) : (
            <MapLoadingFrame />
          )}
        </div>

        {/* RIGHT — Compact District Hero, Tabbed Attractions & Weather */}
        <div className="flex min-h-0 min-w-0 flex-col bg-white/82 backdrop-blur-xl lg:col-span-5 lg:h-full lg:border-l lg:border-white/75">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDistrict.id}
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{
                opacity: 0,
                y: -8,
                filter: "blur(4px)",
                transition: { duration: 0.16, ease: EASE_EDITORIAL },
              }}
              transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
              className="flex min-h-0 flex-1 flex-col"
            >
              {/* Compact District Hero */}
              <div className="relative h-36 w-full shrink-0 overflow-hidden bg-surface-dark sm:h-40">
                <motion.div
                  key={districtImage}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
                  className="absolute inset-0"
                >
                  <Image
                    src={districtImage}
                    alt={`${selectedDistrict.name} district, Odisha`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="img-vivid object-cover"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07141F]/92 via-[#07141F]/40 to-[#07141F]/10"
                />

                <div className="absolute inset-x-4 top-3 flex items-center justify-between gap-2 sm:inset-x-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#04101A]/45 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    <MapPin className="h-2.5 w-2.5 text-brand-ochre" />
                    {selectedDistrict.regionLabel}
                  </span>
                  <span className="rounded-full border border-white/25 bg-[#04101A]/45 px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
                    HQ · {selectedDistrict.headquarters}
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-3 sm:inset-x-5">
                  <h3 className="font-serif text-2xl font-medium leading-none text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:text-3xl">
                    {selectedDistrict.name}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-white/85">
                    {selectedDistrict.tagline}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-brand-gold-bright via-brand-primary-bright to-transparent"
                />
              </div>

              {/* Quick Live Weather Ribbon + Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/8 bg-gradient-to-r from-[#0F2437] to-[#173A4F] px-4 py-2 text-white sm:px-5">
                <button
                  type="button"
                  onClick={() =>
                    setRightTab((prev) =>
                      prev === "weather" ? "places" : "weather"
                    )
                  }
                  className="flex cursor-pointer items-center gap-2.5 text-left transition-opacity hover:opacity-90"
                  title="Switch to full live weather & forecast"
                >
                  {liveCurrent ? (
                    <>
                      <WeatherIcon
                        iconKey={liveCurrent.iconKey}
                        isDay={liveCurrent.isDay}
                        className="h-4 w-4 shrink-0 text-brand-gold-bright"
                      />
                      <span className="font-serif text-lg font-medium leading-none tabular-nums">
                        {Math.round(liveCurrent.tempC)}°C
                      </span>
                      <span className="hidden text-[11px] text-white/80 sm:inline">
                        {liveCurrent.conditionText}
                      </span>
                      <span className="inline-flex items-center gap-2 border-l border-white/20 pl-2 text-[10px] text-white/75 tabular-nums">
                        <span className="inline-flex items-center gap-0.5">
                          <Droplets className="h-2.5 w-2.5 text-brand-teal-bright" />
                          {liveCurrent.humidity}%
                        </span>
                        <span className="inline-flex items-center gap-0.5">
                          <Wind className="h-2.5 w-2.5 text-brand-gold-bright" />
                          {Math.round(liveCurrent.windKph)} km/h
                        </span>
                      </span>
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-white/75">
                      <Compass className="h-3.5 w-3.5 text-brand-gold-bright" />
                      {weatherStatus === "error"
                        ? "Weather unavailable"
                        : "Loading live weather…"}
                    </span>
                  )}
                </button>

                <div
                  role="tablist"
                  aria-label="District view"
                  className="inline-flex rounded-full border border-white/20 bg-white/10 p-0.5 backdrop-blur-md"
                >
                  {[
                    {
                      id: "places",
                      label: `Places (${selectedDistrict.places.length})`,
                    },
                    { id: "weather", label: "Forecast" },
                  ].map((tab) => {
                    const active = rightTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setRightTab(tab.id)}
                        className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                          active
                            ? "bg-white text-[#0F2437] shadow-sm"
                            : "text-white/80 hover:text-white"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scrollable Tab Body (Matches Left Map Height Cleanly) */}
              <div className="min-h-0 flex-1 overflow-y-auto">
                {rightTab === "weather" ? (
                  <DistrictWeatherPanel
                    district={selectedDistrict}
                    status={weatherStatus}
                    weather={weatherData?.districtWeather || null}
                    attribution={weatherData?.attribution || null}
                    error={weatherError}
                    onRetry={retryWeather}
                  />
                ) : (
                  <div className="space-y-2.5 p-3.5 sm:p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-brand-primary-dark">
                        Featured Places in {selectedDistrict.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setRightTab("weather")}
                        className="cursor-pointer text-[10px] font-semibold text-brand-teal-dark underline decoration-brand-teal/40 underline-offset-2 hover:text-brand-primary"
                      >
                        24h / 3-day forecast →
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {selectedDistrict.places.map((place, idx) => (
                        <AttractionShowcaseCard
                          key={`${selectedDistrict.id}-${place.name}`}
                          place={place}
                          districtName={selectedDistrict.name}
                          weather={weatherData?.placesWeather?.[idx] || null}
                          weatherStatus={weatherStatus}
                          index={idx}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Compact Explore Footer CTA */}
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-t border-white/70 bg-gradient-to-r from-white/80 to-brand-teal-soft/55 px-4 py-3 backdrop-blur-xl sm:px-5 lg:rounded-br-3xl">
                <Button href={districtHref} variant="primary" size="sm">
                  <span>Explore {selectedDistrict.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
                <Link
                  href={`/regions/${selectedDistrict.region}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-teal/25 bg-white/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-teal-dark shadow-sm transition-colors hover:border-brand-primary/40 hover:text-brand-primary-dark"
                >
                  <span>{selectedDistrict.regionLabel}</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section
      id="explore-map"
      aria-label="Explore Odisha district by district"
      className="bg-luminous-ivory section-padding relative overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="glow-orb top-24 -right-20 h-80 w-80 bg-brand-primary-bright/25"
      />
      <div
        aria-hidden="true"
        className="glow-orb bottom-10 -left-20 h-80 w-80 bg-brand-teal-bright/25"
      />
      <div className="container-tourism relative z-10">
        <SectionHeading
          eyebrow="Interactive Odisha Map"
          title="Explore Odisha, District by District."
          accent="District by District."
          subtitle="Discover hidden treasures, live weather and curated destinations across all 30 districts of Odisha."
          actionLabel="Open Full Tourist Map"
          actionHref="/travel-guides/tourist-map"
        />
        <SlideReveal
          from="up"
          delay={0.08}
          amount={0.02}
          className="mt-8 lg:mt-10"
        >
          {content}
        </SlideReveal>
      </div>
    </section>
  );
}
