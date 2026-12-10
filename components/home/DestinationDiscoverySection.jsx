import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DISCOVERY_FEATURED_BLOCKS } from "@/data/home";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltPhotoFrame from "@/components/ui/TiltPhotoFrame";
import { ParallaxMedia, SlideReveal } from "@/components/ui/MotionPrimitives";

export default function DestinationDiscoverySection() {
  const [primaryBlock, secondBlock, thirdBlock, fourthBlock] =
    DISCOVERY_FEATURED_BLOCKS;

  return (
    <section className="section-padding bg-background">
      <div className="container-tourism space-y-11">
        <SlideReveal from="left">
          <SectionHeading
            eyebrow="Discover Odisha"
            title="Landscapes Carved by Time & Coastline"
            subtitle="From soaring Kalinga temple spires and mangrove creeks to living handloom clusters and pine ridges."
            actionLabel="Explore All Themes"
            actionHref="/destinations"
          />
        </SlideReveal>

        {/* Editorial Asymmetric Mosaic */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Tall Feature */}
          <SlideReveal from="left" className="rounded-sm lg:col-span-5">
            <TiltPhotoFrame
              maxTilt={3.2}
              className="h-full overflow-hidden rounded-sm border border-border-warm shadow-sm"
            >
              <Link
                href={primaryBlock.href}
                className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-sm lg:min-h-[540px]"
              >
                <ParallaxMedia className="absolute inset-0" strength={6}>
                  <Image
                    src={primaryBlock.image}
                    alt={primaryBlock.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </ParallaxMedia>
                <div className="overlay-editorial-bottom absolute inset-0" />
                <div className="glass-surface-dark tilt-depth-layer relative z-10 m-4 space-y-2 rounded-sm border border-white/18 p-5 text-background sm:m-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ochre">
                      {primaryBlock.tag} · {primaryBlock.count}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-white/15 transition-colors group-hover:bg-brand-primary">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold leading-snug sm:text-3xl">
                    {primaryBlock.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-background/85">
                    {primaryBlock.description}
                  </p>
                </div>
              </Link>
            </TiltPhotoFrame>
          </SlideReveal>

          {/* Right Staggered Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {/* Wide Top Card */}
            <SlideReveal from="right" delay={0.1} className="rounded-sm sm:col-span-2">
              <TiltPhotoFrame
                maxTilt={2.8}
                className="overflow-hidden rounded-sm border border-border-warm shadow-sm"
              >
                <Link
                  href={secondBlock.href}
                  className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-sm"
                >
                  <ParallaxMedia className="absolute inset-0" strength={5}>
                    <Image
                      src={secondBlock.image}
                      alt={secondBlock.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </ParallaxMedia>
                  <div className="overlay-editorial-bottom absolute inset-0" />
                  <div className="glass-surface-dark tilt-depth-layer relative z-10 m-4 flex items-end justify-between gap-4 rounded-sm border border-white/18 p-5 text-background">
                    <div className="max-w-lg space-y-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ochre">
                        {secondBlock.tag} · {secondBlock.count}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold">
                        {secondBlock.title}
                      </h3>
                      <p className="text-sm text-background/85">
                        {secondBlock.description}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-white/15 transition-colors group-hover:bg-brand-primary">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </TiltPhotoFrame>
            </SlideReveal>

            {/* Bottom Two Cards */}
            {[thirdBlock, fourthBlock].map((block, idx) => (
              <SlideReveal
                key={block.id}
                from={idx === 0 ? "left" : "right"}
                delay={0.2 + idx * 0.12}
                className="rounded-sm"
              >
                <TiltPhotoFrame
                  maxTilt={3.6}
                  className="overflow-hidden rounded-sm border border-border-warm shadow-sm"
                >
                  <Link
                    href={block.href}
                    className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-sm"
                  >
                    <Image
                      src={block.image}
                      alt={block.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 28vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="overlay-editorial-bottom absolute inset-0" />
                    <div className="glass-surface-dark tilt-depth-layer relative z-10 m-3.5 space-y-1.5 rounded-sm border border-white/18 p-4 text-background">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ochre">
                          {block.tag}
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-white/15 transition-colors group-hover:bg-brand-primary">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold leading-snug">
                        {block.title}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-background/85">
                        {block.description}
                      </p>
                    </div>
                  </Link>
                </TiltPhotoFrame>
              </SlideReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
