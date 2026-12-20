"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Compass, MapPin } from "lucide-react";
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

const PREVIEW_WIDTH = 248;
const PREVIEW_HEIGHT = 228;

function positionPreview(previewEl, stageEl, x, y) {
  if (!previewEl || !stageEl) return;
  const rect = stageEl.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const maxX = Math.max(10, rect.width - PREVIEW_WIDTH - 10);
  const maxY = Math.max(10, rect.height - PREVIEW_HEIGHT - 10);
  let left = x + 18;
  if (left > maxX) left = x - PREVIEW_WIDTH - 18;
  left = Math.min(Math.max(10, left), maxX);
  let top = y + 14;
  if (top > maxY) top = y - PREVIEW_HEIGHT - 14;
  top = Math.min(Math.max(10, top), maxY);
  previewEl.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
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
  const stageRef = useRef(null);
  const svgRef = useRef(null);
  const previewRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const setPreviewNode = useCallback((node) => {
    previewRef.current = node;
    if (node) {
      positionPreview(node, stageRef.current, pointerRef.current.x, pointerRef.current.y);
    }
  }, []);

  const handleStagePointerMove = (event) => {
    if (event.pointerType === "touch") return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    pointerRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
    if (previewRef.current) {
      positionPreview(
        previewRef.current,
        stage,
        pointerRef.current.x,
        pointerRef.current.y
      );
    }
  };

  const handleDistrictEnter = (district, event) => {
    const stage = stageRef.current;
    if (stage && event?.clientX != null) {
      const rect = stage.getBoundingClientRect();
      pointerRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
      if (previewRef.current) {
        positionPreview(
          previewRef.current,
          stage,
          pointerRef.current.x,
          pointerRef.current.y
        );
      }
    }
    onHover(district.id);
  };

  const positionPreviewAtLabel = (district) => {
    const stage = stageRef.current;
    const svg = svgRef.current;
    if (!stage || !svg) return;
    const stageRect = stage.getBoundingClientRect();
    const svgRect = svg.getBoundingClientRect();
    if (!svgRect.width || !svgRect.height) return;
    const x = svgRect.left - stageRect.left + (district.labelX / 1000) * svgRect.width;
    const y =
      svgRect.top - stageRect.top + ((district.labelY + 22) / 872) * svgRect.height;
    pointerRef.current = { x, y };
    if (previewRef.current) {
      positionPreview(previewRef.current, stage, x, y);
    }
  };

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

  return (
    <div
      className={
        embeddedInFrame
          ? "flex h-full flex-col bg-surface-warm"
          : "overflow-hidden rounded-sm border border-border-warm bg-surface-warm shadow-[0_20px_50px_-38px_rgba(21,43,60,0.55)]"
      }
    >
      {/* Cartographic Relief Stage */}
      <div
        ref={stageRef}
        onPointerMove={handleStagePointerMove}
        className="relative flex flex-1 flex-col justify-center overflow-hidden bg-[radial-gradient(ellipse_at_42%_40%,#FFFFFF_0%,#FFF6E9_46%,#E6F3EF_100%)] px-1.5 pb-2 pt-3 sm:px-4 sm:pb-4 sm:pt-4"
      >
        {/* Selection bloom */}
        <motion.div
          key={`district-bloom-${selectedDistrict.id}`}
          aria-hidden="true"
          initial={reduced ? { opacity: 0 } : { opacity: 0.55 }}
          animate={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.85, ease: EASE_EDITORIAL }}
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background: `radial-gradient(38% 38% at ${(selectedDistrict.labelX / 1000) * 100}% ${((selectedDistrict.labelY + 22) / 872) * 100}%, rgba(240,154,86,0.65), transparent 72%)`,
          }}
        />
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
            ref={svgRef}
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
                  onMouseEnter={(event) => handleDistrictEnter(district, event)}
                  onMouseLeave={() => onHover(null)}
                  onFocus={() => {
                    setFocusedId(district.id);
                    positionPreviewAtLabel(district);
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
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 24, mass: 0.8 }}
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

          </svg>
        </div>

        {/* Cursor-following district preview card */}
        {hoveredDistrict && hoveredDistrict.id !== selectedDistrict.id ? (
          <div
            ref={setPreviewNode}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-30 hidden w-[15.5rem] will-change-transform md:block"
          >
            <motion.div
              key={hoveredDistrict.id}
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.22, ease: EASE_EDITORIAL }}
              className="glass-dark-strong overflow-hidden rounded-2xl border border-brand-gold-bright/35 p-2.5 shadow-[0_24px_50px_-22px_rgba(4,16,26,0.85)]"
            >
              <div className="relative h-[5.5rem] w-full overflow-hidden rounded-xl bg-surface-dark">
                <Image
                  src={hoveredDistrict.places?.[0]?.image || "/images/temple-city-heritage.jpg"}
                  alt=""
                  fill
                  sizes="240px"
                  className="img-vivid object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#04101A]/78 via-transparent to-transparent"
                />
                <span className="absolute top-2 left-2 rounded-full border border-white/25 bg-[#04101A]/55 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-brand-gold-bright backdrop-blur-md">
                  {hoveredDistrict.regionLabel}
                </span>
                <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#04101A]/55 px-2 py-0.5 text-[8.5px] font-semibold text-white/85 backdrop-blur-md">
                  <MapPin className="h-2.5 w-2.5 text-brand-gold-bright" />
                  {hoveredDistrict.headquarters}
                </span>
              </div>
              <div className="px-1 pt-2.5 pb-1 text-white">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-serif text-[1.25rem] font-medium leading-tight">
                    {shortName(hoveredDistrict.name)}
                  </h4>
                  <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border border-brand-gold-bright/35 bg-brand-gold-bright/15 px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.1em] text-brand-gold-bright">
                    {hoveredDistrict.places.length} sites
                    <ArrowUpRight className="h-2.5 w-2.5" />
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[10.5px] leading-relaxed text-white/70">
                  {hoveredDistrict.tagline}
                </p>
                <p className="mt-2 border-t border-white/12 pt-1.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Click to explore weather &amp; attractions
                </p>
              </div>
            </motion.div>
          </div>
        ) : null}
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
