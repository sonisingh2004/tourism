"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Compass, FileText, MapPin, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import useBodyScrollLock from "@/components/ui/useBodyScrollLock";
import { DESTINATIONS } from "@/data/destinations";
import { EXPERIENCES } from "@/data/experiences";
import { EVENTS } from "@/data/events";
import { TRAVEL_GUIDES } from "@/data/travelGuides";
import { BLOGS } from "@/data/blogs";

const QUICK_SUGGESTIONS = [
  "Konark",
  "Chilika",
  "Similipal",
  "Eco Retreat",
  "Best Time to Visit",
  "Food",
];

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement;
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const destMatches = DESTINATIONS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.district.toLowerCase().includes(q) ||
        d.shortDescription.toLowerCase().includes(q)
    ).map((d) => ({
      type: "Destination",
      title: d.name,
      subtitle: `${d.district} • ${d.category}`,
      href: `/destinations/${d.slug}`,
      icon: MapPin,
    }));

    const expMatches = EXPERIENCES.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.tagline.toLowerCase().includes(q)
    ).map((e) => ({
      type: "Experience",
      title: e.title,
      subtitle: e.tagline,
      href: `/experiences/${e.slug}`,
      icon: Compass,
    }));

    const eventMatches = EVENTS.filter(
      (ev) =>
        ev.title.toLowerCase().includes(q) ||
        ev.location.toLowerCase().includes(q) ||
        ev.categoryLabel.toLowerCase().includes(q)
    ).map((ev) => ({
      type: "Event",
      title: ev.title,
      subtitle: `${ev.dateRange} • ${ev.location}`,
      href: `/events/${ev.slug}`,
      icon: Calendar,
    }));

    const guideMatches = TRAVEL_GUIDES.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q)
    ).map((g) => ({
      type: "Travel Guide",
      title: g.title,
      subtitle: g.eyebrow,
      href: `/travel-guides/${g.slug}`,
      icon: FileText,
    }));

    const blogMatches = BLOGS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
    ).map((b) => ({
      type: "Story / Blog",
      title: b.title,
      subtitle: `${b.category} • ${b.readTime}`,
      href: `/blogs/${b.slug}`,
      icon: FileText,
    }));

    return [
      ...destMatches,
      ...expMatches,
      ...eventMatches,
      ...guideMatches,
      ...blogMatches,
    ].slice(0, 12);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search Odisha Vacations"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-surface-dark/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-sm border border-border-warm bg-background shadow-2xl"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-border-warm px-4 py-3.5 transition-colors focus-within:border-brand-primary sm:px-5">
              <Search className="h-5 w-5 shrink-0 text-brand-primary" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search temples, beaches, wildlife, festivals, or travel guides..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-ink-muted focus:outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-sm p-1.5 text-ink-muted hover:bg-surface-warm hover:text-foreground cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[65vh] overflow-y-auto p-5">
              {!query.trim() ? (
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">
                    Popular Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_SUGGESTIONS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="rounded-sm border border-border-warm bg-surface-warm px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-primary hover:bg-white hover:text-brand-primary cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2">
                    <Link
                      href="/destinations"
                      onClick={onClose}
                      className="flex items-center justify-between rounded-sm border border-border-warm p-3 text-sm font-medium hover:border-brand-primary"
                    >
                      <span>Browse All Destinations</span>
                      <ArrowRight className="h-4 w-4 text-brand-primary" />
                    </Link>
                    <Link
                      href="/accommodation"
                      onClick={onClose}
                      className="flex items-center justify-between rounded-sm border border-border-warm p-3 text-sm font-medium hover:border-brand-primary"
                    >
                      <span>Hotels & Nature Camps</span>
                      <ArrowRight className="h-4 w-4 text-brand-primary" />
                    </Link>
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="font-serif text-lg font-medium text-foreground">
                    No matching results for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">
                    Try searching for Konark, Puri, Chilika, Similipal, Daringbadi, or Festivals.
                  </p>
                </div>
              ) : (
                <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.2}} className="space-y-2">
                  <p className="pb-1 text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">
                    {results.length} Matching Result{results.length === 1 ? "" : "s"}
                  </p>
                  {results.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div key={`${item.href}-${idx}`} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:0.2, delay: Math.min(idx*0.02,0.2)}}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-center justify-between gap-3 rounded-sm border border-transparent p-3 transition-all duration-200 hover:border-border-warm hover:bg-surface-warm"
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-brand-primary/10 text-brand-primary">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-secondary">
                              {item.type}
                            </span>
                            <h4 className="text-sm font-semibold text-foreground group-hover:text-brand-primary">
                              {item.title}
                            </h4>
                            <p className="text-xs text-ink-muted">{item.subtitle}</p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand-primary" />
                      </Link>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
