import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE_PANELS } from "@/data/home";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";
import SpotlightCard from "@/components/ui/SpotlightCard";

const PANEL_LAYOUT = [
  "md:col-span-2 lg:col-span-7 lg:row-span-2",
  "md:col-span-1 lg:col-span-5 lg:row-span-1",
  "md:col-span-1 lg:col-span-5 lg:row-span-1",
  "md:col-span-1 lg:col-span-4 lg:row-span-1",
  "md:col-span-1 lg:col-span-4 lg:row-span-1",
  "md:col-span-1 lg:col-span-4 lg:row-span-1",
  "md:col-span-1 lg:col-span-6 lg:row-span-1",
  "md:col-span-1 lg:col-span-6 lg:row-span-1",
];

export default function CuratedExperiencesSection() {
  return (
    <section
      id="experiences"
      aria-label="Experience Odisha beyond destinations"
      className="bg-luminous-navy section-padding relative overflow-hidden text-white"
    >
      <div
        aria-hidden="true"
        className="glow-orb top-10 right-[6%] h-96 w-96 bg-[#F29E5C]/25"
      />
      <div
        aria-hidden="true"
        className="glow-orb bottom-0 left-[4%] h-80 w-80 bg-[#6FA9A2]/25"
      />

      <div className="container-tourism relative z-10">
        <SectionHeading
          eyebrow="Immersive Experiences"
          title="Experience Odisha Beyond Destinations."
          accent="Beyond Destinations."
          subtitle="Travel deeper than the landmarks—into living traditions, wild landscapes, artisan courtyards and flavours that linger long after the journey."
          actionLabel="All Experiences"
          actionHref="/experiences"
          theme="dark"
        />

        <StaggerGroup
          stagger={0.07}
          className="mt-11 grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2 lg:mt-16 lg:auto-rows-[210px] lg:grid-cols-12 xl:auto-rows-[232px]"
        >
          {EXPERIENCE_PANELS.map((panel, idx) => (
            <StaggerItem
              key={panel.number}
              y={32}
              className={`h-full ${PANEL_LAYOUT[idx] || "lg:col-span-4"}`}
            >
              <SpotlightCard className="h-full rounded-2xl" spotlightColor="rgba(252, 211, 77, 0.34)">
              <Link
                href={panel.href}
                data-cursor="Discover"
                className="group hover-glow relative flex h-full min-h-[310px] flex-col justify-end overflow-hidden rounded-2xl border border-white/15 bg-surface-dark p-5 text-white shadow-[0_26px_55px_-30px_rgba(0,0,0,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-bright sm:min-h-[340px] sm:p-7 lg:min-h-0"
              >
                <Image
                  src={panel.image}
                  alt={panel.title}
                  fill
                  sizes={
                    idx === 0
                      ? "(max-width: 1024px) 100vw, 58vw"
                      : idx >= 6
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 1024px) 100vw, 34vw"
                  }
                  style={{ objectPosition: panel.imagePosition || "center" }}
                  className="img-vivid object-cover transition-transform duration-[1250ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-[#071426]/86 via-[#071426]/32 to-transparent transition-opacity duration-500 group-hover:from-[#071426]/90"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(75% 65% at 20% 100%, rgba(240,154,86,0.36), transparent 70%)",
                  }}
                />

                <div className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
                  <span className="glass-pill inline-flex items-center gap-2.5 px-3 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.2em] text-brand-gold-bright">
                    <span>{panel.number}</span>
                    <span className="h-px w-6 bg-brand-gold-bright/70" aria-hidden="true" />
                  </span>
                  <h3
                    className={`mt-3 font-serif font-medium leading-[1.06] tracking-[-0.012em] text-white ${
                      idx === 0
                        ? "text-3xl sm:text-4xl lg:text-[3rem]"
                        : "text-2xl sm:text-[1.85rem]"
                    }`}
                  >
                    {panel.title}
                  </h3>
                  <p
                    className={`mt-2 max-w-md text-[13px] leading-relaxed text-white/80 ${
                      idx === 0 ? "sm:text-sm" : "line-clamp-2"
                    }`}
                  >
                    {panel.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-300 group-hover:border-brand-gold-bright/80 group-hover:bg-gradient-to-r group-hover:from-[#FCD34D] group-hover:to-[#E85D22] group-hover:text-[#0F172A]">
                    <span>Explore</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
