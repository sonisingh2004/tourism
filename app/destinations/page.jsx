import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import DestinationDirectoryClient from "@/components/filters/DestinationDirectoryClient";
import { DESTINATIONS } from "@/data/destinations";
import { DISCOVER_CATEGORIES } from "@/data/categories";

export const metadata = {
  title: "All Destinations",
  description:
    "Explore Odisha's iconic temples, Blue Flag beaches, mangrove deltas, waterfalls, hill stations, and heritage villages.",
};

export default function DestinationsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Destination Overview"
        title="All Destinations Across Odisha"
        subtitle="Filter by theme, district, or region to uncover ancient Kalinga marvels, serene lagoons, and Eastern Ghats retreats."
        image="/images/hero-sun-temple.jpg"
        breadcrumbs={[{ label: "Destinations" }]}
      >
        <div className="flex flex-wrap gap-2 pt-2">
          {DISCOVER_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/discover/${cat.slug}`}
              className="rounded-sm border border-white/25 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-xs transition-colors hover:border-brand-ochre hover:text-brand-ochre"
            >
              {cat.title}
            </Link>
          ))}
        </div>
      </PageHero>

      <section className="section-padding bg-background">
        <div className="container-tourism">
          <DestinationDirectoryClient destinations={DESTINATIONS} />
        </div>
      </section>
    </div>
  );
}
