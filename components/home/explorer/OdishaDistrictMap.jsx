"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Compass } from "lucide-react";
import { ODISHA_DISTRICTS } from "@/data/odishaDistricts";

const REGION_FILLS = {
  east: { base: "#D7E3DE", hover: "#E8CCA2", label: "East" },
  central: { base: "#EDE3D1", hover: "#E8CCA2", label: "Central" },
  north: { base: "#DCE6D6", hover: "#E8CCA2", label: "North" },
  west: { base: "#EEDCD2", hover: "#E8CCA2", label: "West" },
  south: { base: "#E2E0EB", hover: "#E8CCA2", label: "South" },
};

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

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
    ? Math.max(132, shortName(hoveredDistrict.name).length * 9 + 54)
    : 140;
  const hoverPillX = hoveredDistrict
    ? Math.min(
        Math.max(hoveredDistrict.labelX - hoverPillWidth / 2, 18),
        1000 - hoverPillWidth - 18
      )
    : 0;
  const hoverPillY = hoveredDistrict
    ? hoveredDistrict.labelY < 96
      ? hoveredDistrict.labelY + 20
      : hoveredDistrict.labelY - 46
    : 0;

  return (
    <div
      className={
        embeddedInFrame
          ? "bg-surface-warm"
          : "overflow-hidden rounded-sm border border-border-warm bg-surface-warm shadow-[0_20px_50px_-38px_rgba(18,33,28,0.55)]"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-warm bg-background/60 px-4 py-3 sm:px-6">
        <span className="inline-flex items-center gap-2 text-[11px] font-medium text-brand-secondary">
          <Compass className="h-4 w-4 text-brand-primary" />
          <span className="hidden sm:inline">
            Click any of Odisha&apos;s 30 districts to explore live weather &amp; sights
          </span>
          <span className="sm:hidden">Tap any district on the map</span>
        </span>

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
            className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-border-warm bg-surface-card px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.02em] text-brand-secondary"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
            <span className="truncate">{statusLabel}</span>
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="relative px-1.5 pb-1.5 pt-2 sm:px-4 sm:pb-3 sm:pt-3">
        <div className="pointer-events-none absolute right-5 top-5 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-brand-secondary/15 bg-background/70 text-brand-secondary/80 backdrop-blur-sm sm:flex">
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

        <svg
          viewBox="0 0 1000 840"
          preserveAspectRatio="xMidYMid meet"
          className="h-auto w-full select-none"
          role="group"
          aria-label="Interactive district map of Odisha with all 30 districts"
        >
          <defs>
            <linearGradient id="odisha-bay-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E7F0ED" />
              <stop offset="100%" stopColor="#D5E5E0" />
            </linearGradient>
            <pattern
              id="odisha-map-dots"
              width="22"
              height="22"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="1" fill="#173D32" opacity="0.055" />
            </pattern>
          </defs>

          {/* Warm atlas paper */}
          <rect x="0" y="0" width="1000" height="840" fill="#F3F0E7" rx="6" />
          <rect
            x="0"
            y="0"
            width="1000"
            height="840"
            fill="url(#odisha-map-dots)"
            rx="6"
          />

          {/* Bay of Bengal coastal wash */}
          <path
            d="M520,840 L1000,840 L1000,320 Q880,450 760,570 T520,840 Z"
            fill="url(#odisha-bay-gradient)"
          />
          <text
            x="760"
            y="700"
            fontSize="18"
            fontWeight="600"
            letterSpacing="5"
            fill="#173D32"
            opacity="0.3"
            style={{ pointerEvents: "none" }}
          >
            BAY OF BENGAL
          </text>

          {/* District polygons */}
          {ODISHA_DISTRICTS.map((district) => {
            const isSelected = district.id === selectedId;
            const isHovered = district.id === hoveredId;
            const isDimmed =
              regionFilter !== "all" && district.region !== regionFilter;
            const regionStyle = REGION_FILLS[district.region] || REGION_FILLS.central;

            const fill = isSelected
              ? "#B66F4B"
              : isHovered
                ? regionStyle.hover
                : regionStyle.base;

            return (
              <motion.path
                key={district.id}
                d={district.path}
                fillRule="evenodd"
                initial={false}
                animate={{
                  fill,
                  fillOpacity: isDimmed && !isSelected ? 0.38 : 1,
                }}
                transition={{
                  duration: reduced ? 0 : 0.3,
                  ease: EASE_EDITORIAL,
                }}
                stroke="#F7F5EF"
                strokeWidth={isSelected ? 1.8 : 1.2}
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
                className="cursor-pointer outline-none transition-[stroke-width] duration-300"
              />
            );
          })}

          {/* Crisp outline on top of neighbouring polygons */}
          {hoveredDistrict && hoveredDistrict.id !== selectedDistrict.id ? (
            <path
              d={hoveredDistrict.path}
              fill="none"
              stroke="#965536"
              strokeWidth="2.1"
              strokeLinejoin="round"
              opacity="0.9"
              pointerEvents="none"
            />
          ) : null}

          <path
            d={selectedDistrict.path}
            fill="none"
            stroke="#0F2A22"
            strokeWidth="2.6"
            strokeLinejoin="round"
            opacity="0.92"
            pointerEvents="none"
          />

          {/* Keyboard focus ring */}
          {focusedDistrict ? (
            <path
              d={focusedDistrict.path}
              fill="none"
              stroke="#0F2A22"
              strokeWidth="3.4"
              strokeLinejoin="round"
              pointerEvents="none"
            />
          ) : null}

          {/* Desaturated district labels on tablet and above */}
          <g className="hidden md:block" style={{ pointerEvents: "none" }}>
            {ODISHA_DISTRICTS.map((district) => {
              const isSelected = district.id === selectedId;
              const isDimmed =
                regionFilter !== "all" && district.region !== regionFilter;

              return (
                <text
                  key={`label-${district.id}`}
                  x={district.labelX}
                  y={district.labelY}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={isSelected ? 16 : 13.5}
                  fontWeight={isSelected ? "700" : "600"}
                  letterSpacing="0.2"
                  fill={isSelected ? "#F7F5EF" : "#28342E"}
                  stroke={isSelected ? "#965536" : "#F7F5EF"}
                  strokeWidth={isSelected ? 3 : 2.6}
                  paintOrder="stroke"
                  opacity={isDimmed && !isSelected ? 0.28 : 0.95}
                >
                  {shortName(district.name)}
                </text>
              );
            })}
          </g>

          {/* On phones, only the selected district keeps a large label */}
          <g className="md:hidden" style={{ pointerEvents: "none" }}>
            <text
              x={selectedDistrict.labelX}
              y={selectedDistrict.labelY}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="28"
              fontWeight="700"
              fill="#F7F5EF"
              stroke="#965536"
              strokeWidth="4"
              paintOrder="stroke"
            >
              {shortName(selectedDistrict.name)}
            </text>
          </g>

          {/* Clear hover callout badge on tablet/desktop */}
          {hoveredDistrict && hoveredDistrict.id !== selectedDistrict.id ? (
            <g className="hidden md:block" style={{ pointerEvents: "none" }}>
              <rect
                x={hoverPillX}
                y={hoverPillY}
                width={hoverPillWidth}
                height="28"
                rx="14"
                fill="#173D32"
                stroke="#F7F5EF"
                strokeWidth="1.5"
              />
              <text
                x={hoverPillX + hoverPillWidth / 2}
                y={hoverPillY + 14.5}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="12.5"
                fontWeight="600"
                fill="#F7F5EF"
                letterSpacing="0.2"
              >
                {shortName(hoveredDistrict.name)} · {hoveredDistrict.places.length} sites
              </text>
            </g>
          ) : null}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-warm bg-background/50 px-4 py-3 text-[11px] text-ink-muted sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
          {Object.entries(REGION_FILLS).map(([key, config]) => (
            <span key={key} className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-xs border border-black/10"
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
                className="flex h-7 w-7 items-center justify-center rounded-full border border-border-warm bg-background text-brand-secondary transition-colors hover:border-brand-primary hover:text-brand-primary cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onStepDistrict(1)}
                aria-label="Next district"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-border-warm bg-background text-brand-secondary transition-colors hover:border-brand-primary hover:text-brand-primary cursor-pointer"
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
