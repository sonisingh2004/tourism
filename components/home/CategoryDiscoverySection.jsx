"use client";

import { useMemo, useState } from "react";
import { DESTINATIONS } from "@/data/destinations";
import { DESTINATION_CATEGORY_TABS } from "@/data/categories";
import SectionHeading from "@/components/ui/SectionHeading";
import DestinationCard from "@/components/cards/DestinationCard";

export default function CategoryDiscoverySection() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredDestinations = useMemo(() => {
    if (activeTab === "all") return DESTINATIONS.slice(0, 6);
    return DESTINATIONS.filter((d) => d.categoryKey === activeTab).slice(0, 6);
  }, [activeTab]);

  return (
    <section className="section-padding bg-white">
      <div className="container-tourism space-y-8">
        <SectionHeading
          eyebrow="Filter by Interest"
          title="Explore Destinations by Category"
          subtitle="Switch themes to uncover heritage temples, wildlife reserves, coastal beaches, and artisan valleys."
          actionLabel="View Full Directory"
          actionHref="/destinations"
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Destination Categories"
          className="no-scrollbar flex gap-2 overflow-x-auto border-b border-border-warm pb-3"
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
                className={`shrink-0 rounded-sm px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer sm:text-sm ${
                  active
                    ? "bg-brand-primary text-white"
                    : "border border-border-warm bg-surface-warm text-foreground hover:border-brand-primary hover:text-brand-primary"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Filtered Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDestinations.map((dest) => (
            <DestinationCard key={dest.slug} destination={dest} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
