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
      className="no-scrollbar flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/85 bg-white/75 p-1 shadow-[0_10px_24px_-18px_rgba(21,43,60,0.4)] backdrop-blur-md"
    >
      {REGION_OPTIONS.map((option) => {
        const isActive = value === option.id;

        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
            className={`relative shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.11em] transition-colors duration-200 sm:px-3 sm:py-1.5 ${
              isActive
                ? "text-background"
                : "text-ink-muted hover:bg-brand-teal-soft/60 hover:text-brand-teal-dark"
            }`}
          >
            {isActive ? (
              <motion.span
                layoutId={reduced ? undefined : layoutId}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-secondary to-[#245367] shadow-[0_8px_18px_-10px_rgba(21,43,60,0.65)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10">{option.label}</span>
            <span
              className={`relative z-10 ml-1 text-[9px] font-bold tracking-normal ${
                isActive ? "text-brand-gold-bright" : "text-ink-subtle/75"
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
