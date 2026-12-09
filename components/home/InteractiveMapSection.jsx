"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Compass, MapPin } from "lucide-react";
import { ODISHA_DISTRICTS, getDistrictById } from "@/data/odishaDistricts";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const REGION_FILLS = {
  east: { base: "#dfecec", hover: "#bdd8da", label: "East" },
  central: { base: "#f3e5cf", hover: "#e7cd9f", label: "Central" },
  north: { base: "#e1ebdc", hover: "#c4dab9", label: "North" },
  west: { base: "#f2ded6", hover: "#e5bfb0", label: "West" },
  south: { base: "#e4e3ee", hover: "#c8c6dd", label: "South" },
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
                className={`shrink-0 rounded-sm px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? "bg-brand-secondary text-white"
                    : "bg-white text-foreground border border-border-warm hover:border-brand-primary"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="district-jump-select"
            className="shrink-0 text-xs font-semibold text-ink-muted"
          >
            District:
          </label>
          <select
            id="district-jump-select"
            value={selectedDistrict.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="h-9 rounded-sm border border-border-warm bg-white px-3 text-xs font-semibold text-foreground focus:border-brand-primary focus:outline-none"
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
        <div className="relative overflow-hidden rounded-sm border border-border-warm bg-[#eef5f9] p-3 sm:p-5 lg:col-span-7">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-brand-secondary">
              <Compass className="h-4 w-4 text-brand-primary" />
              Click any of Odisha&apos;s 30 districts to explore places
            </span>
            <span className="rounded-sm bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand-secondary border border-border-warm">
              {hoveredDistrict
                ? `${hoveredDistrict.name} • ${hoveredDistrict.regionLabel}`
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
              {/* Subtle Sea / Coordinate Backdrop */}
              <rect x="0" y="0" width="1000" height="840" fill="#eef5f9" rx="4" />

              {/* Bay of Bengal coastal water accent on SE side */}
              <path
                d="M520,840 L1000,840 L1000,320 Q880,450 760,570 T520,840 Z"
                fill="#dcecf5"
              />
              <text
                x="760"
                y="700"
                fontSize="20"
                fontWeight="700"
                letterSpacing="4"
                fill="#0f3d5e"
                opacity="0.35"
              >
                BAY OF BENGAL
              </text>

              {/* All 30 Real District Polygons */}
              {ODISHA_DISTRICTS.map((dist) => {
                const isSelected = dist.id === selectedDistrict.id;
                const isHovered = dist.id === hoveredId;
                const isDimmed =
                  regionFilter !== "all" && dist.region !== regionFilter;
                const regionStyle = REGION_FILLS[dist.region] || REGION_FILLS.central;

                const fill = isSelected
                  ? "#b83b1d"
                  : isHovered
                    ? "#e4a84b"
                    : regionStyle.base;

                return (
                  <path
                    key={dist.id}
                    d={dist.path}
                    fillRule="evenodd"
                    fill={fill}
                    fillOpacity={isDimmed && !isSelected ? 0.42 : 1}
                    stroke={isSelected ? "#ffffff" : "#ffffff"}
                    strokeWidth={isSelected ? 2.6 : 1.3}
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
                    className="cursor-pointer transition-colors duration-150 focus:outline-none"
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
                    fontSize={isSelected ? "12.5" : "10"}
                    fontWeight={isSelected ? "800" : "600"}
                    fill={isSelected ? "#ffffff" : "#1c1917"}
                    opacity={isDimmed && !isSelected ? 0.35 : 0.92}
                    pointerEvents="none"
                  >
                    {shortName}
                  </text>
                );
              })}
            </svg>
          </div>

          {/* Regional Color Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-warm/80 pt-3 text-[11px] text-ink-muted">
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
            <span className="font-semibold text-brand-primary">
              30 Districts • 60+ Attractions
            </span>
          </div>
        </div>

        {/* Right: Selected District & Minimum 2 Tourism Places */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-sm border border-border-warm bg-white shadow-md">
            {/* District Header Banner */}
            <div className="border-b border-border-warm bg-brand-secondary p-5 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-ochre">
                  <MapPin className="h-3.5 w-3.5" />
                  {selectedDistrict.regionLabel} • HQ: {selectedDistrict.headquarters}
                </span>
                <span className="rounded-sm bg-white/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  {selectedDistrict.places.length} Featured Places
                </span>
              </div>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-white sm:text-3xl">
                {selectedDistrict.name} District
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">
                {selectedDistrict.tagline}
              </p>
            </div>

            {/* Places List (2–3 Tourism Places per District) */}
            <div className="divide-y divide-border-warm">
              {selectedDistrict.places.map((place) => (
                <article
                  key={place.name}
                  className="group flex gap-3.5 p-4 transition-colors hover:bg-surface-warm/65 sm:p-5"
                >
                  <Link
                    href={place.href}
                    className="relative h-24 w-24 shrink-0 overflow-hidden rounded-sm border border-border-warm sm:h-26 sm:w-28"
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
                        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-primary">
                          {place.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
                          <Calendar className="h-3 w-3 text-brand-secondary" />
                          {place.bestTime}
                        </span>
                      </div>

                      <Link href={place.href}>
                        <h4 className="mt-0.5 font-serif text-base font-bold leading-snug text-foreground group-hover:text-brand-primary sm:text-lg">
                          {place.name}
                        </h4>
                      </Link>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                        {place.description}
                      </p>
                    </div>

                    <Link
                      href={place.href}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-primary"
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
                className="text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-primary"
              >
                All Tourist Places →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-tourism space-y-10">
        <SectionHeading
          eyebrow="30-District Explorer"
          title="Interactive District Map of Odisha"
          subtitle="Click any district across Odisha to discover its signature heritage, nature, coastal, and cultural attractions."
          actionLabel="Open Full Tourist Map"
          actionHref="/travel-guides/tourist-map"
        />
        {content}
      </div>
    </section>
  );
}
