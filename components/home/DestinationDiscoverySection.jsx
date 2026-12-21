import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { FEATURED_DESTINATIONS } from "@/data/home";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

const IMAGE_MOTION =
  "img-vivid object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]";

const PRIMARY_TRIO = FEATURED_DESTINATIONS.slice(3, 6)
  .map((item) => {
    const destination = DESTINATIONS.find((d) => d.slug === item.slug);
    if (!destination) return null;
    return {
      ...item,
      destination,
      href: `/destinations/${destination.slug}`,
      image: destination.heroImage,
    };
  })
  .filter(Boolean);

function OverlayCard({ item, featured = false }) {
  return (
    <SpotlightCard className="h-full rounded-2xl">
      <Link
        href={item.href}
        data-cursor="Explore"
        className="group hover-glow relative flex h-full min-h-[290px] flex-col justify-end overflow-hidden rounded-2xl border border-white/25 bg-surface-dark shadow-[0_24px_55px_-30px_rgba(14,32,48,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
      >
        <Image
          src={item.image}
          alt={`${item.name}, Odisha`}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 58vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 38vw"
          }
          className={IMAGE_MOTION}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#071426]/80 via-[#071426]/24 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(70% 60% at 80% 90%, rgba(240,154,86,0.35), transparent 70%)",
          }}
        />

        <div className="relative z-10 p-3 sm:p-4">
          <div className="glass-dark rounded-2xl p-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 sm:p-5">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold-bright/40 bg-brand-gold-bright/15 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-brand-gold-bright">
              <span className="h-1 w-1 rounded-full bg-brand-gold-bright" aria-hidden="true" />
              {item.category}
            </p>
            <h3
              className={`mt-2.5 font-serif font-medium leading-[1.02] tracking-[-0.015em] text-white ${
                featured ? "text-4xl sm:text-5xl lg:text-[3.35rem]" : "text-2xl sm:text-3xl"
              }`}
            >
              {item.name}
            </h3>
            <p
              className={`mt-2 max-w-md text-sm leading-relaxed text-white/82 ${
                featured ? "sm:text-[15px]" : "line-clamp-2"
              }`}
            >
              {item.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FCD34D] via-[#FB923C] to-[#E85D22] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F172A] shadow-[0_10px_24px_-12px_rgba(249,115,22,0.82)] transition-all duration-300 group-hover:gap-2.5 group-hover:brightness-105">
              <span>Explore destination</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </SpotlightCard>
  );
}

export default function DestinationDiscoverySection() {
  const [lead, second, third] = PRIMARY_TRIO;

  return (
    <section
      id="destinations"
      aria-label="Featured destinations"
      className="bg-luminous-white section-padding relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="glow-orb -top-24 -left-24 h-80 w-80 bg-brand-primary-bright/25"
      />
      <div
        aria-hidden="true"
        className="glow-orb right-0 bottom-10 h-80 w-80 bg-brand-teal-bright/20"
      />

      <div className="container-tourism relative z-10">
        <SectionHeading
          eyebrow="Featured Destinations"
          title="Discover Extraordinary Places"
          accent="Extraordinary Places"
          subtitle="From sacred temples to untouched natural landscapes, explore the signature destinations across Odisha."
          actionLabel="View All Destinations"
          actionHref="/destinations"
        />

        <StaggerGroup
          stagger={0.09}
          className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-12 lg:gap-6"
        >
          {lead ? (
            <StaggerItem y={34} className="lg:col-span-7">
              <div className="h-full min-h-[420px] sm:min-h-[500px] lg:min-h-[600px]">
                <OverlayCard item={lead} featured />
              </div>
            </StaggerItem>
          ) : null}

          <StaggerItem y={34} className="lg:col-span-5">
            <div className="grid h-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 lg:gap-6">
              {second ? (
                <div className="min-h-[290px] lg:min-h-0">
                  <OverlayCard item={second} />
                </div>
              ) : null}
              {third ? (
                <div className="min-h-[290px] lg:min-h-0">
                  <OverlayCard item={third} />
                </div>
              ) : null}
            </div>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
