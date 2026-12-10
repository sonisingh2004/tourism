"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ODISHA_DISTRICTS, getDistrictById } from "@/data/odishaDistricts";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { SlideReveal } from "@/components/ui/MotionPrimitives";
import RegionTabs from "./explorer/RegionTabs";
import DistrictCombobox from "./explorer/DistrictCombobox";
import OdishaDistrictMap from "./explorer/OdishaDistrictMap";
import DistrictWeatherPanel from "./explorer/DistrictWeatherPanel";
import AttractionShowcaseCard from "./explorer/AttractionShowcaseCard";
import { useDistrictWeather } from "./explorer/useDistrictWeather";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function InteractiveMapSection({ embedded = false }) {
  const [selectedId, setSelectedId] = useState("puri");
  const [hoveredId, setHoveredId] = useState(null);
  const [regionFilter, setRegionFilter] = useState("all");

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

  // Selecting a district outside the active filter reveals the whole atlas so
  // the search list and the map always agree with the current selection.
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

  const content = (
    <div className="overflow-x-clip rounded-sm border border-border-warm bg-surface-card shadow-[0_28px_65px_-44px_rgba(18,33,28,0.58)]">
      {/* Unified explorer control bar */}
      <div className="relative z-30 border-b border-border-warm bg-surface-card px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0 space-y-2">
            <p className="text-xs font-medium text-ink-muted">
              Filter by region
            </p>
            <RegionTabs
              value={regionFilter}
              onChange={handleRegionFilter}
              layoutId="explorer-region-pill"
            />
          </div>

          <div className="w-full space-y-1.5 xl:w-[22rem]">
            <p className="text-xs font-medium text-ink-muted">
              {regionFilter === "all"
                ? "Search all 30 districts"
                : "Search districts in this region"}
            </p>
            <DistrictCombobox
              districts={filteredDistricts}
              value={selectedId}
              onSelect={selectDistrict}
              label="Jump to a district"
            />
          </div>
        </div>
      </div>

      {/* Connected map + editorial district/weather explorer */}
      <div className="grid grid-cols-1 xl:grid-cols-12 xl:items-stretch">
        <div className="bg-surface-warm xl:col-span-7">
          <OdishaDistrictMap
            selectedId={selectedDistrict.id}
            hoveredId={hoveredId}
            regionFilter={regionFilter}
            onSelect={selectDistrict}
            onHover={setHoveredId}
            onStepDistrict={stepDistrict}
            embeddedInFrame
          />
        </div>

        <div className="border-t border-border-warm bg-surface-card xl:col-span-5 xl:border-l xl:border-t-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDistrict.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            >
              {/* District header */}
              <div className="relative overflow-hidden border-b border-border-warm bg-brand-secondary p-5 text-background sm:p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-4 h-24 w-24 rounded-full border border-brand-ochre/20"
                />

                <div className="relative flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ochre">
                    <MapPin className="h-3.5 w-3.5" />
                    {selectedDistrict.regionLabel} · HQ:{" "}
                    {selectedDistrict.headquarters}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]">
                    {selectedDistrict.places.length} Featured Places
                  </span>
                </div>

                <motion.h3
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className="relative mt-2.5 font-serif text-3xl font-semibold text-background sm:text-[2.1rem]"
                >
                  {selectedDistrict.name} District
                </motion.h3>
                <p className="relative mt-1 max-w-md text-xs leading-relaxed text-background/80 sm:text-sm">
                  {selectedDistrict.tagline}
                </p>
              </div>

              {/* District live weather & compact forecast */}
              <DistrictWeatherPanel
                district={selectedDistrict}
                status={weatherStatus}
                weather={weatherData?.districtWeather || null}
                attribution={weatherData?.attribution || null}
                error={weatherError}
                onRetry={retryWeather}
              />

            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="border-t border-border-warm">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedDistrict.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
          >
            {/* Featured places for the selected district */}
            <div className="space-y-3.5 p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-sm font-semibold text-foreground">
                  Featured places in {selectedDistrict.name}
                </h4>
                <span className="text-[11px] text-ink-subtle">
                  Live weather at each site
                </span>
              </div>

              {selectedDistrict.places.length > 0 ? (
                <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:-mx-5 sm:px-5">
                  {selectedDistrict.places.map((place, idx) => (
                    <AttractionShowcaseCard
                      key={place.name}
                      place={place}
                      districtName={selectedDistrict.name}
                      weather={weatherData?.placesWeather?.[idx] || null}
                      weatherStatus={weatherStatus}
                      index={idx}
                    />
                  ))}
                </div>
              ) : null}
            </div>

            {/* District footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-warm bg-surface-warm px-5 py-4">
              <Button
                href={`/regions/${selectedDistrict.region}`}
                variant="primary"
                size="sm"
              >
                <span>Explore {selectedDistrict.regionLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
              <Link
                href="/tourist-places"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-secondary transition-colors hover:text-brand-primary"
              >
                All Tourist Places →
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section className="section-padding bg-background">
      <div className="container-tourism space-y-9">
        <SlideReveal from="left">
          <SectionHeading
            eyebrow="Odisha Travel & Weather Explorer"
            title="Explore Odisha, District by District"
            subtitle="Select any of Odisha's 30 districts on the living map to inspect live local weather, 24-hour and 3-day forecasts, and curated attractions."
            actionLabel="Open Full Tourist Map"
            actionHref="/travel-guides/tourist-map"
          />
        </SlideReveal>
        <SlideReveal from="up" delay={0.1}>
          {content}
        </SlideReveal>
      </div>
    </section>
  );
}
