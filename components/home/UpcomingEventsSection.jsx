import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { EVENTS } from "@/data/events";
import { CULTURAL_CALENDAR } from "@/data/home";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  ClipReveal,
  HeadingReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import SpotlightCard from "@/components/ui/SpotlightCard";
import RollingMarquee from "@/components/ui/RollingMarquee";

const IMAGE_MOTION =
  "img-vivid object-cover transition-transform duration-[1350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]";

const FEATURED_SLUGS = [
  "puri-ratha-jatra",
  "konark-dance-festival",
  "bali-jatra-cuttack",
  "nuakhai-harvest-festival",
  "magha-saptami-chandrabhaga",
  "eco-retreat-odisha",
];

const SUPPORT_LAYOUT = [
  { span: "lg:col-span-6", frame: "aspect-[16/10]", offset: "" },
  { span: "lg:col-span-6", frame: "aspect-[16/10]", offset: "" },
];

function EventMeta({ event }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
      <span className="rounded-full border border-brand-primary/25 bg-white/80 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-brand-primary-dark shadow-[0_6px_14px_-10px_rgba(201,113,75,0.5)] backdrop-blur-md">
        {event.categoryLabel}
      </span>
      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium leading-snug text-ink-muted">
        <CalendarDays className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
        {event.dateRange}
      </span>
    </div>
  );
}

export default function UpcomingEventsSection() {
  const featuredEvents = FEATURED_SLUGS.map((slug) =>
    EVENTS.find((event) => event.slug === slug)
  ).filter(Boolean);
  const [leadEvent, ...restEvents] = featuredEvents;
  const supportingEvents = restEvents.slice(0, 2);

  if (!leadEvent) return null;

  const marqueeItems = EVENTS.map((event) => ({
    image: event.image,
    title: event.title,
    meta: `${event.month} · ${event.categoryLabel}`,
    href: `/events/${event.slug}`,
  }));

  return (
    <section
      id="festivals"
      aria-label="Culture, festivals and events"
      className="bg-luminous-saffron section-padding relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="glow-orb top-24 -right-20 h-80 w-80 bg-brand-primary-bright/30"
      />

      <div className="container-tourism relative z-10">
        <SectionHeading
          eyebrow="Culture, Festivals & Events"
          title="Celebrate Odisha's Living Traditions."
          accent="Living Traditions."
          subtitle="From sacred chariot processions on Puri's Grand Road to classical dance beneath the Konark sky, every season brings a reason to travel."
          actionLabel="View All Events"
          actionHref="/events"
        />

        {/* Featured lead festival */}
        <div className="mt-11 grid gap-0 overflow-hidden rounded-3xl border border-white/70 shadow-[0_34px_80px_-42px_rgba(21,43,60,0.6)] lg:mt-16 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7">
            <ClipReveal variant="left" className="h-full">
              <SpotlightCard className="h-full rb-glare">
              <Link
                href={`/events/${leadEvent.slug}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden bg-surface-dark sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[560px]"
              >
                <Image
                  src={leadEvent.image}
                  alt={leadEvent.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className={IMAGE_MOTION}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#071426]/74 via-[#071426]/18 to-transparent"
                />
                <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#04101A]/50 px-3.5 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md sm:top-7 sm:left-7">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gold-bright shadow-[0_0_10px_rgba(242,196,120,0.9)]" aria-hidden="true" />
                  Flagship Festival
                </span>
                <p className="text-sunrise-gradient absolute bottom-5 left-5 font-serif text-4xl italic leading-none sm:bottom-7 sm:left-7 sm:text-5xl">
                  {leadEvent.month}
                </p>
              </Link>
              </SpotlightCard>
            </ClipReveal>
          </div>

          <div className="relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-br from-brand-secondary via-[#173A4E] to-brand-secondary-dark px-6 py-9 text-white sm:px-10 lg:col-span-5 lg:px-11 lg:py-12">
            <div
              aria-hidden="true"
              className="glow-orb -right-10 -bottom-16 h-60 w-60 bg-brand-primary-bright/30"
            />
            <div className="relative z-10">
              <p className="glass-pill inline-flex w-fit items-center gap-2 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-brand-gold-bright">
                {leadEvent.categoryLabel}
              </p>

              <p className="mt-4 inline-flex items-center gap-2 font-serif text-xl italic text-brand-gold-bright">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                <span>{leadEvent.dateRange}</span>
              </p>

              <HeadingReveal
                as="h3"
                text={leadEvent.title}
                className="mt-4 font-serif text-[clamp(2.1rem,1.7rem+1.5vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.015em] text-white"
              />

              <p className="mt-4 text-sm leading-relaxed text-white/78 sm:text-[15px]">
                {leadEvent.shortDescription}
              </p>

              <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-white/68">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold-bright" />
                <span>{leadEvent.location}</span>
              </p>

              <div className="mt-7">
                <Link
                  href={`/events/${leadEvent.slug}`}
                  className="rb-star-border group inline-flex w-fit items-center gap-2.5 rounded-full border border-white/40 bg-gradient-to-r from-[#FCD34D] via-[#FB923C] to-[#E85D22] px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0F172A] shadow-[0_14px_32px_-14px_rgba(249,115,22,0.82)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-[1.06]"
                >
                  <span>View Event Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Supporting festivals editorial grid */}
        <StaggerGroup
          stagger={0.08}
          className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-x-7 lg:gap-y-16"
        >
          {supportingEvents.map((event, idx) => {
            const layout = SUPPORT_LAYOUT[idx] || SUPPORT_LAYOUT[0];
            return (
              <StaggerItem
                key={event.slug}
                y={36}
                className={`${layout.span} ${layout.offset}`}
              >
                <article className="group">
                  <ClipReveal variant={idx === 0 ? "up" : idx % 2 === 0 ? "left" : "right"}>
                    <SpotlightCard className="rounded-2xl rb-glare">
                    <Link
                      href={`/events/${event.slug}`}
                      aria-label={`View details for ${event.title}`}
                      className={`hover-glow relative block w-full overflow-hidden rounded-2xl border border-white/70 bg-surface-dark shadow-[0_26px_55px_-32px_rgba(21,43,60,0.6)] ${layout.frame}`}
                    >
                      <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 36vw"
                        className={IMAGE_MOTION}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#071426]/70 via-[#071426]/12 to-transparent"
                      />
                      <span className="absolute top-4 left-4 rounded-full border border-white/25 bg-[#04101A]/50 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-brand-gold-bright backdrop-blur-md">
                        {event.categoryLabel}
                      </span>
                      <p className="text-sunrise-gradient absolute bottom-4 left-4 font-serif text-2xl italic leading-none sm:bottom-5 sm:left-5 sm:text-[1.7rem]">
                        {event.month}
                      </p>
                    </Link>
                    </SpotlightCard>
                  </ClipReveal>

                  <div className="mt-5 space-y-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
                    <EventMeta event={event} />

                    <Link href={`/events/${event.slug}`} className="block">
                      <h3 className="font-serif text-[1.7rem] font-medium leading-[1.14] text-foreground transition-colors duration-300 group-hover:text-brand-primary sm:text-[1.9rem]">
                        {event.title}
                      </h3>
                    </Link>

                    <p className="line-clamp-2 text-sm leading-relaxed text-ink-muted">
                      {event.shortDescription}
                    </p>

                    <p className="flex items-start gap-1.5 text-[11px] leading-snug text-ink-muted">
                      <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-brand-primary" />
                      <span className="line-clamp-1">{event.location}</span>
                    </p>

                    <div className="pt-1">
                      <Link
                        href={`/events/${event.slug}`}
                        className="rb-star-border inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-primary-dark shadow-[0_10px_24px_-18px_rgba(201,113,75,0.55)] backdrop-blur-md transition-all duration-300 hover:border-brand-primary/45 hover:text-brand-primary"
                      >
                        <span>View Event Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Compact Seasonal Festival Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
          {CULTURAL_CALENDAR.map((slot, idx) => (
            <div
              key={slot.month}
              className="hover-glow flex flex-col justify-between rounded-2xl border border-white/85 bg-white/75 p-4 shadow-[0_18px_40px_-30px_rgba(21,43,60,0.4)] backdrop-blur-xl sm:p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#FCD34D] to-[#E85D22] font-mono text-[10px] font-bold text-[#0F172A]">
                    0{idx + 1}
                  </span>
                  <span className="rounded-full border border-brand-primary/20 bg-brand-primary/5 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary-dark">
                    {slot.month}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-medium text-foreground">
                  {slot.season}
                </h3>
                <ul className="mt-2.5 space-y-1.5">
                  {slot.festivals.slice(0, 3).map((festival) => (
                    <li
                      key={festival}
                      className="flex items-center gap-2 text-xs text-foreground/80"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rotate-45 rounded-[1px] bg-gradient-to-br from-[#FCD34D] to-[#E85D22]"
                      />
                      <span className="truncate">{festival}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-3 border-t border-border-warm/60 pt-2.5 text-[11px] leading-relaxed text-ink-muted">
                {slot.highlight}
              </p>
            </div>
          ))}
        </div>

        {/* Rolling festival reel */}
        <div className="mt-12 lg:mt-14">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="glass-pill-light inline-flex items-center gap-2 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-primary-dark">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-gold" aria-hidden="true" />
                <span>Rolling Festival Reel</span>
              </p>
              <p className="mt-2 text-xs text-ink-muted">
                A moving postcard of Odisha&apos;s celebrations — hover to pause, click to explore.
              </p>
            </div>
          </div>
          <RollingMarquee items={marqueeItems} duration={58} />
        </div>
      </div>
    </section>
  );
}
