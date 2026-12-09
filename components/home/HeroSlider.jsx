"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "@/components/ui/Button";

const emptySubscribe = () => () => {};

const HERO_CHAPTERS = [
  {
    id: "history",
    line1: "Walk",
    line2: "Into History",
    caption:
      "Monumental 13th-century Kalinga stone temples, Buddhist stupas, and timeless heritage corridors.",
    ctaLabel: "Explore Heritage",
    ctaHref: "/discover/heritage-and-architecture",
  },
  {
    id: "nature",
    line1: "Breathe",
    line2: "In Nature",
    caption:
      "Asia's largest brackish lagoon at Chilika, emerald mangrove deltas, and towering forest waterfalls.",
    ctaLabel: "Wildlife & Nature",
    ctaHref: "/discover/wildlife-and-nature",
  },
  {
    id: "soul",
    line1: "Feel",
    line2: "The Soul",
    caption:
      "Blue Flag golden dawns along the Bay of Bengal, classical Odissi rhythms, and living craft villages.",
    ctaLabel: "Explore Experiences",
    ctaHref: "/experiences",
  },
];

export default function HeroSlider() {
  const videoRef = useRef(null);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setChapterIndex((prev) => (prev + 1) % HERO_CHAPTERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentChapter = HERO_CHAPTERS[chapterIndex] || HERO_CHAPTERS[0];

  const togglePlayPause = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPaused(false);
    } else {
      el.pause();
      setIsPaused(true);
    }
  };

  return (
    <section
      aria-label="Experience Odisha Hero Video Banner"
      className="relative h-[92vh] min-h-[620px] max-h-[940px] w-full overflow-hidden bg-surface-dark"
    >
      {/* Full-Screen Live-Action Video Background */}
      {isClient ? (
        <video
          ref={videoRef}
          src="/videos/odisha-hero.mp4"
          poster="/images/hero-sun-temple.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <Image
          src="/images/hero-sun-temple.jpg"
          alt="Experience Odisha"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}

      {/* Subtle Editorial Scrims */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/35" />

      {/* Clean Hero Editorial Content */}
      <div className="container-tourism relative z-10 flex h-full flex-col justify-end pt-28 pb-20 sm:justify-center sm:pb-16">
        <div className="max-w-2xl space-y-5 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-ochre">
            India&apos;s Best Kept Secret
          </p>

          <h1 className="font-serif text-4xl font-bold leading-[1.04] tracking-tight text-white drop-shadow-sm sm:text-6xl lg:text-7xl">
            Experience Odisha
          </h1>

          <div className="min-h-[96px] sm:min-h-[88px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentChapter.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="space-y-2"
              >
                <p className="font-serif text-2xl font-medium tracking-wide text-brand-ochre sm:text-3xl">
                  {currentChapter.line1}{" "}
                  <span className="text-white">{currentChapter.line2}</span>
                </p>
                <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                  {currentChapter.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button href="/destinations" variant="primary" size="lg">
              <span>Explore Destinations</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={currentChapter.ctaHref} variant="outlineLight" size="lg">
              <span>{currentChapter.ctaLabel}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Minimal Subtle Bottom Scroll Cue & Ambient Video Toggle */}
      <div className="container-tourism pointer-events-none absolute inset-x-0 bottom-6 z-20 flex items-center justify-between">
        {/* Subtle Dot Progress */}
        <div className="pointer-events-auto flex items-center gap-2">
          {HERO_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChapterIndex(idx)}
              aria-label={`${ch.line1} ${ch.line2}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === chapterIndex
                  ? "w-7 bg-brand-ochre"
                  : "w-2 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>

        {/* Center Scroll Prompt */}
        <a
          href="#upcoming-events"
          aria-label="Scroll to Upcoming Events"
          className="pointer-events-auto hidden items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-white sm:inline-flex"
        >
          <span>Discover More</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>

        {/* Clean Minimal Video Pause/Play Toggle */}
        <button
          type="button"
          onClick={togglePlayPause}
          aria-label={isPaused ? "Play hero video" : "Pause hero video"}
          className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white/90 backdrop-blur-xs transition-colors hover:border-white hover:bg-black/50 cursor-pointer"
        >
          {isPaused ? (
            <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
          ) : (
            <Pause className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </section>
  );
}
