"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ODISHA_DISTRICTS } from "@/data/odishaDistricts";

const REGION_OPTIONS = [
  { id: "all", label: "All" },
  { id: "east", label: "East" },
  { id: "central", label: "Central" },
  { id: "north", label: "North" },
  { id: "west", label: "West" },
  { id: "south", label: "South" },
];

const REGION_COUNTS = ODISHA_DISTRICTS.reduce(
  (counts, district) => {
    counts.all += 1;
    counts[district.region] = (counts[district.region] || 0) + 1;
    return counts;
  },
  { all: 0 }
);

export default function RegionTabs({ value, onChange, layoutId = "region-pill" }) {
  const reduced = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="Filter districts by region"
      className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1 py-0.5"
    >
      {REGION_OPTIONS.map((option) => {
        const isActive = value === option.id;

        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
            className={`relative shrink-0 rounded-full px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 cursor-pointer ${
              isActive
                ? "text-background"
                : "text-ink-muted hover:text-brand-secondary"
            }`}
          >
            {isActive ? (
              <motion.span
                layoutId={reduced ? undefined : layoutId}
                className="absolute inset-0 rounded-full bg-brand-secondary shadow-[0_8px_18px_-10px_rgba(15,42,34,0.75)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10">{option.label}</span>
            <span
              className={`relative z-10 ml-1.5 text-[9px] font-bold tracking-normal ${
                isActive ? "text-brand-ochre" : "text-ink-subtle/70"
              }`}
            >
              {REGION_COUNTS[option.id] || 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}
