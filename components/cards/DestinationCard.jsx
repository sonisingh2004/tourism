import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import TiltPhotoFrame from "@/components/ui/TiltPhotoFrame";

export default function DestinationCard({ destination, compact = false }) {
  return (
    <article className="card-editorial group flex h-full flex-col overflow-hidden rounded-sm border border-border-warm bg-surface-card">
      <TiltPhotoFrame maxTilt={3.6} scaleOnHover={1.01} className="w-full overflow-hidden">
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
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
          />
          <div className="overlay-editorial-bottom absolute inset-0 opacity-75" />
          <div className="tilt-depth-layer absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
            <span className="glass-surface-dark rounded-sm border border-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-background">
              {destination.category}
            </span>
            {destination.rating ? (
              <span className="rounded-sm bg-brand-gold px-2 py-0.5 text-[10px] font-semibold text-brand-secondary-dark shadow-xs">
                ★ {destination.rating}
              </span>
            ) : null}
          </div>
          <div className="tilt-depth-layer absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2 text-background">
            <span className="glass-surface-dark inline-flex items-center gap-1 rounded-sm border border-white/20 px-2.5 py-0.5 text-xs font-medium text-background">
              <MapPin className="h-3.5 w-3.5 text-brand-ochre" />
              {destination.district}
            </span>
            <span className="glass-surface-dark flex h-7 w-7 items-center justify-center rounded-sm border border-white/20 text-background transition-all duration-300 group-hover:border-brand-primary group-hover:bg-brand-primary">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
      </TiltPhotoFrame>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <Link href={`/destinations/${destination.slug}`}>
            <h3 className="font-serif text-[1.45rem] font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-primary">
              {destination.name}
            </h3>
          </Link>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
            {destination.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border-warm pt-3 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Calendar className="h-3.5 w-3.5 text-brand-primary" />
            <span>{destination.bestTime}</span>
          </span>
          <span className="rounded-sm bg-surface-warm px-2.5 py-0.5 text-[11px] font-semibold text-brand-secondary">
            {destination.regionLabel}
          </span>
        </div>
      </div>
    </article>
  );
}
