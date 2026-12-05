import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import Badge from "@/components/ui/Badge";

export default function EventCard({ event, layout = "vertical" }) {
  if (layout === "horizontal") {
    return (
      <article className="group flex flex-col overflow-hidden rounded-sm border border-border-warm bg-white transition-shadow duration-300 hover:shadow-md sm:flex-row">
        <Link
          href={`/events/${event.slug}`}
          className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-44 md:w-48"
        >
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 640px) 100vw, 200px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="gold">{event.categoryLabel}</Badge>
              <span className="text-xs font-semibold text-brand-primary">
                {event.dateRange}
              </span>
            </div>
            <Link href={`/events/${event.slug}`}>
              <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-primary">
                {event.title}
              </h3>
            </Link>
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              {event.shortDescription}
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between pt-2 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1 truncate pr-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-secondary" />
              <span className="truncate">{event.location}</span>
            </span>
            <Link
              href={`/events/${event.slug}`}
              className="inline-flex shrink-0 items-center gap-1 font-bold text-brand-secondary hover:text-brand-primary"
            >
              <span>Details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-border-warm bg-white transition-shadow duration-300 hover:shadow-lg">
      <Link
        href={`/events/${event.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden"
      >
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="light">{event.month}</Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-primary">
            {event.categoryLabel}
          </p>
          <Link href={`/events/${event.slug}`}>
            <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-primary">
              {event.title}
            </h3>
          </Link>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
            {event.shortDescription}
          </p>
        </div>

        <div className="mt-4 space-y-1.5 border-t border-border-warm pt-3 text-xs text-ink-muted">
          <p className="flex items-center gap-1.5 font-medium text-foreground">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
            <span>{event.dateRange}</span>
          </p>
          <p className="flex items-center gap-1.5 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-secondary" />
            <span className="truncate">{event.location}</span>
          </p>
        </div>
      </div>
    </article>
  );
}
