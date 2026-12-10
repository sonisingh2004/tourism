"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { DESTINATIONS } from "@/data/destinations";
import { DESTINATION_CATEGORY_TABS } from "@/data/categories";
import SectionHeading from "@/components/ui/SectionHeading";
import { SlideReveal } from "@/components/ui/MotionPrimitives";

export default function CategoryDiscoverySection() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredDestinations = useMemo(() => {
    if (activeTab === "all") return DESTINATIONS.slice(4, 10);
    return DESTINATIONS.filter((d) => d.categoryKey === activeTab).slice(0, 6);
  }, [activeTab]);

  return (
    <section className="section-padding bg-background">
      <div className="container-tourism space-y-9">
        <SlideReveal from="left">
          <SectionHeading
            eyebrow="Curated Index"
            title="Explore Destinations by Category"
            subtitle="Filter by interest to discover lesser-known spiritual sites, mangrove reserves, and highland valleys."
            actionLabel="View Full Directory"
            actionHref="/destinations"
          />
        </SlideReveal>

        {/* Refined Underline Category Tabs */}
        <div
          role="tablist"
          aria-label="Destination Categories"
          className="no-scrollbar flex gap-2 overflow-x-auto border-b border-border-warm"
        >
          {DESTINATION_CATEGORY_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer sm:text-[13px] ${
                  active
                    ? "text-brand-primary"
                    : "text-ink-muted hover:text-foreground"
                }`}
              >
                <span>{tab.label}</span>
                {active ? (
                  <motion.span
                    layoutId="category-tab-underline"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-brand-primary"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Distinct Compact 2-Column Editorial Index Layout */}
        <SlideReveal from="up" delay={0.12}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -6 }}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.05 } },
            }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {filteredDestinations.map((dest) => (
              <motion.article
                key={dest.slug}
                variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } }}
                className="card-editorial group flex flex-col overflow-hidden rounded-sm border border-border-warm bg-surface-card sm:flex-row"
              >
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-44 md:w-48"
                >
                  <Image
                    src={dest.heroImage}
                    alt={`${dest.name} in ${dest.district}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 200px"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />
                  <div className="overlay-editorial-bottom absolute inset-0 opacity-40" />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em]">
                      <span className="text-brand-primary">{dest.category}</span>
                      <span className="text-ink-muted">{dest.regionLabel}</span>
                    </div>
                    <Link href={`/destinations/${dest.slug}`}>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-primary">
                        {dest.name}
                      </h3>
                    </Link>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {dest.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-border-warm/80 pt-3 text-xs text-ink-muted">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-brand-secondary" />
                        {dest.district}
                      </span>
                      <span className="hidden items-center gap-1 sm:inline-flex">
                        <Calendar className="h-3.5 w-3.5 text-brand-primary" />
                        {dest.bestTime}
                      </span>
                    </div>
                    <Link
                      href={`/destinations/${dest.slug}`}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-secondary transition-colors group-hover:text-brand-primary"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
        </SlideReveal>
      </div>
    </section>
  );
}
