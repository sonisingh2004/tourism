import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Plane,
  Star,
  Train,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import InteractiveGalleryGrid from "@/components/ui/InteractiveGalleryGrid";
import DestinationCard from "@/components/cards/DestinationCard";
import Button from "@/components/ui/Button";
import { EditorialReveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SITE_BRAND } from "@/data/navigation";

export default function DestinationDetailTemplate({
  destination,
  relatedDestinations = [],
  relatedExperiences = [],
}) {
  return (
    <div>
      {/* Hero Banner */}
      <PageHero
        eyebrow={`${destination.regionLabel} · ${destination.district} District`}
        badge={destination.category}
        title={destination.name}
        subtitle={destination.tagline}
        image={destination.heroImage}
        breadcrumbs={[
          { label: "Destinations", href: "/destinations" },
          { label: destination.regionLabel, href: `/regions/${destination.region}` },
          { label: destination.name },
        ]}
      >
        <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-medium text-background/90 sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-brand-ochre" />
            Best Time: {destination.bestTime}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-brand-ochre" />
            Ideal Stay: {destination.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-brand-ochre text-brand-ochre" />
            Visitor Rating: {destination.rating} / 5
          </span>
        </div>
      </PageHero>

      {/* Main Editorial Content + Travel Info Sidebar */}
      <section className="section-padding bg-background">
        <div className="container-tourism grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Editorial Body */}
          <div className="space-y-10 lg:col-span-8">
            <EditorialReveal>
              <div className="space-y-3 border-b border-border-warm pb-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-primary">
                  Destination Overview
                </p>
                <p className="font-serif text-2xl font-medium leading-relaxed text-foreground sm:text-[1.75rem]">
                  {destination.shortDescription}
                </p>
              </div>
            </EditorialReveal>

            {/* Key Highlights */}
            <EditorialReveal>
              <div className="rounded-sm border border-border-warm bg-surface-warm p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                  Destination Highlights
                </h2>
                <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {destination.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </EditorialReveal>

            {/* Editorial Sections */}
            <div className="space-y-9">
              {destination.editorialSections.map((sec) => (
                <EditorialReveal key={sec.heading}>
                  <article className="space-y-3">
                    <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                      {sec.heading}
                    </h2>
                    <p className="text-base leading-relaxed text-ink-muted">
                      {sec.body}
                    </p>
                  </article>
                </EditorialReveal>
              ))}
            </div>

            {/* Photo Gallery */}
            <EditorialReveal>
              <div className="space-y-5 border-t border-border-warm pt-8">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                    Visual Gallery
                  </h2>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    Click any photo to expand
                  </span>
                </div>
                <InteractiveGalleryGrid items={destination.gallery} />
              </div>
            </EditorialReveal>
          </div>

          {/* Right Location & Travel Essentials Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-sm border border-border-warm border-t-4 border-t-brand-secondary bg-surface-card p-6 shadow-sm space-y-5">
                <h2 className="border-b border-border-warm pb-3 font-serif text-2xl font-semibold text-foreground">
                  Location &amp; Travel Info
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                        Region &amp; District
                      </p>
                      <p className="font-semibold text-foreground">
                        {destination.district}, {destination.regionLabel}
                      </p>
                      {destination.coordinates ? (
                        <p className="font-mono text-xs text-ink-muted">
                          {destination.coordinates.lat}, {destination.coordinates.lng}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Plane className="mt-0.5 h-4 w-4 shrink-0 text-brand-secondary" />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                        Nearest Airport
                      </p>
                      <p className="font-medium text-foreground">
                        {destination.nearestAirport}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Train className="mt-0.5 h-4 w-4 shrink-0 text-brand-secondary" />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                        Nearest Railhead
                      </p>
                      <p className="font-medium text-foreground">
                        {destination.nearestRail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                        Recommended Season
                      </p>
                      <p className="font-medium text-foreground">
                        {destination.bestTime}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-border-warm pt-4">
                  <Button
                    href={SITE_BRAND.bookNowUrl}
                    external
                    variant="primary"
                    className="w-full"
                  >
                    <span>Book Nearby Stay</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    href="/travel-guides/how-to-reach"
                    variant="outline"
                    className="w-full"
                  >
                    <Compass className="h-4 w-4" />
                    <span>Transit &amp; Route Guide</span>
                  </Button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Experiences */}
      {relatedExperiences.length > 0 ? (
        <section className="section-padding border-t border-border-warm bg-surface-warm">
          <div className="container-tourism space-y-9">
            <EditorialReveal>
              <SectionHeading
                eyebrow="Things To Do Nearby"
                title="Curated Experiences"
                actionLabel="All Experiences"
                actionHref="/experiences"
              />
            </EditorialReveal>
            <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedExperiences.map((exp) => (
                <StaggerItem key={exp.slug}>
                  <Link
                    href={`/experiences/${exp.slug}`}
                    className="card-editorial group flex h-full flex-col overflow-hidden rounded-sm border border-border-warm bg-surface-card"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={exp.heroImage}
                        alt={exp.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-600 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
                          {exp.eyebrow}
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-semibold text-foreground group-hover:text-brand-primary">
                          {exp.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-sm text-ink-muted">
                          {exp.tagline}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-secondary">
                        Explore Experience <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      ) : null}

      {/* Related Destinations */}
      {relatedDestinations.length > 0 ? (
        <section className="section-padding border-t border-border-warm bg-background">
          <div className="container-tourism space-y-9">
            <EditorialReveal>
              <SectionHeading
                eyebrow="Continue Exploring"
                title="Nearby &amp; Related Destinations"
                actionLabel="All Destinations"
                actionHref="/destinations"
              />
            </EditorialReveal>
            <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedDestinations.map((rel) => (
                <StaggerItem key={rel.slug}>
                  <DestinationCard destination={rel} compact />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      ) : null}
    </div>
  );
}
