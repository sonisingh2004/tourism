import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { EVENTS } from "@/data/events";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import EventCard from "@/components/cards/EventCard";
import { KalingaBorderDivider, KonarkWheelWatermark } from "@/components/ui/CulturalMotifs";

export default function UpcomingEventsSection() {
  const leadEvent = EVENTS[0];
  const secondaryEvents = EVENTS.slice(1, 4);

  return (
    <section
      id="upcoming-events"
      className="section-padding bg-heritage-texture relative overflow-hidden"
    >
      <KonarkWheelWatermark className="absolute -top-24 -right-24 h-80 w-80 text-brand-primary opacity-[0.06]" />
      <div className="container-tourism relative z-10 space-y-10">
        <SectionHeading
          eyebrow="Cultural Highlights"
          title="Upcoming Events & Festivals"
          subtitle="Experience Odisha's celebrated classical dance stages, coastal glamping seasons, and sacred temple festivals."
          actionLabel="View All Events"
          actionHref="/events"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Spotlight Lead Event */}
          <article className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-sm border border-brand-gold/40 shadow-md lg:col-span-5">
            <Image
              src={leadEvent.image}
              alt={leadEvent.title}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/35 to-black/15" />

            <div className="relative z-10 space-y-3 p-6 text-white sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="gold">Flagship Event</Badge>
                <span className="text-xs font-semibold text-white/90">
                  {leadEvent.dateRange}
                </span>
              </div>

              <Link href={`/events/${leadEvent.slug}`}>
                <h3 className="font-serif text-2xl font-bold leading-snug text-white transition-colors group-hover:text-brand-ochre sm:text-3xl">
                  {leadEvent.title}
                </h3>
              </Link>

              <p className="text-sm leading-relaxed text-white/80">
                {leadEvent.shortDescription}
              </p>

              <div className="flex items-center justify-between pt-2 text-xs text-white/80">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brand-ochre" />
                  <span>{leadEvent.location}</span>
                </span>
              </div>

              <Link
                href={`/events/${leadEvent.slug}`}
                className="inline-flex items-center gap-2 pt-2 text-xs font-bold uppercase tracking-wider text-brand-ochre hover:text-white"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Explore Schedule & Highlights</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>

          {/* Horizontal List of Upcoming Events */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            {secondaryEvents.map((event) => (
              <EventCard key={event.slug} event={event} layout="horizontal" />
            ))}
          </div>
        </div>

        <KalingaBorderDivider className="pt-2" />
      </div>
    </section>
  );
}
