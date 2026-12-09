"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search } from "lucide-react";
import { EVENT_CATEGORIES } from "@/data/events";
import EventCard from "@/components/cards/EventCard";

export default function EventsDirectoryClient({ events = [] }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((ev) => {
      const matchCat =
        selectedCategory === "all" || ev.category === selectedCategory;
      const matchQuery =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.location.toLowerCase().includes(q) ||
        ev.month.toLowerCase().includes(q) ||
        ev.shortDescription.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [events, search, selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="space-y-4 rounded-sm border border-border-warm bg-surface-warm p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search festivals, months, or venues (e.g., December, Konark, Puri)..."
              className="h-11 w-full rounded-sm border border-border-warm bg-background pr-4 pl-10 text-sm text-foreground placeholder:text-ink-muted focus:border-brand-primary focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("all");
            }}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-border-warm bg-background px-4 text-xs font-semibold uppercase tracking-[0.12em] text-foreground hover:border-brand-primary hover:text-brand-primary cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {EVENT_CATEGORIES.map((cat) => {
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
      </div>

      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
        {filtered.length} Festival{filtered.length === 1 ? "" : "s"} &amp; Cultural Event
        {filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-sm border border-border-warm bg-surface-warm px-6 py-14 text-center">
          <p className="font-serif text-2xl font-semibold text-foreground">
            No matching events found
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Try clearing your filter to explore the year-round cultural calendar.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ev) => (
            <EventCard key={ev.slug} event={ev} />
          ))}
        </div>
      )}
    </div>
  );
}
