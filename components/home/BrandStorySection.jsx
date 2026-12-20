import Image from "next/image";
import { BRAND_STORY, GENUINE_STATS } from "@/data/home";
import {
  ClipReveal,
  EditorialReveal,
  HeadingReveal,
  StaggerGroup,
  StaggerItem,
  StatCounter,
} from "@/components/ui/MotionPrimitives";
import TiltCard from "@/components/ui/TiltCard";

export default function BrandStorySection() {
  return (
    <section
      id="brand-story"
      aria-label="The beauty of Eastern India"
      className="bg-luminous-ivory section-padding relative overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="glow-orb top-16 -left-24 h-80 w-80 bg-brand-gold-bright/35"
      />
      <div
        aria-hidden="true"
        className="glow-orb right-0 bottom-0 h-80 w-80 bg-brand-teal-bright/20"
      />

      <div className="container-tourism relative z-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial heading */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/90 bg-white/75 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-primary-dark shadow-[0_12px_28px_-18px_rgba(201,113,75,0.55)] backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-gold"
              />
              <span>{BRAND_STORY.eyebrow}</span>
            </div>

            <HeadingReveal
              as="h2"
              text={BRAND_STORY.heading}
              className="mt-6 font-serif text-[clamp(2.55rem,1.95rem+2.75vw,4.35rem)] font-medium leading-[1.04] tracking-[-0.022em] text-foreground"
            />

            <div
              className="mt-8 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#F5B45F] via-[#E28752] to-brand-teal"
              aria-hidden="true"
            />

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-muted">
              Curated journeys across thirty districts—from the sacred shoreline
              of the Bay of Bengal to the forested ridges of the Eastern Ghats.
            </p>
          </div>

          {/* Right introduction + supporting image */}
          <div className="lg:col-span-6 lg:col-start-7">
            <EditorialReveal className="space-y-5">
              <p className="font-serif text-[1.55rem] font-normal leading-[1.38] text-foreground sm:text-[1.85rem]">
                {BRAND_STORY.lead}
              </p>
              <p className="text-[15px] leading-relaxed text-ink-muted sm:text-base">
                {BRAND_STORY.body}
              </p>
            </EditorialReveal>

            <ClipReveal variant="up" delay={0.12} className="mt-9 lg:mt-11">
              <TiltCard className="rounded-3xl" maxTilt={2.4}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/60 shadow-[0_32px_70px_-34px_rgba(21,43,60,0.55)]">
                <Image
                  src={BRAND_STORY.image}
                  alt={BRAND_STORY.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="img-vivid object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#04101A]/80 via-[#04101A]/25 to-transparent"
                />
                <span className="glass-pill absolute bottom-4 left-4 px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white">
                  {BRAND_STORY.imageCaptionLeft}
                </span>
                <span className="absolute right-4 bottom-4 rounded-full bg-gradient-to-r from-[#F7B660] to-[#DA784E] px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#102433] shadow-[0_12px_26px_-12px_rgba(240,154,86,0.8)]">
                  {BRAND_STORY.imageCaptionRight}
                </span>
              </div>
              </TiltCard>
            </ClipReveal>
          </div>
        </div>

        {/* Genuine state statistics */}
        <StaggerGroup
          stagger={0.08}
          className="mt-16 grid grid-cols-2 gap-4 lg:mt-24 lg:grid-cols-4 lg:gap-5"
        >
          {GENUINE_STATS.map((stat) => (
            <StaggerItem key={stat.label} y={22}>
              <div className="hover-glow h-full rounded-2xl border border-white/80 bg-white/65 p-5 shadow-[0_18px_44px_-30px_rgba(21,43,60,0.45)] backdrop-blur-xl sm:p-6">
                <p className="text-terracotta-gradient font-serif text-4xl font-medium leading-none tracking-tight sm:text-5xl">
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                  {stat.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
