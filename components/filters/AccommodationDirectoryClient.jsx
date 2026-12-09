"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ExternalLink, MapPin, RotateCcw, Search, Star } from "lucide-react";
import { ACCOMMODATION_CATEGORIES } from "@/data/accommodation";
import { REGIONS } from "@/data/categories";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export default function AccommodationDirectoryClient({
  accommodations = [],
  initialCategory = "all",
  hideCategoryPills = false,
}) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedRegion, setSelectedRegion] = useState("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return accommodations.filter((item) => {
      const matchCat =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchReg =
        selectedRegion === "all" || item.region === selectedRegion;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchCat && matchReg && matchQuery;
    });
  }, [accommodations, search, selectedCategory, selectedRegion]);

  const resetFilters = () => {
    setSearch("");
    setSelectedRegion("all");
    if (!hideCategoryPills) setSelectedCategory("all");
  };

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="space-y-4 rounded-sm border border-border-warm bg-surface-warm p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-6">
            <label htmlFor="stay-search" className="sr-only">
              Search accommodations
            </label>
            <div className="relative">
              <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="stay-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by property name, beach, reserve, or city..."
                className="h-11 w-full rounded-sm border border-border-warm bg-background pr-4 pl-10 text-sm text-foreground placeholder:text-ink-muted focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="stay-region" className="sr-only">
              Filter by region
            </label>
            <select
              id="stay-region"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="h-11 w-full rounded-sm border border-border-warm bg-background px-3.5 text-sm font-medium text-foreground focus:border-brand-primary focus:outline-none"
            >
              <option value="all">All Regions</option>
              {REGIONS.map((reg) => (
                <option key={reg.slug} value={reg.slug}>
                  {reg.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={resetFilters}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-border-warm bg-background px-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground hover:border-brand-primary hover:text-brand-primary cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {!hideCategoryPills ? (
          <div className="no-scrollbar flex gap-2 overflow-x-auto pt-1">
            {ACCOMMODATION_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 rounded-sm px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active
                      ? "bg-brand-primary text-white"
                      : "border border-border-warm bg-background text-foreground hover:border-brand-primary"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Results Count */}
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
        Showing {filtered.length} Approved Propert{filtered.length === 1 ? "y" : "ies"}
      </p>

      {/* Property Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-sm border border-border-warm bg-surface-warm px-6 py-14 text-center">
          <p className="font-serif text-2xl font-semibold text-foreground">
            No matching stays found
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Try clearing your search or choosing another region.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((stay) => (
            <article
              key={stay.id}
              className="card-editorial group flex h-full flex-col overflow-hidden rounded-sm border border-border-warm bg-surface-card"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={stay.image}
                  alt={stay.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-600 group-hover:scale-105"
                />
                <div className="overlay-editorial-bottom absolute inset-0 opacity-50" />
                <div className="absolute top-3 left-3">
                  <Badge variant="light">{stay.categoryLabel}</Badge>
                </div>
                <div className="glass-surface-dark absolute top-3 right-3 inline-flex items-center gap-1 rounded-sm border border-white/20 px-2 py-1 text-xs font-semibold text-background">
                  <Star className="h-3.5 w-3.5 fill-brand-ochre text-brand-ochre" />
                  <span>{stay.rating}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="space-y-2.5">
                  <h2 className="font-serif text-[1.45rem] font-semibold leading-snug text-foreground">
                    {stay.name}
                  </h2>
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-secondary">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
                    <span>{stay.location}</span>
                  </p>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {stay.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {stay.amenities.slice(0, 4).map((am) => (
                      <span
                        key={am}
                        className="rounded-sm border border-border-warm bg-surface-warm px-2 py-0.5 text-[11px] font-medium text-foreground"
                      >
                        {am}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-border-warm pt-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Indicative Tariff
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {stay.priceRange}
                    </p>
                  </div>
                  <Button href={stay.bookingUrl} external variant="primary" size="sm">
                    <span>Book Now</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
