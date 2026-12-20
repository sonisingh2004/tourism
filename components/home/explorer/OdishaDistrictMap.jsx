"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Compass } from "lucide-react";
import { ODISHA_DISTRICTS } from "@/data/odishaDistricts";

const REGION_STYLES = {
  east: {
    gradId: "odisha-grad-east",
    stopTop: "#D8F1EC",
    stopBottom: "#9CD8D1",
    base: "#BCE4DF",
    label: "East",
  },
  central: {
    gradId: "odisha-grad-central",
    stopTop: "#FFF1D6",
    stopBottom: "#EBCF9C",
    base: "#F4E1B9",
    label: "Central",
  },
  north: {
    gradId: "odisha-grad-north",
    stopTop: "#E0F2E5",
    stopBottom: "#B3D9C0",
    base: "#CBE6D4",
    label: "North",
  },
  west: {
    gradId: "odisha-grad-west",
    stopTop: "#FFE5D5",
    stopBottom: "#ECB894",
    base: "#F6D0B9",
    label: "West",
  },
  south: {
    gradId: "odisha-grad-south",
    stopTop: "#E5F0FA",
    stopBottom: "#B4D4EA",
    base: "#CFE3F2",
    label: "South",
  },
};

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const SELECTED_LIFT_Y = -12;
const HOVER_LIFT_Y = -5;

function shortName(name) {
  return name.split(" (")[0];
}

export default function OdishaDistrictMap({
  selectedId,
  hoveredId,
  regionFilter,
  onSelect,
  onHover,
  onStepDistrict,
  embeddedInFrame = false,
}) {
  const [focusedId, setFocusedId] = useState(null);
  const reduced = useReducedMotion();

  const selectedDistrict = useMemo(
    () => ODISHA_DISTRICTS.find((district) => district.id === selectedId),
    [selectedId]
  );
  const hoveredDistrict = hoveredId
    ? ODISHA_DISTRICTS.find((district) => district.id === hoveredId)
    : null;
  const focusedDistrict = focusedId
    ? ODISHA_DISTRICTS.find((district) => district.id === focusedId)
    : null;

  const attractionCount = useMemo(
    () =>
      ODISHA_DISTRICTS.reduce(
        (total, district) => total + district.places.length,
        0
      ),
    []
  );

  if (!selectedDistrict) return null;

  const statusLabel = hoveredDistrict
    ? `${hoveredDistrict.name} · ${hoveredDistrict.regionLabel}`
    : `Selected · ${selectedDistrict.name}`;

  const hoverPillWidth = hoveredDistrict
    ? Math.max(138, shortName(hoveredDistrict.name).length * 9 + 58)
    : 140;
  const hoverPillX = hoveredDistrict
    ? Math.min(
        Math.max(hoveredDistrict.labelX - hoverPillWidth / 2, 18),
        1000 - hoverPillWidth - 18
      )
    : 0;
  const hoverPillY = hoveredDistrict
    ? hoveredDistrict.labelY < 105
      ? hoveredDistrict.labelY + 18
      : hoveredDistrict.labelY - 52
    : 0;

  return (
    <div
      className={
        embeddedInFrame
          ? "flex h-full flex-col bg-surface-warm"
          : "overflow-hidden rounded-sm border border-border-warm bg-surface-warm shadow-[0_20px_50px_-38px_rgba(21,43,60,0.55)]"
      }
    >
      {/* Cartographic Relief Stage */}
      <div className="relative flex flex-1 flex-col justify-center overflow-hidden bg-[radial-gradient(ellipse_at_42%_40%,#FFFFFF_0%,#FFF6E9_46%,#E6F3EF_100%)] px-1.5 pb-2 pt-3 sm:px-4 sm:pb-4 sm:pt-4">
        <div className="pointer-events-none absolute left-3 top-3 z-10 max-w-[70%] sm:left-5 sm:top-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={hoveredDistrict?.id || selectedDistrict.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{
                duration: reduced ? 0 : 0.18,
                ease: EASE_EDITORIAL,
              }}
              className="glass-pill-light inline-flex max-w-full items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-semibold text-brand-secondary"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#F5B45F] to-[#D9784F] shadow-[0_0_8px_rgba(240,154,86,0.8)]" />
              <span className="truncate">{statusLabel}</span>
            </motion.span>
          </AnimatePresence>
          <p className="mt-2 hidden items-center gap-1.5 text-[11px] text-ink-muted sm:inline-flex">
            <Compass className="h-3.5 w-3.5 text-brand-primary" />
            Click any district to explore its weather and sights
          </p>
        </div>
        {/* Soft horizon studio glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-6 h-40 rounded-full bg-white/45 blur-3xl"
        />

        {/* Compass rose */}
        <div className="glass-pill-light pointer-events-none absolute right-5 top-5 z-10 hidden h-12 w-12 items-center justify-center text-brand-secondary/85 sm:flex">
          <span className="absolute top-0.5 text-[8px] font-bold tracking-[0.18em]">
            N
          </span>
          <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
            <path d="M24 8 L28.4 23.6 L24 21.6 L19.6 23.6 Z" fill="currentColor" />
            <path
              d="M24 40 L19.6 24.4 L24 26.4 L28.4 24.4 Z"
              fill="currentColor"
              opacity="0.22"
            />
            <circle cx="24" cy="24" r="1.8" fill="currentColor" />
          </svg>
        </div>

        <div className="relative">
          <svg
            viewBox="0 -22 1000 872"
            preserveAspectRatio="xMidYMid meet"
            className="mx-auto h-auto w-full max-w-[640px] select-none overflow-visible"
            role="group"
            aria-label="Interactive 3D raised-relief district map of Odisha with all 30 districts"
          >
            <defs>
              {/* Soft tabletop ambient cast shadow beneath the Odisha plinth */}
              <filter
                id="odisha-state-drop-shadow"
                x="-12%"
                y="-12%"
                width="128%"
                height="132%"
              >
                <feGaussianBlur in="SourceAlpha" stdDeviation="9" />
                <feOffset dx="6" dy="18" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.28" />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode />
                </feMerge>
              </filter>

              {/* Soft cast shadow underneath the popped-up selected district */}
              <filter
                id="odisha-selected-cast"
                x="-25%"
                y="-25%"
                width="150%"
                height="160%"
              >
                <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
                <feOffset dx="4" dy="10" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.38" />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode />
                </feMerge>
              </filter>

              {/* Sunlit NW -> shaded SE gradients for each region */}
              {Object.values(REGION_STYLES).map((cfg) => (
                <linearGradient
                  key={cfg.gradId}
                  id={cfg.gradId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor={cfg.stopTop} />
                  <stop offset="100%" stopColor={cfg.stopBottom} />
                </linearGradient>
              ))}

              <linearGradient
                id="odisha-grad-hover"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FFE5AE" />
                <stop offset="100%" stopColor="#F3B363" />
              </linearGradient>

              <linearGradient
                id="odisha-grad-selected"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FFB877" />
                <stop offset="55%" stopColor="#E07B4F" />
                <stop offset="100%" stopColor="#B95234" />
              </linearGradient>

              <linearGradient
                id="odisha-bay-deep"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#DDF2EF" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#B7E1DC" stopOpacity="0.95" />
              </linearGradient>

              <pattern
                id="odisha-carto-grid"
                width="64"
                height="64"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 64 0 L 0 0 0 64"
                  fill="none"
                  stroke="#152B3C"
                  strokeWidth="0.6"
                  strokeOpacity="0.065"
                />
                <circle cx="0" cy="0" r="1.1" fill="#152B3C" opacity="0.11" />
              </pattern>
            </defs>

            {/* Archival table plate & cartographic graticule */}
            <rect
              x="4"
              y="-14"
              width="992"
              height="856"
              rx="10"
              fill="#FFFDF8"
              stroke="#F0DFC4"
              strokeWidth="1.2"
            />
            <rect
              x="4"
              y="-14"
              width="992"
              height="856"
              rx="10"
              fill="url(#odisha-carto-grid)"
            />

            {/* Layered Bay of Bengal coastal shelf contours */}
            <g pointerEvents="none">
              <path
                d="M445,842 C535,765 620,660 715,575 C815,485 900,385 996,265 L996,832 C996,838 992,842 986,842 Z"
                fill="#E9F7F4"
              />
              <path
                d="M500,842 C585,770 675,675 765,595 C855,515 925,425 996,330 L996,832 C996,838 992,842 986,842 Z"
                fill="#D3EDE8"
              />
              <path
                d="M575,842 C660,775 745,690 830,615 C900,555 950,485 996,415 L996,832 C996,838 992,842 986,842 Z"
                fill="url(#odisha-bay-deep)"
              />
              <text
                x="765"
                y="705"
                fontSize="17"
                fontWeight="600"
                letterSpacing="5.5"
                fill="#152B3C"
                opacity="0.34"
              >
                BAY OF BENGAL
              </text>
            </g>

            {/* LAYER 1: Ambient blurred 3D state shadow cast onto the map table */}
            <g
              filter="url(#odisha-state-drop-shadow)"
              pointerEvents="none"
              aria-hidden="true"
            >
              {ODISHA_DISTRICTS.map((district) => (
                <path
                  key={`ambient-shadow-${district.id}`}
                  d={district.path}
                  fill="#0A1824"
                />
              ))}
            </g>

            {/* LAYER 2: Extruded 3D dark-forest architectural slab underneath Odisha */}
            <g transform="translate(0, 12)" pointerEvents="none" aria-hidden="true">
              {ODISHA_DISTRICTS.map((district) => (
                <path
                  key={`slab-deep-${district.id}`}
                  d={district.path}
                  fill="#17384D"
                  stroke="#17384D"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              ))}
            </g>

            {/* LAYER 3: Middle geological stone lip */}
            <g transform="translate(0, 6)" pointerEvents="none" aria-hidden="true">
              {ODISHA_DISTRICTS.map((district) => (
                <path
                  key={`slab-mid-${district.id}`}
                  d={district.path}
                  fill="#24526A"
                  stroke="#24526A"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              ))}
            </g>

            {/* LAYER 4: Warm travertine top-edge bevel */}
            <g transform="translate(0, 2.5)" pointerEvents="none" aria-hidden="true">
              {ODISHA_DISTRICTS.map((district) => (
                <path
                  key={`slab-lip-${district.id}`}
                  d={district.path}
                  fill="#C0B39E"
                  stroke="#C0B39E"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              ))}
            </g>

            {/* LAYER 5: Interactive Top Surface District Polygons (anchored hit targets) */}
            {ODISHA_DISTRICTS.map((district) => {
              const isSelected = district.id === selectedId;
              const isDimmed =
                regionFilter !== "all" && district.region !== regionFilter;
              const styleCfg =
                REGION_STYLES[district.region] || REGION_STYLES.central;

              return (
                <path
                  key={district.id}
                  d={district.path}
                  fillRule="evenodd"
                  fill={
                    isSelected
                      ? "rgba(21, 43, 60, 0.28)"
                      : `url(#${styleCfg.gradId})`
                  }
                  fillOpacity={isDimmed && !isSelected ? 0.34 : 1}
                  stroke="#F5F0E7"
                  strokeOpacity={isDimmed && !isSelected ? 0.45 : 0.92}
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                  tabIndex={0}
                  role="button"
                  aria-label={`${district.name} District, ${district.regionLabel}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(district.id)}
                  onMouseEnter={() => onHover(district.id)}
                  onMouseLeave={() => onHover(null)}
                  onFocus={() => {
                    setFocusedId(district.id);
                    onHover(district.id);
                  }}
                  onBlur={() => {
                    setFocusedId(null);
                    onHover(null);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelect(district.id);
                    }
                  }}
                  className="cursor-pointer outline-none transition-opacity duration-300"
                />
              );
            })}

            {/* Region labels show only while a region is filtered; hovered and selected districts render lifted below */}
            <g className="hidden md:block" style={{ pointerEvents: "none" }}>
              {ODISHA_DISTRICTS.map((district) => {
                if (
                  regionFilter === "all" ||
                  district.region !== regionFilter ||
                  district.id === selectedDistrict.id ||
                  district.id === hoveredDistrict?.id
                ) {
                  return null;
                }

                return (
                  <text
                    key={`label-${district.id}`}
                    x={district.labelX}
                    y={district.labelY}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="13.5"
                    fontWeight="600"
                    letterSpacing="0.2"
                    fill="#152B3C"
                    stroke="#F5F0E7"
                    strokeWidth="2.8"
                    paintOrder="stroke"
                    opacity={0.92}
                  >
                    {shortName(district.name)}
                  </text>
                );
              })}
            </g>

            {/* LAYER 6: Slightly Lifted 3D Hovered District (non-interactive visual pop-up) */}
            {hoveredDistrict && hoveredDistrict.id !== selectedDistrict.id ? (
              <g pointerEvents="none">
                <path
                  d={hoveredDistrict.path}
                  transform="translate(2, 2)"
                  fill="rgba(13, 30, 43, 0.22)"
                />
                <path
                  d={hoveredDistrict.path}
                  transform={`translate(0, ${HOVER_LIFT_Y + 3})`}
                  fill="#B88A4F"
                  stroke="#B88A4F"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d={hoveredDistrict.path}
                  transform={`translate(0, ${HOVER_LIFT_Y})`}
                  fill="url(#odisha-grad-hover)"
                  stroke="#152B3C"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <text
                  x={hoveredDistrict.labelX}
                  y={hoveredDistrict.labelY + HOVER_LIFT_Y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="14.5"
                  fontWeight="700"
                  fill="#152B3C"
                  stroke="#FFF7EA"
                  strokeWidth="3"
                  paintOrder="stroke"
                  className="hidden md:block"
                >
                  {shortName(hoveredDistrict.name)}
                </text>
              </g>
            ) : null}

            {/* LAYER 7: Physically Extruded 3D Selected District Block + Cast Shadow + Pin Beacon */}
            <motion.g
              key={`selected-3d-${selectedDistrict.id}`}
              initial={reduced ? { y: 0, opacity: 1 } : { y: 9, opacity: 0.7 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: reduced ? 0 : 0.34, ease: EASE_EDITORIAL }}
              pointerEvents="none"
            >
              {/* Soft shadow projected onto neighboring districts */}
              <path
                d={selectedDistrict.path}
                filter="url(#odisha-selected-cast)"
                fill="#08131C"
              />

              {/* Stacked 3D terracotta extrusion walls from surface to lifted peak */}
              <path
                d={selectedDistrict.path}
                transform={`translate(0, ${SELECTED_LIFT_Y + 9})`}
                fill="#7A3A20"
                stroke="#7A3A20"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d={selectedDistrict.path}
                transform={`translate(0, ${SELECTED_LIFT_Y + 5})`}
                fill="#A84E2E"
                stroke="#A84E2E"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path
                d={selectedDistrict.path}
                transform={`translate(0, ${SELECTED_LIFT_Y + 2})`}
                fill="#C96540"
                stroke="#C96540"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />

              {/* Elevated sunlit Terracotta face */}
              <path
                d={selectedDistrict.path}
                transform={`translate(0, ${SELECTED_LIFT_Y})`}
                fill="url(#odisha-grad-selected)"
                stroke="#F5F0E7"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />

              {/* Subtle crisp dark rim around lifted top */}
              <path
                d={selectedDistrict.path}
                transform={`translate(0, ${SELECTED_LIFT_Y})`}
                fill="none"
                stroke="#152B3C"
                strokeWidth="1.15"
                strokeLinejoin="round"
                opacity="0.7"
              />

              {/* Selected District Label + 3D Marker Dot on Desktop/Tablet */}
              <g className="hidden md:block">
                <circle
                  cx={selectedDistrict.labelX}
                  cy={selectedDistrict.labelY + SELECTED_LIFT_Y - 17}
                  r="7"
                  fill="#E07B4F"
                  className="map-marker-ping"
                />
                <circle
                  cx={selectedDistrict.labelX}
                  cy={selectedDistrict.labelY + SELECTED_LIFT_Y - 17}
                  r="4.5"
                  fill="#F5F0E7"
                  stroke="#152B3C"
                  strokeWidth="2"
                />
                <circle
                  cx={selectedDistrict.labelX}
                  cy={selectedDistrict.labelY + SELECTED_LIFT_Y - 17}
                  r="9"
                  fill="none"
                  stroke="#F5F0E7"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
                <text
                  x={selectedDistrict.labelX}
                  y={selectedDistrict.labelY + SELECTED_LIFT_Y + 3}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="16"
                  fontWeight="700"
                  letterSpacing="0.25"
                  fill="#FAF6ED"
                  stroke="#6C371E"
                  strokeWidth="3.4"
                  paintOrder="stroke"
                >
                  {shortName(selectedDistrict.name)}
                </text>
              </g>

              {/* Mobile large selected label */}
              <g className="md:hidden">
                <text
                  x={selectedDistrict.labelX}
                  y={selectedDistrict.labelY + SELECTED_LIFT_Y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="28"
                  fontWeight="700"
                  fill="#F5F0E7"
                  stroke="#6C371E"
                  strokeWidth="4.5"
                  paintOrder="stroke"
                >
                  {shortName(selectedDistrict.name)}
                </text>
              </g>
            </motion.g>

            {/* Keyboard Focus Ring */}
            {focusedDistrict ? (
              <path
                d={focusedDistrict.path}
                transform={
                  focusedDistrict.id === selectedDistrict.id
                    ? `translate(0, ${SELECTED_LIFT_Y})`
                    : undefined
                }
                fill="none"
                stroke="#152B3C"
                strokeWidth="3.2"
                strokeLinejoin="round"
                pointerEvents="none"
              />
            ) : null}

            {/* Floating Hover Callout Badge */}
            {hoveredDistrict && hoveredDistrict.id !== selectedDistrict.id ? (
              <g className="hidden md:block" style={{ pointerEvents: "none" }}>
                <rect
                  x={hoverPillX + 2}
                  y={hoverPillY + 3}
                  width={hoverPillWidth}
                  height="28"
                  rx="14"
                  fill="rgba(8, 19, 28, 0.24)"
                />
                <rect
                  x={hoverPillX}
                  y={hoverPillY}
                  width={hoverPillWidth}
                  height="28"
                  rx="14"
                  fill="#152B3C"
                  stroke="#F5F0E7"
                  strokeWidth="1.5"
                />
                <text
                  x={hoverPillX + hoverPillWidth / 2}
                  y={hoverPillY + 14.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="12.5"
                  fontWeight="600"
                  fill="#F5F0E7"
                  letterSpacing="0.2"
                >
                  {shortName(hoveredDistrict.name)} · {hoveredDistrict.places.length}{" "}
                  sites
                </text>
              </g>
            ) : null}
          </svg>
        </div>
      </div>

      {/* Bottom Legend + Step Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-b-3xl border-t border-white/70 bg-white/60 px-4 py-3 text-[11px] text-ink-muted backdrop-blur-xl sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
          {Object.entries(REGION_STYLES).map(([key, config]) => (
            <span key={key} className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full border border-white shadow-sm"
                style={{ backgroundColor: config.base }}
              />
              <span>{config.label}</span>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-semibold text-brand-secondary">
            30 Districts · {attractionCount} Attractions
          </span>
          {onStepDistrict ? (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onStepDistrict(-1)}
                aria-label="Previous district"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/85 bg-white/85 text-brand-secondary shadow-sm backdrop-blur-md transition-colors hover:border-brand-primary/40 hover:text-brand-primary"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onStepDistrict(1)}
                aria-label="Next district"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/85 bg-white/85 text-brand-secondary shadow-sm backdrop-blur-md transition-colors hover:border-brand-primary/40 hover:text-brand-primary"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
