"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { DESTINATION_CATEGORY_TABS, REGIONS } from "@/data/categories";
import DestinationCard from "@/components/cards/DestinationCard";

export default function DestinationDirectoryClient({
  destinations = [],
  initialRegion = "all",
  initialCategory = "all",
  hideRegionFilter = false,
}) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedRegion, setSelectedRegion] = useState(initialRegion);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return destinations.filter((d) => {
      const matchesCat =
        selectedCategory === "all" || d.categoryKey === selectedCategory;
      const matchesReg =
        selectedRegion === "all" || d.region === selectedRegion;
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.district.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.shortDescription.toLowerCase().includes(q);
      return matchesCat && matchesReg && matchesQuery;
    });
  }, [destinations, search, selectedCategory, selectedRegion]);

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedCategory !== "all" ||
    (!hideRegionFilter && selectedRegion !== "all");

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    if (!hideRegionFilter) setSelectedRegion("all");
  };

  return (
    <div className="space-y-8">
      {/* Filter Toolbar */}
      <div className="space-y-4 rounded-sm border border-border-warm bg-surface-warm p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className={hideRegionFilter ? "md:col-span-9" : "md:col-span-6"}>
            <label htmlFor="dest-search" className="sr-only">
              Search destinations
            </label>
            <div className="relative">
              <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="dest-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by destination, district, or keyword..."
                className="h-11 w-full rounded-sm border border-border-warm bg-background pr-4 pl-10 text-sm text-foreground placeholder:text-ink-muted focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          {!hideRegionFilter ? (
            <div className="md:col-span-4">
              <label htmlFor="dest-region" className="sr-only">
                Filter by region
              </label>
              <select
                id="dest-region"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="h-11 w-full rounded-sm border border-border-warm bg-background px-3.5 text-sm font-medium text-foreground focus:border-brand-primary focus:outline-none"
              >
                <option value="all">All 5 Regions</option>
                {REGIONS.map((reg) => (
                  <option key={reg.slug} value={reg.slug}>
                    {reg.name}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasActiveFilters}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-border-warm bg-background px-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-brand-primary hover:text-brand-primary disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pt-1">
          {DESTINATION_CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`shrink-0 rounded-sm px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  active
                    ? "bg-brand-primary text-white"
                    : "border border-border-warm bg-background text-foreground hover:border-brand-primary"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
        <span>
          Showing {filtered.length} Destination{filtered.length === 1 ? "" : "s"}
        </span>
      </div>

      {/* Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-sm border border-border-warm bg-surface-warm px-6 py-14 text-center">
          <p className="font-serif text-2xl font-semibold text-foreground">
            No matching destinations found
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Adjust your category or region filters to explore other Odisha icons.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-sm bg-brand-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-brand-primary-dark cursor-pointer"
          >
            Show All Destinations
          </button>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${selectedRegion}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
