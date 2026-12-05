"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, Compass } from "lucide-react";
import { REGIONS } from "@/data/categories";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function RegionalExplorerSection() {
  const [selectedSlug, setSelectedSlug] = useState(REGIONS[0].slug);
  const activeRegion = REGIONS.find((r) => r.slug === selectedSlug) || REGIONS[0];

  return (
    <section className="section-padding bg-surface-warm">
      <div className="container-tourism space-y-8">
        <SectionHeading
          eyebrow="Regional Navigation"
          title="Five Regions, Thirty Districts"
          subtitle="Plan seamlessly across Odisha's coastal East, temple-studded Central, forested North, handloom West, and highland South."
          actionLabel="Explore All Places"
          actionHref="/tourist-places"
        />

        {/* Region Tabs */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {REGIONS.map((region) => {
            const active = region.slug === activeRegion.slug;
            return (
              <button
                key={region.slug}
                type="button"
                onClick={() => setSelectedSlug(region.slug)}
                className={`rounded-sm border p-3.5 text-left transition-all cursor-pointer ${
                  active
                    ? "border-brand-secondary bg-brand-secondary text-white shadow-sm"
                    : "border-border-warm bg-white text-foreground hover:border-brand-primary"
                }`}
              >
                <p className="font-serif text-base font-bold sm:text-lg">
                  {region.name}
                </p>
                <p
                  className={`mt-0.5 text-[11px] ${
                    active ? "text-brand-ochre" : "text-ink-muted"
                  }`}
                >
                  {region.districts.length} Key Districts
                </p>
              </button>
            );
          })}
        </div>

        {/* Region Detail Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-sm border border-border-warm bg-white lg:grid-cols-12">
          <div className="relative min-h-[280px] lg:col-span-5 lg:min-h-[380px]">
            <Image
              src={activeRegion.image}
              alt={activeRegion.name}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 text-white">
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-black/55 px-2.5 py-1 text-xs font-semibold backdrop-blur-xs">
                <Calendar className="h-3.5 w-3.5 text-brand-ochre" />
                Best Season: {activeRegion.bestSeason}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-6 p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
                {activeRegion.tagline}
              </p>
              <h3 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                {activeRegion.name}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {activeRegion.summary}
              </p>

              {/* Districts Strip */}
              <div className="pt-2">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-brand-secondary">
                  Featured Districts
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeRegion.districts.map((dist) => (
                    <span
                      key={dist}
                      className="rounded-sm border border-border-warm bg-surface-warm px-2.5 py-1 text-xs font-semibold text-foreground"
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

            <div className="flex flex-wrap items-center gap-4 border-t border-border-warm pt-4">
              <Button href={`/regions/${activeRegion.slug}`} variant="primary">
                <span>Explore {activeRegion.name}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Link
                href="/travel-guides/tourist-map"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-primary"
              >
                <Compass className="h-4 w-4" />
                <span>View Circuit Map</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
