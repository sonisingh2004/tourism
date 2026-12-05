"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, MapPin } from "lucide-react";
import { MAP_PINS } from "@/data/home";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function InteractiveMapSection({ embedded = false }) {
  const [selectedId, setSelectedId] = useState(MAP_PINS[0].id);
  const selectedPin = MAP_PINS.find((p) => p.id === selectedId) || MAP_PINS[0];

  const content = (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
      {/* Stylized Interactive Odisha Silhouette Map */}
      <div className="relative overflow-hidden rounded-sm border border-border-warm bg-surface-warm p-4 sm:p-6 lg:col-span-7">
        <div className="mb-3 flex items-center justify-between text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5 font-semibold text-brand-secondary">
            <Compass className="h-4 w-4 text-brand-primary" />
            Select a pin to preview destination details
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider">
            Bay of Bengal Coast
          </span>
        </div>

        <div className="relative mx-auto aspect-[4/3] w-full max-w-xl">
          {/* Stylized Odisha Geographic Outline SVG */}
          <svg
            viewBox="0 0 100 95"
            className="h-full w-full drop-shadow-xs"
            aria-label="Interactive map of Odisha tourist destinations"
          >
            {/* Bay of Bengal Sea Backdrop */}
            <rect
              x="0"
              y="0"
              width="100"
              height="95"
              rx="2"
              fill="#e9f2f7"
            />
            {/* Grid Lines */}
            <path
              d="M0 25 H100 M0 50 H100 M0 75 H100 M25 0 V95 M50 0 V95 M75 0 V95"
              stroke="#d3e3ee"
              strokeWidth="0.3"
            />
            {/* Stylized Landmass Outline */}
            <path
              d="M18,28 L34,20 L55,14 L74,17 L82,30 L85,46 L76,58 L66,68 L52,75 L35,84 L16,86 L12,72 L18,56 L12,42 Z"
              fill="#f7efe2"
              stroke="#c98a2c"
              strokeWidth="1.2"
            />
            {/* Mahanadi River Accent */}
            <path
              d="M22,35 Q42,45 58,50 T78,49"
              fill="none"
              stroke="#79a9c7"
              strokeWidth="0.9"
              strokeDasharray="2 1.2"
            />
            {/* Coastline Label */}
            <text
              x="72"
              y="82"
              fontSize="3.3"
              fill="#0f3d5e"
              opacity="0.6"
              fontWeight="600"
              letterSpacing="0.5"
            >
              BAY OF BENGAL
            </text>
          </svg>

          {/* Interactive Pin Buttons */}
          {MAP_PINS.map((pin) => {
            const isSelected = pin.id === selectedPin.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedId(pin.id)}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                aria-label={`Select ${pin.name}`}
                aria-pressed={isSelected}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer"
              >
                <span
                  className={`flex items-center gap-1 rounded-sm px-2 py-1 text-[10px] font-bold shadow-md transition-all sm:text-[11px] ${
                    isSelected
                      ? "scale-110 bg-brand-primary text-white ring-2 ring-white"
                      : "bg-white text-brand-secondary hover:bg-brand-secondary hover:text-white"
                  }`}
                >
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="whitespace-nowrap">{pin.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Pin Preview Card */}
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-sm border border-border-warm bg-white shadow-md">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={selectedPin.image}
              alt={selectedPin.name}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            <span className="absolute top-3 left-3 rounded-sm bg-brand-secondary px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
              {selectedPin.category}
            </span>
          </div>

          <div className="space-y-4 p-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-primary">
                {selectedPin.region} Odisha Circuit
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-foreground">
                {selectedPin.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {selectedPin.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button href={`/destinations/${selectedPin.slug}`} variant="primary">
                <span>View Destination</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Link
                href={`/regions/${selectedPin.region}`}
                className="text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-primary"
              >
                Explore {selectedPin.region} Region →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-tourism space-y-10">
        <SectionHeading
          eyebrow="Interactive Map"
          title="Pinpoint Your Odisha Circuit"
          subtitle="Click across coastal gateways, wetland sanctuaries, and Eastern Ghats valleys to preview destinations."
          actionLabel="Open Full Tourist Map"
          actionHref="/travel-guides/tourist-map"
        />
        {content}
      </div>
    </section>
  );
}
