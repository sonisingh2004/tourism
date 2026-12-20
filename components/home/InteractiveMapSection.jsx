"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ODISHA_DISTRICTS, getDistrictById } from "@/data/odishaDistricts";
import { DESTINATIONS } from "@/data/destinations";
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
    <div className="relative rounded-3xl border border-white/75 bg-white/55 shadow-[0_38px_90px_-52px_rgba(21,43,60,0.6)] backdrop-blur-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-start">
        {/* LEFT — Interactive atlas */}
        <div className="flex min-w-0 flex-col rounded-t-3xl border-b border-white/70 bg-gradient-to-br from-white/88 via-[#FBF7F0]/80 to-brand-teal-soft/55 backdrop-blur-xl lg:sticky lg:top-[88px] lg:col-span-7 lg:self-start lg:rounded-l-3xl lg:rounded-tr-none lg:border-b-0">
          <div className="border-b border-white/70 bg-white/60 px-4 py-4 backdrop-blur-xl sm:px-6 sm:py-5 lg:rounded-tl-3xl">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
              <div className="min-w-0 space-y-2">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                  Filter by region
                </p>
                <RegionTabs
                  value={regionFilter}
                  onChange={handleRegionFilter}
                  layoutId="explorer-region-pill"
                />
              </div>

              <div className="w-full space-y-1.5 xl:w-[21rem]">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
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

          <div className="flex flex-1 flex-col">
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
        </div>

        {/* RIGHT — Selected district story, live weather & attractions */}
        <div className="flex min-w-0 flex-col rounded-b-3xl border-t border-white/70 bg-white/78 backdrop-blur-xl lg:col-span-5 lg:rounded-r-3xl lg:rounded-bl-none lg:border-l lg:border-t-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDistrict.id}
              initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{
                opacity: 0,
                y: -10,
                filter: "blur(6px)",
                transition: { duration: 0.18, ease: EASE_EDITORIAL },
              }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="flex h-full flex-col"
            >
              {/* District photograph & title */}
              <div className="relative h-56 w-full overflow-hidden rounded-t-3xl bg-surface-dark sm:h-64 lg:rounded-tr-3xl lg:rounded-tl-none">
                <motion.div
                  key={districtImage}
                  initial={{ opacity: 0, scale: 1.12 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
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
                  className="absolute inset-0 bg-gradient-to-t from-[#07141F]/92 via-[#07141F]/42 to-[#07141F]/10"
                />

                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3 sm:inset-x-5 sm:top-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#04101A]/45 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                    <MapPin className="h-3 w-3 text-brand-ochre" />
                    {selectedDistrict.regionLabel}
                  </span>
                  <span className="rounded-full border border-white/25 bg-[#04101A]/45 px-2.5 py-1 text-right text-[9.5px] font-medium uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
                    HQ · {selectedDistrict.headquarters}
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-5">
                  <p className="inline-flex items-center gap-2 rounded-full border border-brand-gold-bright/40 bg-brand-gold-bright/15 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-brand-gold-bright backdrop-blur-md">
                    District Explorer
                  </p>
                  <h3 className="mt-2.5 font-serif text-3xl font-medium leading-none text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-4xl">
                    {selectedDistrict.name}
                  </h3>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85 sm:text-[13px]">
                    {selectedDistrict.tagline}
                  </p>
                </div>

                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: EASE_EDITORIAL }}
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-brand-gold-bright via-brand-primary-bright to-transparent"
                />
              </div>

              {/* Live weather */}
              <DistrictWeatherPanel
                district={selectedDistrict}
                status={weatherStatus}
                weather={weatherData?.districtWeather || null}
                attribution={weatherData?.attribution || null}
                error={weatherError}
                onRetry={retryWeather}
              />

              {/* Tourist attractions */}
              <div className="flex-1 space-y-3 px-4 py-4 sm:px-5 sm:py-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-brand-primary-dark">
                    Tourist Attractions
                  </h4>
                  <span className="text-[10px] text-ink-muted">
                    {selectedDistrict.places.length} places · live site weather
                  </span>
                </div>

                <div className="space-y-3">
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

              {/* Explore destination CTA */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-b-3xl border-t border-white/70 bg-gradient-to-r from-white/75 to-brand-teal-soft/65 px-4 py-4 backdrop-blur-xl sm:px-5 lg:rounded-bl-none lg:rounded-br-3xl">
                <Button href={districtHref} variant="primary" size="sm">
                  <span>Explore Destination</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
                <Link
                  href={`/regions/${selectedDistrict.region}`}
                  className="rb-star-border inline-flex items-center gap-1.5 rounded-full border border-brand-teal/25 bg-white/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-teal-dark shadow-[0_8px_20px_-16px_rgba(21,43,60,0.45)] backdrop-blur-md transition-colors hover:border-brand-primary/40 hover:text-brand-primary-dark"
                >
                  <span>Explore {selectedDistrict.regionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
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
          subtitle="Discover the hidden treasures, local experiences and natural beauty of all 30 districts of Odisha."
          actionLabel="Open Full Tourist Map"
          actionHref="/travel-guides/tourist-map"
        />
        <SlideReveal from="up" delay={0.08} amount={0.02} className="mt-11 lg:mt-14">
          {content}
        </SlideReveal>
      </div>
    </section>
  );
}
