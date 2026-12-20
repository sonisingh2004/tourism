import { notFound } from "next/navigation";
import { Calendar, CheckCircle2, Clock, ExternalLink, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import EventCard from "@/components/cards/EventCard";
import Button from "@/components/ui/Button";
import { EVENTS, getEventBySlug } from "@/data/events";
import { SITE_BRAND } from "@/data/navigation";

export const instant = false;

export function generateStaticParams() {
  return EVENTS.map((ev) => ({ slug: ev.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event Not Found" };
  return {
    title: event.title,
    description: event.shortDescription,
  };
}

export default async function EventDetailPage({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const relatedEvents = EVENTS.filter((ev) => ev.slug !== event.slug).slice(0, 3);

  return (
    <div>
      <PageHero
        eyebrow={event.categoryLabel}
        badge={event.month}
        title={event.title}
        subtitle={event.shortDescription}
        image={event.image}
        breadcrumbs={[
          { label: "Events & Festivals", href: "/events" },
          { label: event.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-white/90 sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-brand-ochre" />
            {event.dateRange}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-brand-ochre" />
            {event.location}
          </span>
        </div>
      </PageHero>

      <section className="section-padding bg-background">
        <div className="container-tourism grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main Details */}
          <div className="space-y-8 lg:col-span-8">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
                About the Festival
              </p>
              <p className="font-serif text-xl leading-relaxed text-foreground sm:text-2xl">
                {event.overview}
              </p>
            </div>

            <div className="rounded-sm border border-border-warm bg-surface-warm p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Key Highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {event.highlights.map((hl) => (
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

            {event.schedule?.length > 0 ? (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Typical Daily Schedule
                </h2>
                <div className="divide-y divide-border-warm rounded-sm border border-border-warm bg-surface-card">
                  {event.schedule.map((slot) => (
                    <div
                      key={`${slot.time}-${slot.activity}`}
                      className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:gap-6"
                    >
                      <span className="inline-flex w-44 shrink-0 items-center gap-1.5 font-mono text-xs font-bold text-brand-primary">
                        <Clock className="h-3.5 w-3.5" />
                        {slot.time}
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {slot.activity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5 rounded-sm border border-border-warm bg-surface-warm p-6">
              <h2 className="border-b border-border-warm pb-3 font-serif text-xl font-bold text-foreground">
                Visitor Information
              </h2>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Festival Dates
                  </p>
                  <p className="font-semibold text-foreground">{event.dateRange}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Venue / Corridor
                  </p>
                  <p className="font-semibold text-foreground">{event.location}</p>
                </div>
              </div>
              <div className="space-y-2.5 border-t border-border-warm pt-4">
                <Button
                  href={SITE_BRAND.bookNowUrl}
                  external
                  variant="primary"
                  className="w-full"
                >
                  <span>Reserve Stays & Packages</span>
                  <ExternalLink className="h-4 w-4" />
                </Button>
                <Button href="/travel-guides/how-to-reach" variant="outline" className="w-full">
                  <span>How to Reach</span>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-padding border-t border-border-warm bg-surface-warm">
        <div className="container-tourism space-y-8">
          <SectionHeading
            eyebrow="More Celebrations"
            title="Upcoming Events"
            actionLabel="All Events"
            actionHref="/events"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedEvents.map((rel) => (
              <EventCard key={rel.slug} event={rel} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
