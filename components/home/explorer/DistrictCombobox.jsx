"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  MapPin,
  Search,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function DistrictCombobox({
  districts,
  value,
  onSelect,
  label = "Jump to a district",
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const inputRef = useRef(null);
  const optionRefs = useRef([]);

  const reduced = useReducedMotion();
  const listboxId = useId();

  const selected = districts.find((district) => district.id === value) || null;

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return districts;

    return districts.filter((district) =>
      `${district.name} ${district.headquarters} ${district.regionLabel}`
        .toLowerCase()
        .includes(needle)
    );
  }, [districts, query]);

  // Move focus into the search field whenever the panel opens.
  useEffect(() => {
    if (!open) return;

    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  // Close when the pointer lands outside the combobox.
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  // Keep the highlighted option inside the scrollable list.
  useEffect(() => {
    if (!open) return;
    optionRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const commit = (district) => {
    if (!district) return;
    onSelect(district.id);
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const openMenu = () => {
    const selectedIndex = districts.findIndex(
      (district) => district.id === value
    );
    setQuery("");
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  };

  const handleTriggerKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openMenu();
    }
  };

  const handleInputKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(results.length - 1);
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      commit(results[activeIndex]);
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className="group flex h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-full border border-white/90 bg-white/85 px-4 text-left shadow-[0_10px_24px_-18px_rgba(21,43,60,0.4)] backdrop-blur-md transition-all hover:border-brand-primary/40 focus-visible:border-brand-primary"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <MapPin className="h-4 w-4 shrink-0 text-brand-primary" />
          <span className="truncate text-sm font-semibold text-foreground">
            {selected ? selected.name : "Choose a district"}
          </span>
          {selected ? (
            <span className="hidden shrink-0 rounded-full border border-brand-teal/20 bg-brand-teal-soft px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-teal-dark sm:inline">
              {selected.regionLabel.replace(" Region", "")}
            </span>
          ) : null}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.995 }}
            transition={{
              duration: reduced ? 0 : 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-white/85 bg-white/92 shadow-[0_28px_60px_-26px_rgba(21,43,60,0.5)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 border-b border-brand-primary/10 bg-brand-teal-soft/35 px-3.5">
              <Search className="h-4 w-4 shrink-0 text-ink-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                role="combobox"
                aria-label="Search districts"
                aria-expanded="true"
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={
                  results[activeIndex]
                    ? `${listboxId}-${results[activeIndex].id}`
                    : undefined
                }
                placeholder="Search district or headquarters…"
                className="h-11 w-full border-0 bg-transparent text-sm text-foreground placeholder:text-ink-subtle focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear district search"
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(0);
                    inputRef.current?.focus();
                  }}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-background hover:text-brand-teal-dark cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>

            <ul
              id={listboxId}
              role="listbox"
              aria-label="Districts"
              className="max-h-72 overflow-y-auto py-1"
            >
              {results.length === 0 ? (
                <li className="px-4 py-7 text-center text-sm text-ink-muted">
                  No districts match “{query}”.
                </li>
              ) : (
                results.map((district, index) => {
                  const isActive = index === activeIndex;
                  const isSelected = district.id === value;

                  return (
                    <li
                      key={district.id}
                      ref={(node) => {
                        optionRefs.current[index] = node;
                      }}
                      id={`${listboxId}-${district.id}`}
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => commit(district)}
                      className={`flex cursor-pointer items-center gap-3 px-3.5 py-2.5 transition-colors ${
                        isActive ? "bg-brand-teal-soft/50" : "bg-transparent"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-transparent bg-gradient-to-br from-brand-teal to-brand-teal-bright text-white shadow-sm"
                            : "border-border-warm bg-background text-transparent"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-foreground">
                          {district.name}
                        </span>
                        <span className="block truncate text-[11px] text-ink-muted">
                          {district.regionLabel} · HQ {district.headquarters}
                        </span>
                      </span>
                      <span className="shrink-0 text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                        {district.places.length} places
                      </span>
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
