import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { FEATURED_DESTINATIONS } from "@/data/home";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import SpotlightCard from "@/components/ui/SpotlightCard";
import {
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const IMAGE_MOTION =
  "img-vivid object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]";

const FEATURED = FEATURED_DESTINATIONS.map((item) => {
  const destination = DESTINATIONS.find((d) => d.slug === item.slug);
  if (!destination) return null;
  return {
    ...item,
    destination,
    href: `/destinations/${destination.slug}`,
    image: destination.heroImage,
  };
}).filter(Boolean);

const PRIMARY_TRIO = FEATURED.slice(0, 3);
const SECONDARY = FEATURED.slice(3);

const SECONDARY_LAYOUT = [
  { span: "lg:col-span-4", frame: "aspect-[4/5]", offset: "" },
  { span: "lg:col-span-5", frame: "aspect-[4/3]", offset: "lg:mt-14" },
  { span: "lg:col-span-3", frame: "aspect-[3/4]", offset: "lg:mt-24" },
  { span: "lg:col-span-5", frame: "aspect-[16/11]", offset: "" },
  { span: "lg:col-span-7", frame: "aspect-[16/10]", offset: "lg:mt-10" },
];

function OverlayCard({ item, featured = false }) {
  return (
    <TiltCard className="h-full" maxTilt={featured ? 3.2 : 2.6}>
      <SpotlightCard className="h-full rounded-2xl rb-glare">
        <Link
          href={item.href}
          className="group hover-glow relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-2xl border border-white/25 bg-surface-dark shadow-[0_24px_55px_-30px_rgba(14,32,48,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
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
        className="absolute inset-0 bg-gradient-to-t from-[#04101A]/92 via-[#04101A]/34 to-transparent"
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
              featured ? "text-4xl sm:text-5xl lg:text-[3.55rem]" : "text-2xl sm:text-3xl"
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
          <span className="rb-star-border mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F7B660] via-[#EF9955] to-[#DA784E] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#102433] shadow-[0_10px_24px_-12px_rgba(240,154,86,0.8)] transition-all duration-300 group-hover:gap-2.5 group-hover:brightness-105">
            <span>Explore destination</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
        </Link>
      </SpotlightCard>
    </TiltCard>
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
          subtitle="From sacred temples to untouched natural landscapes, explore the destinations that make Odisha unforgettable."
          actionLabel="View All Destinations"
          actionHref="/destinations"
        />

        {/* Prominent lead destination with two supporting destinations alongside */}
        <StaggerGroup
          stagger={0.09}
          className="mt-11 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6"
        >
          {lead ? (
            <StaggerItem y={34} className="lg:col-span-7">
              <div className="h-full min-h-[460px] sm:min-h-[560px] lg:min-h-[660px]">
                <OverlayCard item={lead} featured />
              </div>
            </StaggerItem>
          ) : null}

          <StaggerItem y={34} className="lg:col-span-5">
            <div className="grid h-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 lg:gap-6">
              {second ? (
                <div className="min-h-[320px] lg:min-h-0">
                  <OverlayCard item={second} />
                </div>
              ) : null}
              {third ? (
                <div className="min-h-[320px] lg:min-h-0">
                  <OverlayCard item={third} />
                </div>
              ) : null}
            </div>
          </StaggerItem>
        </StaggerGroup>

        {/* Additional destinations in an asymmetric editorial mosaic */}
        <StaggerGroup
          stagger={0.08}
          className="mt-14 grid grid-cols-1 gap-x-6 gap-y-[3.25rem] md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-x-7 lg:gap-y-16"
        >
          {SECONDARY.map((item, idx) => {
            const layout = SECONDARY_LAYOUT[idx] || SECONDARY_LAYOUT[0];
            return (
              <StaggerItem
                key={item.slug}
                y={40}
                className={`${layout.span} ${layout.offset}`}
              >
                <article className="group">
                  <SpotlightCard className="rounded-2xl rb-glare">
                    <Link
                      href={item.href}
                      className={`hover-glow relative block w-full overflow-hidden rounded-2xl border border-white/60 bg-surface-dark shadow-[0_22px_50px_-30px_rgba(14,32,48,0.55)] ${layout.frame}`}
                      aria-label={`Explore ${item.name}`}
                    >
                    <Image
                      src={item.image}
                      alt={`${item.name}, Odisha`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 36vw"
                      className={IMAGE_MOTION}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#04101A]/55 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span className="glass-pill absolute top-4 left-4 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white">
                      {item.category}
                    </span>
                      <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:border-brand-gold-bright/70 group-hover:bg-gradient-to-br group-hover:from-[#F7B660] group-hover:to-[#DA784E] group-hover:text-[#102433]">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  </SpotlightCard>

                  <div className="mt-5 space-y-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
                    <p className="inline-flex items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-brand-primary-dark">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-gold"
                        aria-hidden="true"
                      />
                      {item.category}
                    </p>

                    <Link href={item.href} className="inline-block">
                      <h3 className="font-serif text-[1.85rem] font-medium leading-tight text-foreground transition-colors duration-300 group-hover:text-brand-primary sm:text-[2.1rem]">
                        {item.name}
                      </h3>
                    </Link>

                    <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>

                    <Link
                      href={item.href}
                      className="rb-star-border inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-white/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-primary-dark shadow-[0_10px_24px_-18px_rgba(201,113,75,0.55)] backdrop-blur-md transition-all duration-300 hover:border-brand-primary/45 hover:text-brand-primary"
                    >
                      <span>Explore destination</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
