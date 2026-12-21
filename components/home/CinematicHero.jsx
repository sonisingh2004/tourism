"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
  Sparkles,
  Star,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { HERO_CONTENT } from "@/data/home";
import Magnet from "@/components/ui/Magnet";
import LeafFall from "@/components/ui/LeafFall";

const HERO_SCENES = [
  {
    slug: "konark-sun-temple",
    src: "/images/hero-sun-temple.jpg",
    name: "Konark Sun Temple",
    category: "UNESCO Heritage",
    meta: "Oct – Mar",
    rating: "4.9",
    note: "13th-century stone chariot",
    label: "Konark Sun Temple, Odisha",
  },
  {
    slug: "puri-golden-beach-jagannath",
    src: "/images/coastal-beach-sunrise.jpg",
    name: "Puri Golden Beach",
    category: "Sacred Coast",
    meta: "Blue Flag Beach",
    rating: "4.8",
    note: "Jagannath Temple & sunrise shores",
    label: "Puri Golden Beach, Odisha",
  },
  {
    slug: "chilika-lake",
    src: "/images/lagoon-chilika.jpg",
    name: "Chilika Lagoon",
    category: "Lagoon & Wetlands",
    meta: "Nov – Feb",
    rating: "4.9",
    note: "Dolphins & winter migratory birds",
    label: "Chilika Lagoon, Odisha",
  },
  {
    slug: "bhitarkanika-national-park",
    src: "/images/wildlife-mangrove.jpg",
    name: "Bhitarkanika",
    category: "Mangrove Wilderness",
    meta: "Oct – Mar",
    rating: "4.8",
    note: "Emerald tidal mangrove creeks",
    label: "Bhitarkanika Mangroves, Odisha",
  },
  {
    slug: "daringbadi-hill-station",
    src: "/images/hill-station-tribal.jpg",
    name: "Daringbadi",
    category: "Highland Retreat",
    meta: "Oct – Feb",
    rating: "4.7",
    note: "Pine ridges & misty valleys",
    label: "Eastern Ghats & Daringbadi, Odisha",
  },
];

const SLIDE_DURATION_MS = 5500;
const EASE = [0.22, 1, 0.36, 1];

function Word({ children, delay, reduced, italic = false }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
      <motion.span
        initial={
          reduced
            ? false
            : { y: "112%", opacity: 0.25, filter: "blur(12px)" }
        }
        animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.05, delay, ease: EASE }}
        className={`inline-block ${
          italic
            ? "text-sunrise-gradient font-light italic drop-shadow-[0_4px_24px_rgba(240,154,86,0.35)]"
            : ""
        }`}
      >
        {children}
      </motion.span>
    </span>
  );
}

function getArcOffset(index, activeIndex, total) {
  let diff = (index - activeIndex + total) % total;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  return diff;
}

function getArcTransform(offset) {
  if (offset === 0) {
    return {
      x: 0,
      y: 0,
      scale: 1,
      rotateY: 0,
      rotateZ: 0,
      opacity: 1,
      zIndex: 30,
    };
  }

  const sign = offset < 0 ? -1 : 1;
  const abs = Math.abs(offset);

  if (abs === 1) {
    return {
      x: sign * 124,
      y: 22,
      scale: 0.83,
      rotateY: -sign * 18,
      rotateZ: sign * 5,
      opacity: 0.86,
      zIndex: 20,
    };
  }

  return {
    x: sign * 205,
    y: 44,
    scale: 0.66,
    rotateY: -sign * 28,
    rotateZ: sign * 9,
    opacity: 0,
    zIndex: 10,
  };
}

export default function CinematicHero() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);
  /*
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  */

  const stepScene = useCallback((delta) => {
    setSceneIndex(
      (prev) => (prev + delta + HERO_SCENES.length) % HERO_SCENES.length
    );
  }, []);

  useEffect(() => {
    if (isPaused || isCarouselHovered || reduced) return undefined;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, isCarouselHovered, reduced]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduced ? "0%" : "12%"]
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0px", reduced ? "0px" : "-44px"]
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.82],
    [1, reduced ? 1 : 0]
  );

  const togglePlayPause = () => {
    setIsPaused((prev) => !prev);
  };

  const activeScene = HERO_SCENES[sceneIndex] || HERO_SCENES[0];
  const [firstLine, secondLine] = HERO_CONTENT.headingLines;

  return (
    <section
      ref={sectionRef}
      aria-label="Discover the soul of Odisha"
      className="relative h-[100svh] min-h-[660px] w-full overflow-hidden bg-brand-secondary-dark text-background"
    >
      {/* Full-bleed Odisha photography showcase synced to circular carousel */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { y: mediaY }}
        className="absolute inset-x-0 -top-[6%] -bottom-[6%]"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={activeScene.src}
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: isPaused ? 1.02 : 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{
              opacity: { duration: reduced ? 0 : 0.85, ease: EASE },
              scale: { duration: reduced ? 0 : 6.2, ease: EASE },
            }}
            className="absolute inset-0"
          >
            <Image
              src={activeScene.src}
              alt={activeScene.label}
              fill
              priority={sceneIndex === 0}
              sizes="100vw"
              className="img-vivid object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/*
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={HERO_CONTENT.video}
            poster={HERO_CONTENT.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            onCanPlay={(event) => {
              event.currentTarget.play().catch(() => {});
            }}
            onPlay={() => setIsPaused(false)}
            onPause={() => setIsPaused(true)}
            onError={() => setVideoFailed(true)}
            className="animate-hero-pullback img-vivid absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : null}
        */}
      </motion.div>

      {/* Sunlit readability scrims + localized left text protection */}
      <div
        aria-hidden="true"
        className="glow-orb animate-glow-pulse top-[6%] right-[6%] h-[28rem] w-[28rem] bg-[#FF8A3D]/35 mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="glow-orb bottom-[-6%] left-[22%] h-[22rem] w-[22rem] bg-[#2DD4BF]/24 mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#071426]/74 via-[#071426]/32 via-50% to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 66% at 24% 52%, rgba(7, 20, 38, 0.56), transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#071426]/78 via-[#071426]/24 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#071426]/42 to-transparent"
      />

      <LeafFall count={4} className="z-[5] opacity-70" />

      {/* Balanced 12-Column Editorial Hero Stage */}
      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="container-tourism relative z-10 flex h-full items-end pb-24 pt-28 lg:items-center lg:pb-20 lg:pt-28"
      >
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6 xl:gap-10">
          {/* Left: Wide Editorial Headline & CTAs */}
          <div className="max-w-3xl lg:col-span-7">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="inline-flex items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.26em] text-brand-gold-bright sm:text-[11px]"
            >
              <span className="h-px w-8 bg-brand-gold-bright/85" aria-hidden="true" />
              <span className="rb-shiny-text rb-shiny-gold">{HERO_CONTENT.eyebrow}</span>
            </motion.p>

            <h1
              aria-label={HERO_CONTENT.headingPlain}
              className="mt-4 font-serif text-[clamp(2.65rem,1.5rem+4.25vw,5.25rem)] font-medium leading-[1.02] tracking-[-0.022em] text-background drop-shadow-[0_2px_18px_rgba(0,0,0,0.3)] sm:mt-5"
            >
              <span aria-hidden="true" className="block">
                {firstLine.map((word, idx) => (
                  <span key={`${word}-${idx}`}>
                    <Word delay={0.16 + idx * 0.07} reduced={reduced}>
                      {word}
                    </Word>{" "}
                  </span>
                ))}
              </span>
              <span aria-hidden="true" className="block">
                {secondLine.map((word, idx) => {
                  const isAccent = word === "Untamed" || word === "Beauty.";
                  return (
                    <span key={`${word}-${idx}`}>
                      <Word
                        delay={0.16 + (firstLine.length + idx) * 0.07}
                        reduced={reduced}
                        italic={isAccent}
                      >
                        {word}
                      </Word>{" "}
                    </span>
                  );
                })}
              </span>
            </h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.56, ease: EASE }}
              className="mt-5 max-w-xl text-[15px] font-light leading-relaxed text-white/88 sm:mt-6 sm:text-lg"
            >
              {HERO_CONTENT.description}
            </motion.p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4">
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.68, ease: EASE }}
              >
                <Magnet strength={0.2} maxOffset={8}>
                  <Link
                    href={HERO_CONTENT.primaryCta.href}
                    className="rb-star-border glow-primary group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-white/50 bg-gradient-to-r from-[#FCD34D] via-[#FB923C] to-[#E85D22] px-7 py-3.5 text-sm font-bold text-[#0F172A] transition-all duration-300 hover:brightness-[1.06]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 -left-1/3 h-full w-1/3 -skew-x-12 bg-white/40 blur-md transition-transform duration-700 ease-out group-hover:translate-x-[440%]"
                    />
                    <span className="relative">{HERO_CONTENT.primaryCta.label}</span>
                    <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Magnet>
              </motion.div>

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.78, ease: EASE }}
              >
                <Magnet strength={0.16} maxOffset={7}>
                  <Link
                    href={HERO_CONTENT.secondaryCta.href}
                    className="group inline-flex items-center gap-2.5 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-brand-secondary"
                  >
                    <span>{HERO_CONTENT.secondaryCta.label}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Magnet>
              </motion.div>
            </div>
          </div>

          {/* Right: Interactive 3D Circular Arc Destination Carousel (Desktop lg+) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52, ease: EASE }}
            onMouseEnter={() => setIsCarouselHovered(true)}
            onMouseLeave={() => setIsCarouselHovered(false)}
            className="hidden flex-col items-center lg:col-span-5 lg:flex"
          >
            {/* Dark glass pill eyebrow so text stays crisp against any bright sky */}
            <div className="mb-3.5 flex w-full max-w-[330px] items-center justify-between gap-2">
              <span className="glass-dark inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-brand-gold-bright">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>Curated Destinations</span>
              </span>
              <span className="glass-dark rounded-full px-2.5 py-1 font-mono text-[9.5px] font-semibold tracking-wider text-white/85">
                0{sceneIndex + 1} / 0{HERO_SCENES.length}
              </span>
            </div>

            {/* 3D Curved Arc Deck */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (info.offset.x < -38) stepScene(1);
                else if (info.offset.x > 38) stepScene(-1);
              }}
              style={{ perspective: "1100px" }}
              aria-roledescription="carousel"
              aria-label="Odisha 3D circular destination showcase"
              className="relative flex h-[340px] w-full max-w-[380px] cursor-grab items-center justify-center active:cursor-grabbing xl:h-[365px] xl:max-w-[420px]"
            >
              {HERO_SCENES.map((item, idx) => {
                const offset = getArcOffset(idx, sceneIndex, HERO_SCENES.length);
                const arc = getArcTransform(offset);
                const isActive = offset === 0;
                const isWing = Math.abs(offset) === 1;

                return (
                  <motion.div
                    key={item.slug}
                    initial={false}
                    animate={{
                      x: arc.x,
                      y: arc.y,
                      scale: arc.scale,
                      rotateY: reduced ? 0 : arc.rotateY,
                      rotateZ: reduced ? 0 : arc.rotateZ,
                      opacity: arc.opacity,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 230,
                      damping: 26,
                      mass: 0.75,
                    }}
                    style={{
                      zIndex: arc.zIndex,
                      transformStyle: "preserve-3d",
                    }}
                    className={`absolute w-[236px] select-none xl:w-[258px] ${
                      !isActive && !isWing ? "pointer-events-none" : ""
                    }`}
                  >
                    <div
                      className={`overflow-hidden rounded-3xl border bg-[#071426]/78 p-2.5 text-white backdrop-blur-xl transition-all duration-300 ${
                        isActive
                          ? "border-brand-gold-bright/70 shadow-[0_32px_68px_-20px_rgba(0,0,0,0.85),0_0_32px_-12px_rgba(251,146,60,0.45)]"
                          : "border-white/20 shadow-[0_22px_45px_-20px_rgba(0,0,0,0.7)] hover:border-brand-gold-bright/50"
                      }`}
                    >
                      {isActive ? (
                        <Link
                          href={`/destinations/${item.slug}`}
                          draggable={false}
                          className="group block focus-visible:outline-2 focus-visible:outline-brand-gold-bright"
                        >
                          <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-surface-dark xl:h-48">
                            <Image
                              src={item.src}
                              alt={item.name}
                              fill
                              draggable={false}
                              sizes="260px"
                              className="img-vivid object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-[#071426]/78 via-transparent to-transparent"
                            />
                            <span className="absolute top-2.5 left-2.5 rounded-full border border-white/25 bg-[#071426]/55 px-2.5 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-brand-gold-bright backdrop-blur-md">
                              {item.category}
                            </span>
                            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FCD34D] to-[#E85D22] px-2 py-0.5 text-[8.5px] font-bold text-[#0F172A]">
                              <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                              {item.rating}
                            </span>
                          </div>

                          <div className="px-1.5 pt-3 pb-1">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-serif text-[1.4rem] font-medium leading-tight text-white transition-colors group-hover:text-brand-gold-bright">
                                {item.name}
                              </h3>
                              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FCD34D] to-[#E85D22] text-[#0F172A] shadow-sm transition-transform duration-300 group-hover:scale-105">
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </span>
                            </div>
                            <p className="mt-1 line-clamp-1 text-[11px] text-white/75">
                              {item.note}
                            </p>
                            <div className="mt-2.5 flex items-center justify-between border-t border-white/12 pt-2 text-[8.5px] font-semibold uppercase tracking-[0.14em]">
                              <span className="inline-flex items-center gap-1 text-brand-gold-bright">
                                <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
                                {item.meta}
                              </span>
                              <span className="text-white/75 group-hover:text-white">
                                Open Guide →
                              </span>
                            </div>
                          </div>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSceneIndex(idx)}
                          aria-label={`Focus ${item.name} on circular carousel`}
                          className="block w-full cursor-pointer text-left"
                        >
                          <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-surface-dark xl:h-48">
                            <Image
                              src={item.src}
                              alt={item.name}
                              fill
                              draggable={false}
                              sizes="220px"
                              className="object-cover brightness-90"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-[#071426]/85 via-[#071426]/20 to-transparent"
                            />
                          </div>
                          <div className="px-1.5 pt-3 pb-1">
                            <h3 className="truncate font-serif text-lg font-medium text-white/90">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 truncate text-[10px] text-white/60">
                              {item.category}
                            </p>
                            <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-brand-gold-bright">
                              <span>{item.meta}</span>
                              <span>Select</span>
                            </div>
                          </div>
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Circular Arc Step Controls */}
            <div className="mt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => stepScene(-1)}
                aria-label="Previous Odisha scene"
                className="glass-dark flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:border-brand-gold-bright/70 hover:text-brand-gold-bright"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="glass-dark rounded-full px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/75">
                Drag or Click Arc
              </span>
              <button
                type="button"
                onClick={() => stepScene(1)}
                aria-label="Next Odisha scene"
                className="glass-dark flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:border-brand-gold-bright/70 hover:text-brand-gold-bright"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom bar: active scene indicator, scroll cue, slideshow controls */}
      <div className="container-tourism pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 pb-6 sm:pb-8">
        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          className="pointer-events-auto inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/85"
        >
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold-bright opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-gold-bright" />
          </span>
          <span>{activeScene.label}</span>
        </motion.p>

        <motion.a
          href="#destinations"
          aria-label="Scroll to discover Odisha"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95, ease: EASE }}
          className="glass-pill pointer-events-auto group absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/85 transition-colors hover:border-brand-gold-bright/60 hover:text-brand-gold-bright sm:flex"
        >
          <span>Scroll to Discover</span>
          <ArrowDown className="h-3 w-3 animate-gentle-float text-brand-gold-bright" aria-hidden="true" />
        </motion.a>

        <div className="pointer-events-auto flex items-center gap-3">
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Choose hero Odisha photograph"
          >
            {HERO_SCENES.map((scene, idx) => {
              const isCurrent = idx === sceneIndex;
              return (
                <button
                  key={scene.src}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={scene.label}
                  onClick={() => setSceneIndex(idx)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "w-6 bg-brand-gold-bright shadow-[0_0_8px_rgba(252,211,77,0.85)]"
                      : "w-1.5 bg-white/40 hover:bg-white/75"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPaused ? "Play Odisha slideshow" : "Pause Odisha slideshow"}
            className="glass-pill flex h-10 w-10 cursor-pointer items-center justify-center text-white transition-all duration-300 hover:border-brand-gold-bright/70 hover:text-brand-gold-bright"
          >
            {isPaused ? (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </button>
          <a
            href="#destinations"
            aria-label="Scroll to next section"
            className="glass-pill flex h-10 w-10 items-center justify-center text-white transition-colors hover:border-brand-gold-bright/70 hover:text-brand-gold-bright sm:hidden"
          >
            <ArrowDown className="h-4 w-4 animate-gentle-float" />
          </a>
        </div>
      </div>
    </section>
  );
}
