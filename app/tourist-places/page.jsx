import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import DestinationDirectoryClient from "@/components/filters/DestinationDirectoryClient";
import { DESTINATIONS } from "@/data/destinations";
import { REGIONS } from "@/data/categories";

export const metadata = {
  title: "Tourist Places Directory",
  description:
    "Browse temples, beaches, waterfalls, wildlife sanctuaries, hill stations, and heritage monuments across all five regions of Odisha.",
};

export default function TouristPlacesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Where To Go"
        title="Tourist Places Across Odisha"
        subtitle="Browse curated temples, Blue Flag beaches, lakes, wildlife parks, and Eastern Ghats peaks organized by region and interest."
        image="/images/lagoon-chilika.jpg"
        breadcrumbs={[
          { label: "Plan Your Trip", href: "/destinations" },
          { label: "Tourist Places" },
        ]}
      >
        <div className="flex flex-wrap gap-2 pt-2">
          {REGIONS.map((region) => (
            <Link
              key={region.slug}
              href={`/regions/${region.slug}`}
              className="rounded-sm border border-white/25 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-xs transition-colors hover:border-brand-ochre hover:text-brand-ochre"
            >
              {region.name}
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
