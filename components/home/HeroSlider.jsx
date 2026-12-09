"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "@/components/ui/Button";

const emptySubscribe = () => () => {};
const CHAPTER_DURATION_MS = 5200;

const HERO_CHAPTERS = [
  {
    id: "history",
    eyebrow: "Sacred Kalinga Heritage",
    line1: "Walk",
    line2: "Into History",
    caption:
      "Monumental 13th-century Kalinga stone temples, Buddhist stupas, and timeless heritage corridors.",
    ctaLabel: "Explore Heritage",
    ctaHref: "/discover/heritage-and-architecture",
  },
  {
    id: "nature",
    eyebrow: "Untamed Biospheres & Lagoons",
    line1: "Breathe",
    line2: "In Nature",
    caption:
      "Asia's largest brackish lagoon at Chilika, emerald mangrove deltas, and towering forest waterfalls.",
    ctaLabel: "Wildlife & Nature",
    ctaHref: "/discover/wildlife-and-nature",
  },
  {
    id: "soul",
    eyebrow: "Living Crafts & Coastlines",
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
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setChapterIndex((prev) => (prev + 1) % HERO_CHAPTERS.length);
    }, CHAPTER_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused, chapterIndex]);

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
      className="relative h-[100svh] min-h-[580px] w-full overflow-hidden bg-surface-dark sm:h-[100dvh] sm:min-h-[640px]"
    >
      {/* Full-Screen Live-Action Video Background (Native 1:1 Crisp Playback) */}
      <div className="absolute inset-0">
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
            className="h-full w-full object-cover"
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
      </div>

      {/* Minimal Neutral Readability Scrims (Keeps Video Crisp & True-to-Color) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-black/55 via-black/20 via-45% to-transparent sm:w-4/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent"
      />

      {/* Editorial Typography & Staggered Content */}
      <div className="container-tourism relative z-10 flex h-full flex-col justify-end pt-24 pb-20 sm:justify-center sm:pt-28 sm:pb-20">
        <div className="max-w-3xl space-y-5 text-background sm:space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-ochre"
          >
            <span className="h-px w-8 bg-brand-ochre/85" aria-hidden="true" />
            <span>India&apos;s Best Kept Secret</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[2.85rem] font-semibold leading-[1.02] tracking-tight text-background drop-shadow-sm sm:text-6xl lg:text-[4.75rem]"
          >
            Experience Odisha
          </motion.h1>

          {/* Synchronized Poetic Chapter Subtitle & CTA */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentChapter.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="min-h-[82px] space-y-2 sm:min-h-[90px] sm:space-y-2.5">
                <p className="font-serif text-2xl font-medium italic tracking-wide text-brand-ochre sm:text-3xl lg:text-[2.1rem]">
                  {currentChapter.line1}{" "}
                  <span className="not-italic font-semibold text-background">
                    {currentChapter.line2}
                  </span>
                </p>
                <p className="max-w-xl text-sm leading-relaxed text-background/85 sm:text-base lg:text-lg">
                  {currentChapter.caption}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Button href="/destinations" variant="primary" size="lg">
                  <span>Explore Destinations</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  href={currentChapter.ctaHref}
                  variant="outlineLight"
                  size="lg"
                >
                  <span>{currentChapter.ctaLabel}</span>
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Minimal Bottom Bar: Progress Indicators, Scroll Prompt, Ambient Video Toggle */}
      <div className="container-tourism pointer-events-none absolute inset-x-0 bottom-7 z-20 flex items-center justify-between gap-4">
        {/* Animated Progress-Style Chapter Indicators */}
        <div
          className="pointer-events-auto flex items-center gap-3"
          role="tablist"
          aria-label="Hero chapters"
        >
          {HERO_CHAPTERS.map((ch, idx) => {
            const active = idx === chapterIndex;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`${ch.line1} ${ch.line2}`}
                onClick={() => setChapterIndex(idx)}
                className="group flex flex-col gap-1.5 text-left cursor-pointer"
              >
                <span
                  className={`hidden text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors sm:block ${
                    active
                      ? "text-brand-ochre"
                      : "text-background/55 group-hover:text-background/85"
                  }`}
                >
                  0{idx + 1} · {ch.line1} {ch.line2}
                </span>
                <span className="relative block h-[2px] w-11 overflow-hidden rounded-full bg-background/30 sm:w-28">
                  {active ? (
                    <motion.span
                      key={`${ch.id}-${isPaused ? "paused" : "running"}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPaused ? 0.45 : 1 }}
                      transition={{
                        duration: isPaused ? 0.3 : CHAPTER_DURATION_MS / 1000,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "left center" }}
                      className="absolute inset-0 bg-brand-ochre"
                    />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        {/* Center / Right Scroll Cue + Video Toggle */}
        <div className="pointer-events-auto flex items-center gap-5">
          <a
            href="#upcoming-events"
            aria-label="Scroll to Upcoming Events"
            className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-background/75 transition-colors hover:text-brand-ochre md:inline-flex"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPaused ? "Play hero video" : "Pause hero video"}
            className="glass-surface-dark flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-background transition-colors hover:border-brand-ochre hover:text-brand-ochre cursor-pointer"
          >
            {isPaused ? (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
