"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, Compass } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { REGIONS } from "@/data/categories";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { SlideReveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

export default function RegionalExplorerSection() {
  const [selectedSlug, setSelectedSlug] = useState(REGIONS[0].slug);
  const activeRegion = REGIONS.find((r) => r.slug === selectedSlug) || REGIONS[0];

  return (
    <section className="section-padding border-t border-border-warm bg-surface-warm">
      <div className="container-tourism space-y-9">
        <SectionHeading
          eyebrow="Regional Navigation"
          title="Five Regions, Thirty Districts"
          subtitle="Plan seamlessly across Odisha's coastal East, temple-studded Central, forested North, handloom West, and highland South."
          actionLabel="Explore All Places"
          actionHref="/tourist-places"
        />

        {/* Region Selector Strip */}
        <StaggerGroup className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {REGIONS.map((region, idx) => {
            const active = region.slug === activeRegion.slug;
            return (
              <StaggerItem
                key={region.slug}
                x={idx % 2 === 0 ? -40 : 40}
                className={`h-full ${idx === 4 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedSlug(region.slug)}
                  className={`h-full w-full rounded-sm border p-3.5 text-left transition-all duration-300 cursor-pointer sm:p-4 ${
                    active
                      ? "border-brand-secondary bg-brand-secondary text-background shadow-sm"
                      : "border-border-warm bg-background text-foreground hover:-translate-y-0.5 hover:border-brand-primary/60 hover:shadow-sm"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-widest ${
                      active ? "text-brand-ochre" : "text-ink-subtle"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <p className="mt-0.5 font-serif text-lg font-semibold sm:text-xl">
                    {region.name}
                  </p>
                  <p
                    className={`mt-0.5 text-[11px] ${
                      active ? "text-background/75" : "text-ink-muted"
                    }`}
                  >
                    {region.districts.length} Key Districts
                  </p>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Region Detail Card with Smooth Transition */}
        <SlideReveal from="right" delay={0.1}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion.slug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 overflow-hidden rounded-sm border border-border-warm bg-surface-card shadow-sm lg:grid-cols-12"
          >
            <div className="relative min-h-[290px] overflow-hidden lg:col-span-5 lg:min-h-[400px]">
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.04, clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              >
              <Image
                src={activeRegion.image}
                alt={activeRegion.name}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              </motion.div>
              <div className="overlay-editorial-bottom absolute inset-0" />
              <div className="glass-surface-dark absolute bottom-4 left-5 rounded-sm border border-white/20 px-3 py-1.5 text-background">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                  <Calendar className="h-3.5 w-3.5 text-brand-ochre" />
                  Best Season: {activeRegion.bestSeason}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-6 p-6 sm:p-9 lg:col-span-7">
              <div className="space-y-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
                  {activeRegion.tagline}
                </p>
                <h3 className="font-serif text-3xl font-semibold text-foreground sm:text-[2.2rem]">
                  {activeRegion.name}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {activeRegion.summary}
                </p>

                {/* Districts Strip */}
                <div className="pt-2">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-secondary">
                    Featured Districts
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeRegion.districts.map((dist) => (
                      <span
                        key={dist}
                        className="rounded-sm border border-border-warm bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {dist}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 pt-3">
                  {activeRegion.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-border-warm pt-4">
                <Button href={`/regions/${activeRegion.slug}`} variant="primary">
                  <span>Explore {activeRegion.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Link
                  href="/travel-guides/tourist-map"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-secondary transition-colors hover:text-brand-primary"
                >
                  <Compass className="h-4 w-4" />
                  <span>View Circuit Map</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        </SlideReveal>
      </div>
    </section>
  );
}
