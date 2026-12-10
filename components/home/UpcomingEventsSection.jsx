import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { EVENTS } from "@/data/events";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import EventCard from "@/components/cards/EventCard";
import { KalingaBorderDivider, KonarkWheelWatermark } from "@/components/ui/CulturalMotifs";
import { ImageReveal, ParallaxMedia, SlideReveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

export default function UpcomingEventsSection() {
  const leadEvent = EVENTS[0];
  const secondaryEvents = EVENTS.slice(1, 4);

  return (
    <section
      id="upcoming-events"
      className="section-padding bg-heritage-texture relative overflow-hidden"
    >
      <KonarkWheelWatermark className="absolute -top-24 -right-24 h-80 w-80 text-brand-secondary opacity-[0.045]" />
      <div className="container-tourism relative z-10 space-y-11">
        <SlideReveal from="left">
          <SectionHeading
            eyebrow="Cultural Highlights"
            title="Upcoming Events & Festivals"
            subtitle="Experience Odisha's celebrated classical dance stages, coastal glamping seasons, and sacred temple festivals."
            actionLabel="View All Events"
            actionHref="/events"
          />
        </SlideReveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Spotlight Lead Event */}
          <SlideReveal from="left" className="rounded-sm lg:col-span-5">
            <article className="group relative flex h-full min-h-[450px] flex-col justify-between overflow-hidden rounded-sm border border-border-warm shadow-md">
            <ParallaxMedia className="absolute inset-0" strength={5}>
              <ImageReveal className="absolute inset-0" delay={0.15}>
                <Image
                  src={leadEvent.image}
                  alt={leadEvent.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </ImageReveal>
            </ParallaxMedia>
            <div className="overlay-editorial-bottom absolute inset-0" />

            {/* Top Date Plaque */}
            <div className="relative z-10 flex items-start justify-between p-6">
              <div className="rounded-sm border border-white/25 bg-surface-dark/80 px-3.5 py-2 text-center text-background backdrop-blur-md">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-ochre">
                  {leadEvent.month}
                </span>
                <span className="mt-0.5 block font-serif text-lg font-semibold leading-tight">
                  01–05
                </span>
              </div>
              <Badge variant="gold">Flagship Gathering</Badge>
            </div>

            <div className="relative z-10 space-y-3.5 p-6 text-background sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-ochre">
                {leadEvent.dateRange}
              </p>

              <Link href={`/events/${leadEvent.slug}`}>
                <h3 className="font-serif text-3xl font-semibold leading-tight text-background transition-colors group-hover:text-brand-ochre sm:text-[2.1rem]">
                  {leadEvent.title}
                </h3>
              </Link>

              <p className="text-sm leading-relaxed text-background/85">
                {leadEvent.shortDescription}
              </p>

              <div className="flex items-center justify-between border-t border-white/15 pt-3 text-xs text-background/80">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brand-ochre" />
                  <span>{leadEvent.location}</span>
                </span>
              </div>

              <Link
                href={`/events/${leadEvent.slug}`}
                className="inline-flex items-center gap-2 pt-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-ochre hover:text-background"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Explore Schedule & Highlights</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
          </SlideReveal>

          {/* Horizontal List of Upcoming Events */}
          <StaggerGroup className="flex flex-col justify-between gap-4 lg:col-span-7">
            {secondaryEvents.map((event, idx) => (
              <StaggerItem key={event.slug} x={48}>
                <EventCard event={event} layout="horizontal" imageDelay={0.3 + idx * 0.12} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <KalingaBorderDivider className="pt-2" />
      </div>
    </section>
  );
}
