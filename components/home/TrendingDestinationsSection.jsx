"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import { DESTINATIONS } from "@/data/destinations";
import SectionHeading from "@/components/ui/SectionHeading";
import { SlideReveal } from "@/components/ui/MotionPrimitives";

const emptySubscribe = () => () => {};

function EditorialShowcaseCard({ destination, tall = false }) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className={`group relative block w-full overflow-hidden rounded-sm border border-border-warm bg-surface-dark shadow-sm ${
        tall ? "aspect-[4/5] sm:aspect-[3/4]" : "aspect-[4/5]"
      }`}
    >
      <Image
        src={destination.heroImage}
        alt={`${destination.name} in ${destination.district}`}
        fill
        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 32vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
      />
      <div className="overlay-editorial-bottom absolute inset-0" />

      {/* Top Metadata Bar */}
      <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
        <span className="glass-surface-dark rounded-sm border border-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-background">
          {destination.category}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/25 bg-black/30 text-background backdrop-blur-xs transition-colors group-hover:border-brand-primary group-hover:bg-brand-primary">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Overlaid Editorial Title & Location Metadata */}
      <div className="absolute right-0 bottom-0 left-0 space-y-2 p-6 text-background">
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-brand-ochre">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {destination.district}
          </span>
          <span className="text-white/40">•</span>
          <span className="inline-flex items-center gap-1 text-background/85">
            <Calendar className="h-3 w-3 text-brand-ochre" />
            {destination.bestTime}
          </span>
        </div>

        <h3 className="font-serif text-2xl font-semibold leading-tight text-background transition-colors group-hover:text-brand-ochre sm:text-[1.75rem]">
          {destination.name}
        </h3>

        <p className="line-clamp-2 text-xs leading-relaxed text-background/80 sm:text-sm">
          {destination.tagline}
        </p>
      </div>
    </Link>
  );
}

export default function TrendingDestinationsSection() {
  const swiperRef = useRef(null);
  const trendingDestinations = DESTINATIONS.filter((d) => d.trending);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <section className="section-padding border-y border-border-warm bg-surface-warm">
      <div className="container-tourism space-y-10">
        <SlideReveal from="left">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Traveler Favorites"
              title="Trending Destinations"
              subtitle="Image-led seasonal highlights, coastal heritage drives, and wildlife corridors drawing travelers now."
            />

            <div className="flex items-center gap-2.5 self-start md:self-auto">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Scroll trending destinations left"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-border-warm bg-background text-foreground transition-all duration-300 hover:-translate-x-0.5 hover:border-brand-primary hover:text-brand-primary cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Scroll trending destinations right"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-border-warm bg-background text-foreground transition-all duration-300 hover:translate-x-0.5 hover:border-brand-primary hover:text-brand-primary cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </SlideReveal>

        {isClient ? (
          <Swiper
            modules={[Navigation]}
            spaceBetween={22}
            slidesPerView={1.15}
            speed={700}
            grabCursor
            breakpoints={{
              640: { slidesPerView: 2.1, spaceBetween: 22 },
              1024: { slidesPerView: 3.15, spaceBetween: 26 },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            
          >
            {trendingDestinations.map((dest, idx) => (
              <SwiperSlide key={dest.slug} className="!h-auto">
                <SlideReveal from={idx % 2 === 0 ? "left" : "right"} delay={idx * 0.06} className="h-full">
                  <EditorialShowcaseCard destination={dest} tall={idx % 2 === 0} />
                </SlideReveal>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trendingDestinations.slice(0, 3).map((dest, idx) => (
              <EditorialShowcaseCard
                key={dest.slug}
                destination={dest}
                tall={idx % 2 === 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
