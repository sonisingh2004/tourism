"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { HERO_SLIDES } from "@/data/home";
import Button from "@/components/ui/Button";

const emptySubscribe = () => () => {};

function HeroSlideContent({ slide, priority = false }) {
  return (
    <>
      <Image
        src={slide.image}
        alt={slide.title}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />

      <div className="container-tourism relative z-10 flex h-full flex-col justify-end pt-28 pb-20 sm:justify-center sm:pb-16">
        <div className="max-w-2xl space-y-5 text-white">
          <div className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-black/35 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ochre backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5" />
            <span>{slide.eyebrow}</span>
          </div>

          <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {slide.title}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {slide.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button href={slide.ctaPrimary.href} variant="primary" size="lg">
              <span>{slide.ctaPrimary.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href={slide.ctaSecondary.href}
              variant="outlineLight"
              size="lg"
            >
              <span>{slide.ctaSecondary.label}</span>
            </Button>
          </div>

          <p className="pt-1 text-xs font-medium tracking-wide text-white/75">
            Featured Location: <span className="text-white">{slide.location}</span>
          </p>
        </div>
      </div>
    </>
  );
}

export default function HeroSlider() {
  const swiperRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <section
      aria-label="Featured Destinations Hero"
      className="relative h-[88vh] min-h-[600px] max-h-[920px] w-full overflow-hidden bg-surface-dark"
    >
      {isClient ? (
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          speed={900}
          loop={true}
          autoplay={{ delay: 5800, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
          className="tourism-swiper h-full w-full"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <SwiperSlide key={slide.id} className="relative h-full w-full">
              <HeroSlideContent slide={slide} priority={idx === 0} />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className="relative h-full w-full">
          <HeroSlideContent slide={HERO_SLIDES[0]} priority />
        </div>
      )}

      {/* Desktop Slide Navigation Controls */}
      <div className="container-tourism pointer-events-none absolute inset-x-0 bottom-7 z-20 hidden items-center justify-end gap-3 sm:flex">
        <span className="pointer-events-auto mr-2 font-mono text-xs font-semibold tracking-wider text-white/85">
          0{activeSlide + 1} / 0{HERO_SLIDES.length}
        </span>
        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Previous hero slide"
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-sm border border-white/35 bg-black/45 text-white backdrop-blur-xs transition-colors hover:bg-brand-primary cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Next hero slide"
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-sm border border-white/35 bg-black/45 text-white backdrop-blur-xs transition-colors hover:bg-brand-primary cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
