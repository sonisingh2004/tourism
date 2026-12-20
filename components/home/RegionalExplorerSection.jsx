import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { REGIONS } from "@/data/categories";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  ClipReveal,
  EditorialReveal,
} from "@/components/ui/MotionPrimitives";
import SpotlightCard from "@/components/ui/SpotlightCard";

function regionDisplayName(region) {
  return `${region.name.replace(" Region", "")} Odisha`;
}

export default function RegionalExplorerSection() {
  return (
    <section
      id="regions"
      aria-label="Explore Odisha by region"
      className="bg-luminous-white section-padding relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="glow-orb top-1/3 -right-24 h-80 w-80 bg-brand-gold-bright/30"
      />

      <div className="container-tourism relative z-10">
        <SectionHeading
          eyebrow="Regional Exploration"
          title="Five Regions. Thirty Districts. Endless Journeys."
          subtitle="From the Bay of Bengal's sacred coastline to the forested highlands of the Eastern Ghats, discover Odisha one region at a time."
          actionLabel="All Tourist Places"
          actionHref="/tourist-places"
        />

        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
          {REGIONS.map((region, idx) => {
            const reversed = idx % 2 === 1;
            const name = regionDisplayName(region);
            const number = String(idx + 1).padStart(2, "0");

            return (
              <article
                key={region.slug}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                {/* Region photograph */}
                <div
                  className={`relative ${
                    reversed
                      ? "lg:col-start-7 lg:col-end-13 lg:row-start-1"
                      : "lg:col-start-1 lg:col-end-7 lg:row-start-1"
                  }`}
                >
                  <ClipReveal variant={reversed ? "right" : "left"}>
                    <SpotlightCard className="rounded-3xl">
                    <Link
                      href={`/regions/${region.slug}`}
                      data-cursor="Region"
                      aria-label={`Explore ${name}`}
                      className="group hover-glow relative block aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/70 bg-surface-dark shadow-[0_32px_70px_-36px_rgba(21,43,60,0.6)] sm:aspect-[16/10] lg:aspect-[5/4]"
                    >
                      <Image
                        src={region.image}
                        alt={`${name} landscapes`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="img-vivid object-cover transition-transform duration-[1250ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#071426]/74 via-[#071426]/20 to-transparent"
                      />
                      <span className="glass-pill absolute bottom-4 left-4 inline-flex h-12 min-w-12 items-center justify-center px-3.5 font-serif text-2xl font-medium italic leading-none text-white sm:bottom-6 sm:left-6 sm:text-3xl">
                        {number}
                      </span>
                      <span className="glass-pill absolute right-4 bottom-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white sm:right-6 sm:bottom-6">
                        <MapPin className="h-3 w-3 text-brand-gold-bright" />
                        Best {region.bestSeason}
                      </span>
                    </Link>
                    </SpotlightCard>
                  </ClipReveal>
                </div>

                {/* Region editorial content */}
                <div
                  className={`${
                    reversed
                      ? "lg:col-start-1 lg:col-end-6 lg:row-start-1"
                      : "lg:col-start-8 lg:col-end-13 lg:row-start-1"
                  }`}
                >
                  <EditorialReveal>
                    <p className="inline-flex items-center gap-2.5 rounded-full border border-white/90 bg-white/75 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-primary-dark shadow-[0_12px_28px_-18px_rgba(201,113,75,0.5)] backdrop-blur-md">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-gold"
                      />
                      <span>Region {number}</span>
                    </p>

                    <h3 className="mt-4 font-serif text-[clamp(2.25rem,1.8rem+1.8vw,3.3rem)] font-medium leading-[1.04] tracking-[-0.02em] text-foreground">
                      {name}
                    </h3>

                    <p className="mt-3 font-serif text-xl italic leading-snug text-brand-teal-dark sm:text-[1.35rem]">
                      {region.tagline}
                    </p>

                    <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                      {region.summary}
                    </p>

                    <div className="mt-6 rounded-2xl border border-white/80 bg-white/60 p-4 shadow-[0_16px_40px_-30px_rgba(21,43,60,0.4)] backdrop-blur-xl">
                      <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                        Featured Districts
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {region.districts.map((district) => (
                          <span
                            key={district}
                            className="rounded-full border border-brand-teal/20 bg-white/85 px-3 py-1 text-[11px] font-medium tracking-wide text-foreground shadow-[0_6px_14px_-10px_rgba(21,43,60,0.4)] transition-colors hover:border-brand-primary/40 hover:text-brand-primary-dark"
                          >
                            {district}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={`/regions/${region.slug}`}
                      className="group mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-gradient-to-r from-[#FCD34D] via-[#FB923C] to-[#E85D22] px-5 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#0F172A] shadow-[0_14px_32px_-14px_rgba(249,115,22,0.78)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-[1.06]"
                    >
                      <span>Explore {name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </EditorialReveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
