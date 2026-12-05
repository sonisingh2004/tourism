"use client";

import { useRef, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import { DESTINATIONS } from "@/data/destinations";
import SectionHeading from "@/components/ui/SectionHeading";
import DestinationCard from "@/components/cards/DestinationCard";

const emptySubscribe = () => () => {};

export default function TrendingDestinationsSection() {
  const swiperRef = useRef(null);
  const trendingDestinations = DESTINATIONS.filter((d) => d.trending);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <section className="section-padding border-y border-border-warm bg-surface-sand/60">
      <div className="container-tourism space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Traveler Favorites"
            title="Trending Destinations"
            subtitle="Seasonal icons, coastal drives, and wildlife sanctuaries drawing explorers right now."
          />

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Scroll trending destinations left"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-border-warm bg-white text-foreground transition-colors hover:border-brand-primary hover:text-brand-primary cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Scroll trending destinations right"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-border-warm bg-white text-foreground transition-colors hover:border-brand-primary hover:text-brand-primary cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {isClient ? (
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={1.15}
            breakpoints={{
              640: { slidesPerView: 2.1, spaceBetween: 20 },
              1024: { slidesPerView: 3.15, spaceBetween: 24 },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
          >
            {trendingDestinations.map((dest) => (
              <SwiperSlide key={dest.slug} className="!h-auto">
                <DestinationCard destination={dest} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trendingDestinations.slice(0, 3).map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
