"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Compass, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ODISHA_DISTRICTS, getDistrictById } from "@/data/odishaDistricts";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { EditorialReveal } from "@/components/ui/MotionPrimitives";

const REGION_FILLS = {
  east: { base: "#D5E3DF", hover: "#DFB782", label: "East" },
  central: { base: "#ECE2CE", hover: "#DFB782", label: "Central" },
  north: { base: "#DBE5D5", hover: "#DFB782", label: "North" },
  west: { base: "#EEDBD1", hover: "#DFB782", label: "West" },
  south: { base: "#E1DFEA", hover: "#DFB782", label: "South" },
};

const REGION_FILTER_OPTIONS = [
  { id: "all", label: "All 30 Districts" },
  { id: "east", label: "East" },
  { id: "central", label: "Central" },
  { id: "north", label: "North" },
  { id: "west", label: "West" },
  { id: "south", label: "South" },
];

export default function InteractiveMapSection({ embedded = false }) {
  const [selectedId, setSelectedId] = useState("puri");
  const [hoveredId, setHoveredId] = useState(null);
  const [regionFilter, setRegionFilter] = useState("all");

  const selectedDistrict = getDistrictById(selectedId);
  const hoveredDistrict = hoveredId ? getDistrictById(hoveredId) : null;

  const sortedDistricts = useMemo(
    () =>
      [...ODISHA_DISTRICTS]
        .filter((d) => regionFilter === "all" || d.region === regionFilter)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [regionFilter]
  );

  const handleRegionFilter = (nextRegion) => {
    setRegionFilter(nextRegion);
    if (nextRegion !== "all" && selectedDistrict.region !== nextRegion) {
      const firstInRegion = ODISHA_DISTRICTS.find((d) => d.region === nextRegion);
      if (firstInRegion) setSelectedId(firstInRegion.id);
    }
  };

  const content = (
    <div className="space-y-6">
      {/* Top Toolbar: Region Filter + Quick District Dropdown */}
      <div className="flex flex-col gap-3 rounded-sm border border-border-warm bg-surface-warm p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          {REGION_FILTER_OPTIONS.map((opt) => {
            const active = regionFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleRegionFilter(opt.id)}
                className={`shrink-0 rounded-sm px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  active
                    ? "bg-brand-secondary text-background"
                    : "border border-border-warm bg-background text-foreground hover:border-brand-primary"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <label
            htmlFor="district-jump-select"
            className="shrink-0 text-xs font-medium text-ink-muted"
          >
            District:
          </label>
          <select
            id="district-jump-select"
            value={selectedDistrict.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="h-9 w-full rounded-sm border border-border-warm bg-background px-3 text-xs font-semibold text-foreground focus:border-brand-primary sm:w-auto"
          >
            {sortedDistricts.map((dist) => (
              <option key={dist.id} value={dist.id}>
                {dist.name} ({dist.regionLabel})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Map + Selected District Places */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
        {/* Left: Real 30-District SVG Map of Odisha */}
        <div className="relative overflow-hidden rounded-sm border border-border-warm bg-surface-warm p-4 sm:p-6 lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-brand-secondary">
              <Compass className="h-4 w-4 text-brand-primary" />
              Click any of Odisha&apos;s 30 districts to explore places
            </span>
            <span className="rounded-sm border border-border-warm bg-background px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand-secondary">
              {hoveredDistrict
                ? `${hoveredDistrict.name} · ${hoveredDistrict.regionLabel}`
                : `Selected: ${selectedDistrict.name}`}
            </span>
          </div>

          <div className="relative w-full">
            <svg
              viewBox="0 0 1000 840"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Interactive district map of Odisha showing all 30 districts"
            >
              {/* Heritage Map Parchment Backdrop */}
              <rect x="0" y="0" width="1000" height="840" fill="#F2EFE6" rx="4" />

              {/* Bay of Bengal coastal water accent on SE side */}
              <path
                d="M520,840 L1000,840 L1000,320 Q880,450 760,570 T520,840 Z"
                fill="#E2EBE8"
              />
              <text
                x="760"
                y="700"
                fontSize="18"
                fontWeight="600"
                letterSpacing="5"
                fill="#173D32"
                opacity="0.32"
              >
                BAY OF BENGAL
              </text>

              {/* All 30 Real District Polygons */}
              {ODISHA_DISTRICTS.map((dist) => {
                const isSelected = dist.id === selectedDistrict.id;
                const isHovered = dist.id === hoveredId;
                const isDimmed =
                  regionFilter !== "all" && dist.region !== regionFilter;
                const regionStyle =
                  REGION_FILLS[dist.region] || REGION_FILLS.central;

                const fill = isSelected
                  ? "#B66F4B"
                  : isHovered
                    ? "#DFB782"
                    : regionStyle.base;

                return (
                  <path
                    key={dist.id}
                    d={dist.path}
                    fillRule="evenodd"
                    fill={fill}
                    fillOpacity={isDimmed && !isSelected ? 0.4 : 1}
                    stroke="#F7F5EF"
                    strokeWidth={isSelected ? 2.8 : 1.4}
                    strokeLinejoin="round"
                    tabIndex={0}
                    role="button"
                    aria-label={`${dist.name} District (${dist.regionLabel})`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(dist.id)}
                    onMouseEnter={() => setHoveredId(dist.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(dist.id);
                      }
                    }}
                    className="cursor-pointer transition-[fill,fill-opacity,stroke-width] duration-300 ease-out focus:outline-none focus-visible:stroke-brand-secondary-dark focus-visible:stroke-[3px]"
                  />
                );
              })}

              {/* District Name Labels positioned at geometric centroids */}
              {ODISHA_DISTRICTS.map((dist) => {
                const isSelected = dist.id === selectedDistrict.id;
                const isDimmed =
                  regionFilter !== "all" && dist.region !== regionFilter;
                const shortName = dist.name.split(" (")[0];

                return (
                  <text
                    key={`lbl-${dist.id}`}
                    x={dist.labelX}
                    y={dist.labelY}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={isSelected ? "13.5" : "10.8"}
                    fontWeight={isSelected ? "700" : "500"}
                    fill={isSelected ? "#F7F5EF" : "#242822"}
                    stroke={isSelected ? "#965536" : "#F7F5EF"}
                    strokeWidth={isSelected ? "2.8" : "2.2"}
                    paintOrder="stroke"
                    opacity={isDimmed && !isSelected ? 0.35 : 0.94}
                    pointerEvents="none"
                  >
                    {shortName}
                  </text>
                );
              })}
            </svg>
          </div>

          {/* Regional Color Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-warm pt-3 text-[11px] text-ink-muted">
            <div className="flex flex-wrap items-center gap-3">
              {Object.entries(REGION_FILLS).map(([key, cfg]) => (
                <span key={key} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-3 w-3 rounded-xs border border-black/15"
                    style={{ backgroundColor: cfg.base }}
                  />
                  <span>{cfg.label}</span>
                </span>
              ))}
            </div>
            <span className="font-semibold text-brand-secondary">
              30 Districts · 60+ Attractions
            </span>
          </div>
        </div>

        {/* Right: Selected District & Minimum 2 Tourism Places (Animated) */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDistrict.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-sm border border-border-warm bg-surface-card shadow-md"
            >
              {/* District Header Banner */}
              <div className="border-b border-border-warm bg-brand-secondary p-6 text-background">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ochre">
                    <MapPin className="h-3.5 w-3.5" />
                    {selectedDistrict.regionLabel} · HQ: {selectedDistrict.headquarters}
                  </span>
                  <span className="rounded-sm border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                    {selectedDistrict.places.length} Featured Places
                  </span>
                </div>
                <motion.h3 initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.35, ease:[0.22,1,0.36,1]}} className="mt-2 font-serif text-3xl font-semibold text-background">
                  {selectedDistrict.name} District
                </motion.h3>
                <p className="mt-1 text-xs leading-relaxed text-background/80 sm:text-sm">
                  {selectedDistrict.tagline}
                </p>
              </div>

              {/* Places List (2–3 Tourism Places per District) */}
              <div className="divide-y divide-border-warm">
                {selectedDistrict.places.map((place) => (
                  <article
                    key={place.name}
                    className="group flex gap-4 p-4 transition-colors hover:bg-surface-warm/70 sm:p-5"
                  >
                    <Link
                      href={place.href}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-sm border border-border-warm sm:h-26 sm:w-28"
                    >
                      <Image
                        src={place.image}
                        alt={`${place.name} in ${selectedDistrict.name}`}
                        fill
                        sizes="120px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-primary">
                            {place.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
                            <Calendar className="h-3 w-3 text-brand-secondary" />
                            {place.bestTime}
                          </span>
                        </div>

                        <Link href={place.href}>
                          <h4 className="mt-0.5 font-serif text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-primary">
                            {place.name}
                          </h4>
                        </Link>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                          {place.description}
                        </p>
                      </div>

                      <Link
                        href={place.href}
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-secondary hover:text-brand-primary"
                      >
                        <span>Explore Place</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* District Footer Actions */}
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
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-secondary hover:text-brand-primary"
                >
                  All Tourist Places →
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
    <section className="section-padding bg-background">
      <div className="container-tourism space-y-10">
        <EditorialReveal>
          <SectionHeading
            eyebrow="30-District Explorer"
            title="Interactive District Map of Odisha"
            subtitle="Click any district across Odisha to discover its signature heritage, nature, coastal, and cultural attractions."
            actionLabel="Open Full Tourist Map"
            actionHref="/travel-guides/tourist-map"
          />
        </EditorialReveal>
        {content}
      </div>
    </section>
  );
}
