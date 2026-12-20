import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, CheckCircle2, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import DestinationDirectoryClient from "@/components/filters/DestinationDirectoryClient";
import { REGIONS } from "@/data/categories";
import { getDestinationsByRegion } from "@/data/destinations";

export const instant = false;

export function generateStaticParams() {
  return REGIONS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const region = REGIONS.find((r) => r.slug === slug);
  if (!region) return { title: "Region Not Found" };
  return {
    title: region.name,
    description: region.summary,
  };
}

export default async function RegionPage({ params }) {
  const { slug } = await params;
  const region = REGIONS.find((r) => r.slug === slug);
  if (!region) notFound();

  const regionDestinations = getDestinationsByRegion(region.slug);

  return (
    <div>
      <PageHero
        eyebrow="Regional Circuit"
        title={region.name}
        subtitle={region.tagline}
        image={region.image}
        breadcrumbs={[
          { label: "Where to Go", href: "/destinations" },
          { label: region.name },
        ]}
      >
        <div className="flex flex-wrap gap-2 pt-2">
          {REGIONS.map((item) => {
            const active = item.slug === region.slug;
            return (
              <Link
                key={item.slug}
                href={`/regions/${item.slug}`}
                className={`rounded-sm px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-brand-primary text-white"
                    : "border border-white/25 bg-black/35 text-white/90 hover:border-brand-ochre hover:text-brand-ochre"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </PageHero>

      {/* Regional Overview & Districts */}
      <section className="border-b border-border-warm bg-surface-warm py-12">
        <div className="container-tourism grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-serif text-xl leading-relaxed text-foreground sm:text-2xl">
              {region.summary}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <MapPin className="h-3.5 w-3.5" />
                Key Districts:
              </span>
              {region.districts.map((dist) => (
                <span
                  key={dist}
                  className="rounded-sm border border-border-warm bg-background px-2.5 py-1 text-xs font-semibold text-foreground"
                >
                  {dist}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-sm border border-border-warm border-t-4 border-t-brand-secondary bg-surface-card p-6 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between border-b border-border-warm pb-2.5">
              <h2 className="font-serif text-lg font-bold text-foreground">
                Regional Highlights
              </h2>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary">
                <Calendar className="h-3.5 w-3.5" />
                {region.bestSeason}
              </span>
            </div>
            <ul className="space-y-2">
              {region.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2 text-sm text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Filtered Destinations in Region */}
      <section className="section-padding bg-background">
        <div className="container-tourism space-y-8">
          <SectionHeading
            eyebrow="Explore Places"
            title={`Destinations in ${region.name}`}
            actionLabel="View All Regions"
            actionHref="/destinations"
          />
          <DestinationDirectoryClient
            destinations={regionDestinations}
            initialRegion={region.slug}
            hideRegionFilter
          />
        </div>
      </section>
    </div>
  );
}
