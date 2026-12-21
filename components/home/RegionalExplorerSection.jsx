import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { REGIONS } from "@/data/categories";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";
import SpotlightCard from "@/components/ui/SpotlightCard";

function regionDisplayName(region) {
  return `${region.name.replace(" Region", "")} Odisha`;
}

export default function RegionalExplorerSection() {
  return (
    <section
      id="regions"
      aria-label="Explore Odisha by region"
      className="bg-luminous-emerald section-padding relative overflow-hidden text-white"
    >
      <div
        aria-hidden="true"
        className="glow-orb top-1/3 -right-24 h-80 w-80 bg-brand-gold-bright/30"
      />
      <div
        aria-hidden="true"
        className="glow-orb -bottom-16 -left-24 h-80 w-80 bg-brand-teal-bright/25"
      />

      <div className="container-tourism relative z-10">
        <SectionHeading
          eyebrow="Regional Exploration"
          title="Five Regions. Thirty Districts."
          accent="Thirty Districts."
          subtitle="From the Bay of Bengal coastline to the forested highlands of the Eastern Ghats, compare Odisha's five distinct travel circuits at a glance."
          actionLabel="All Tourist Places"
          actionHref="/tourist-places"
          theme="dark"
        />

        <StaggerGroup
          stagger={0.07}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5"
        >
          {REGIONS.map((region, idx) => {
            const name = regionDisplayName(region);
            const number = String(idx + 1).padStart(2, "0");

            return (
              <StaggerItem key={region.slug} y={24} className="h-full">
                <SpotlightCard className="h-full rounded-2xl">
                  <Link
                    href={`/regions/${region.slug}`}
                    data-cursor="Region"
                    aria-label={`Explore ${name}`}
                    className="group hover-glow relative flex h-full min-h-[360px] flex-col justify-end overflow-hidden rounded-2xl border border-white/70 bg-surface-dark p-4 text-white shadow-[0_24px_50px_-30px_rgba(21,43,60,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                  >
                    <Image
                      src={region.image}
                      alt={`${name} landscapes`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      className="img-vivid object-cover transition-transform duration-[1250ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-[#071426]/86 via-[#071426]/32 to-transparent"
                    />

                    {/* Top badges */}
                    <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2">
                      <span className="glass-pill inline-flex h-8 min-w-8 items-center justify-center px-2.5 font-serif text-base font-medium italic text-brand-gold-bright">
                        {number}
                      </span>
                      <span className="rounded-full border border-white/25 bg-[#071426]/55 px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
                        {region.bestSeason}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                      <h3 className="font-serif text-2xl font-medium leading-tight text-white transition-colors group-hover:text-brand-gold-bright">
                        {name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">
                        {region.tagline}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1">
                        {region.districts.slice(0, 3).map((district) => (
                          <span
                            key={district}
                            className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[9px] font-medium text-white/85 backdrop-blur-sm"
                          >
                            <MapPin className="h-2.5 w-2.5 text-brand-gold-bright" />
                            {district}
                          </span>
                        ))}
                      </div>

                      <span className="mt-3.5 inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-brand-gold-bright">
                        <span>Explore Region</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
