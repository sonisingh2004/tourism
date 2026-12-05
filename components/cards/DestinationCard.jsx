import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";

export default function DestinationCard({ destination, compact = false }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-border-warm bg-white transition-shadow duration-300 hover:shadow-lg">
      <Link
        href={`/destinations/${destination.slug}`}
        className={`relative block w-full overflow-hidden ${
          compact ? "aspect-[4/3]" : "aspect-[16/11]"
        }`}
      >
        <Image
          src={destination.heroImage}
          alt={`${destination.name} in ${destination.district}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="rounded-sm bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-xs">
            {destination.category}
          </span>
        </div>
        <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2 text-white">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-white/90">
            <MapPin className="h-3.5 w-3.5 text-brand-ochre" />
            {destination.district}
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-white/15 text-white backdrop-blur-xs transition-colors group-hover:bg-brand-primary">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <Link href={`/destinations/${destination.slug}`}>
            <h3 className="font-serif text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-primary">
              {destination.name}
            </h3>
          </Link>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
            {destination.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border-warm pt-3 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-brand-primary" />
            <span>{destination.bestTime}</span>
          </span>
          <span className="font-semibold text-brand-secondary">
            {destination.regionLabel}
          </span>
        </div>
      </div>
    </article>
  );
}
