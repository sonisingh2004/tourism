"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import Button from "@/components/ui/Button";
import { HeadingReveal } from "@/components/ui/MotionPrimitives";
import useGsapScope from "@/components/ui/useGsapScope";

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

const EASE = [0.22, 1, 0.36, 1];

export default function HeroSlider() {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduced ? "0%" : "5%"]
  );

  useGsapScope(sectionRef, (scope) => {
    gsap.to(copyRef.current, {
      yPercent: -14,
      opacity: 0.18,
      ease: "none",
      scrollTrigger: {
        trigger: scope,
        start: "top top",
        end: "62% top",
        scrub: true,
      },
    });
  });

  const attachVideoRef = useCallback((node) => {
    videoRef.current = node;
    if (!node) return;
    if (node.readyState >= 2) {
      node.style.opacity = "1";
    }
  }, []);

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
      ref={sectionRef}
      aria-label="Experience Odisha Hero Video Banner"
      className="relative h-[100svh] min-h-[580px] w-full overflow-hidden bg-surface-dark sm:h-[100dvh] sm:min-h-[640px]"
    >
      {/* Full-Screen Live-Action Video Background */}
      <div className="absolute inset-0 overflow-hidden bg-surface-dark">
        <motion.div
          className="absolute inset-x-0"
          style={{
            ...(reduced ? {} : { y: mediaY }),
            top: "-10%",
            bottom: "-10%",
          }}
        >
          <video
            ref={attachVideoRef}
            src="/videos/odisha-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={(event) => {
              event.currentTarget.style.opacity = "1";
            }}
            onCanPlay={(event) => {
              event.currentTarget.style.opacity = "1";
            }}
            className="animate-kenburns h-full w-full object-cover opacity-0 transition-opacity duration-700 ease-out"
          />
        </motion.div>
      </div>

      {/* Readability scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-black/58 via-black/22 via-45% to-transparent sm:w-4/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/62 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/35 to-transparent"
      />

      {/* Editorial content */}
      <div
        ref={copyRef}
        className="container-tourism relative z-10 flex h-full flex-col justify-end pt-24 pb-20 sm:justify-center sm:pt-28 sm:pb-20"
      >
        <div className="max-w-3xl space-y-5 text-background sm:space-y-6">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-ochre"
          >
            <span className="h-px w-8 bg-brand-ochre/85" aria-hidden="true" />
            <span>India&apos;s Best Kept Secret</span>
          </motion.div>

          <HeadingReveal
            as="h1"
            trigger="mount"
            text="Experience Odisha"
            delay={0.25}
            stagger={0.11}
            className="font-serif text-[2.85rem] font-semibold leading-[1.02] tracking-tight text-background drop-shadow-sm sm:text-6xl lg:text-[4.75rem]"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentChapter.id}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="space-y-6"
            >
              <div className="min-h-[82px] space-y-2 sm:min-h-[90px] sm:space-y-2.5">
                <motion.p
                  initial={reduced ? false : { clipPath: "inset(-30% 100% -30% -10%)" }}
                  animate={{ clipPath: "inset(-30% -10% -30% -10%)" }}
                  transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
                  className="font-serif text-2xl font-medium italic tracking-wide text-brand-ochre sm:text-3xl lg:text-[2.1rem]"
                >
                  {currentChapter.line1}{" "}
                  <span className="font-semibold not-italic text-background">
                    {currentChapter.line2}
                  </span>
                </motion.p>
                <p className="max-w-xl text-sm leading-relaxed text-background/86 sm:text-base lg:text-lg">
                  {currentChapter.caption}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Button href="/destinations" variant="primary" size="lg">
                  <span>Explore Destinations</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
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

      {/* Bottom controls */}
      <div className="container-tourism pointer-events-none absolute inset-x-0 bottom-7 z-20 flex items-end justify-between gap-4">
        <div
          className="pointer-events-auto flex items-end gap-3"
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
                  className={`hidden text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 sm:block ${
                    active
                      ? "text-brand-ochre"
                      : "text-background/55 group-hover:text-background/85"
                  }`}
                >
                  0{idx + 1} · {ch.line1} {ch.line2}
                </span>
                <span className="relative block h-[2px] w-11 overflow-hidden rounded-full bg-background/28 sm:w-28">
                  {active ? (
                    <motion.span
                      key={`${ch.id}-${isPaused ? "paused" : "running"}-${chapterIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: isPaused ? 9999 : CHAPTER_DURATION_MS / 1000,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "left center" }}
                      className="absolute inset-0 bg-brand-ochre"
                    />
                  ) : idx < chapterIndex ? (
                    <span className="absolute inset-0 bg-brand-ochre/45" />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        <div className="pointer-events-auto flex items-center gap-5">
          <a
            href="#upcoming-events"
            aria-label="Scroll to Upcoming Events"
            className="group hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-background/75 transition-colors hover:text-brand-ochre md:inline-flex"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-gentle-float" />
          </a>

          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPaused ? "Play hero video" : "Pause hero video"}
            className="glass-surface-dark flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-background transition-all duration-300 hover:border-brand-ochre hover:text-brand-ochre cursor-pointer"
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
