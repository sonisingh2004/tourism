"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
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

const subscribeXl = (callback) => {
  const mq = window.matchMedia("(min-width: 1280px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};
const getXlSnapshot = () => window.matchMedia("(min-width: 1280px)").matches;
const getXlServerSnapshot = () => true;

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

function getArcTransform(offset, isXl) {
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
  const spread1 = isXl ? 124 : 96;
  const spread2 = isXl ? 205 : 160;

  if (abs === 1) {
    return {
      x: sign * spread1,
      y: isXl ? 22 : 18,
      scale: isXl ? 0.83 : 0.8,
      rotateY: -sign * 18,
      rotateZ: sign * 5,
      opacity: 0.86,
      zIndex: 20,
    };
  }

  return {
    x: sign * spread2,
    y: 40,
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
  const isXl = useSyncExternalStore(
    subscribeXl,
    getXlSnapshot,
    getXlServerSnapshot
  );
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
    ["0px", reduced ? "0px" : "-32px"]
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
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
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-brand-secondary-dark text-background lg:h-[100dvh] lg:min-h-[700px]"
    >
      {/* Full-bleed Odisha photography showcase synced to circular carousel */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { y: mediaY }}
        className="pointer-events-none absolute inset-x-0 -top-[6%] -bottom-[6%]"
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071426]/78 via-[#071426]/38 via-55% to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 68% at 24% 52%, rgba(7, 20, 38, 0.56), transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#071426]/68 via-[#071426]/20 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#071426]/45 to-transparent"
      />

      <LeafFall count={8} className="z-[5]" />

      {/* Header Clearance + Centered Editorial Hero Grid */}
      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="container-tourism relative z-10 flex flex-1 items-center pt-24 pb-4 sm:pt-28 sm:pb-5 lg:pt-28 lg:pb-2"
      >
        <div className="grid w-full grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-6 xl:gap-10">
          {/* Left: Wide Editorial Headline & CTAs */}
          <div className="max-w-2xl lg:col-span-6 xl:col-span-7 xl:max-w-3xl">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold-bright sm:gap-3 sm:text-[11px]"
            >
              <span className="h-px w-6 bg-brand-gold-bright/85 sm:w-8" aria-hidden="true" />
              <span className="rb-shiny-text rb-shiny-gold">{HERO_CONTENT.eyebrow}</span>
            </motion.p>

            <h1
              aria-label={HERO_CONTENT.headingPlain}
              className="mt-3.5 font-serif text-[clamp(2.35rem,1.4rem+4.1vw,5.15rem)] font-medium leading-[1.03] tracking-[-0.022em] text-background drop-shadow-[0_2px_18px_rgba(0,0,0,0.3)] sm:mt-5"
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
              className="mt-4 max-w-xl text-sm font-light leading-relaxed text-white/88 sm:mt-6 sm:text-base lg:text-[17px]"
            >
              {HERO_CONTENT.description}
            </motion.p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.68, ease: EASE }}
              >
                <Magnet strength={0.2} maxOffset={8}>
                  <Link
                    href={HERO_CONTENT.primaryCta.href}
                    className="rb-star-border glow-primary group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/50 bg-gradient-to-r from-[#FCD34D] via-[#FB923C] to-[#E85D22] px-5 py-3 text-xs font-bold text-[#0F172A] transition-all duration-300 hover:brightness-[1.06] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm"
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
                    <ArrowRight className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4" />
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
                    className="group inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-xs font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-brand-secondary sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm"
                  >
                    <span>{HERO_CONTENT.secondaryCta.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
                  </Link>
                </Magnet>
              </motion.div>
            </div>

            {/* Mobile & Tablet Horizontal Destination Strip (< lg) */}
            <div className="mt-7 lg:hidden">
              <div className="mb-2.5 flex items-center justify-between text-[9.5px] font-semibold uppercase tracking-[0.2em] text-brand-gold-bright">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Explore Featured Scenes
                </span>
                <span className="font-mono text-white/80">
                  0{sceneIndex + 1} / 0{HERO_SCENES.length}
                </span>
              </div>
              <div className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-1 pb-1">
                {HERO_SCENES.map((item, idx) => {
                  const isActive = idx === sceneIndex;
                  return (
                    <div
                      key={item.slug}
                      className={`flex w-[228px] shrink-0 snap-start items-center gap-2.5 rounded-2xl border p-2 backdrop-blur-xl transition-all sm:w-[244px] ${
                        isActive
                          ? "border-brand-gold-bright/75 bg-[#071426]/82 shadow-[0_14px_30px_-14px_rgba(251,146,60,0.45)]"
                          : "border-white/20 bg-[#071426]/55 hover:border-white/45"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSceneIndex(idx)}
                        className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left"
                      >
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-surface-dark">
                          <Image
                            src={item.src}
                            alt={item.name}
                            fill
                            sizes="64px"
                            className="img-vivid object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[8.5px] font-semibold uppercase tracking-[0.14em] text-brand-gold-bright">
                            {item.category}
                          </p>
                          <p className="truncate font-serif text-base font-medium leading-tight text-white">
                            {item.name}
                          </p>
                          <p className="truncate text-[10px] text-white/70">
                            {item.meta}
                          </p>
                        </div>
                      </button>
                      <Link
                        href={`/destinations/${item.slug}`}
                        aria-label={`Open ${item.name}`}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/12 text-brand-gold-bright transition-colors hover:bg-brand-gold-bright hover:text-[#0F172A]"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Interactive 3D Circular Arc Destination Carousel (Desktop lg+) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52, ease: EASE }}
            onMouseEnter={() => setIsCarouselHovered(true)}
            onMouseLeave={() => setIsCarouselHovered(false)}
            className="hidden flex-col items-center lg:col-span-6 lg:flex xl:col-span-5"
          >
            {/* Dark glass pill eyebrow so text stays crisp against any bright sky */}
            <div className="mb-3 flex w-full max-w-[300px] items-center justify-between gap-2 xl:max-w-[330px]">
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
              className="relative flex h-[315px] w-full max-w-[350px] cursor-grab items-center justify-center active:cursor-grabbing xl:h-[360px] xl:max-w-[420px]"
            >
              {HERO_SCENES.map((item, idx) => {
                const offset = getArcOffset(idx, sceneIndex, HERO_SCENES.length);
                const arc = getArcTransform(offset, isXl);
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
                    className={`absolute w-[206px] select-none xl:w-[254px] ${
                      !isActive && !isWing ? "pointer-events-none" : ""
                    }`}
                  >
                    <div
                      className={`overflow-hidden rounded-3xl border bg-[#071426]/78 p-2 text-white backdrop-blur-xl transition-all duration-300 xl:p-2.5 ${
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
                          <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-surface-dark xl:h-48">
                            <Image
                              src={item.src}
                              alt={item.name}
                              fill
                              draggable={false}
                              sizes="(max-width: 1280px) 210px, 260px"
                              className="img-vivid object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-[#071426]/78 via-transparent to-transparent"
                            />
                            <span className="absolute top-2 left-2 rounded-full border border-white/25 bg-[#071426]/55 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-brand-gold-bright backdrop-blur-md xl:top-2.5 xl:left-2.5 xl:px-2.5 xl:text-[8.5px]">
                              {item.category}
                            </span>
                            <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FCD34D] to-[#E85D22] px-2 py-0.5 text-[8px] font-bold text-[#0F172A] xl:top-2.5 xl:right-2.5 xl:text-[8.5px]">
                              <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                              {item.rating}
                            </span>
                          </div>

                          <div className="px-1.5 pt-2.5 pb-1 xl:pt-3">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-serif text-[1.2rem] font-medium leading-tight text-white transition-colors group-hover:text-brand-gold-bright xl:text-[1.4rem]">
                                {item.name}
                              </h3>
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FCD34D] to-[#E85D22] text-[#0F172A] shadow-sm transition-transform duration-300 group-hover:scale-105 xl:h-7 xl:w-7">
                                <ArrowUpRight className="h-3 w-3 xl:h-3.5 xl:w-3.5" />
                              </span>
                            </div>
                            <p className="mt-1 line-clamp-1 text-[10.5px] text-white/75 xl:text-[11px]">
                              {item.note}
                            </p>
                            <div className="mt-2 flex items-center justify-between border-t border-white/12 pt-1.5 text-[8px] font-semibold uppercase tracking-[0.14em] xl:mt-2.5 xl:pt-2 xl:text-[8.5px]">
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
                          <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-surface-dark xl:h-48">
                            <Image
                              src={item.src}
                              alt={item.name}
                              fill
                              draggable={false}
                              sizes="(max-width: 1280px) 180px, 220px"
                              className="object-cover brightness-90"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-[#071426]/85 via-[#071426]/20 to-transparent"
                            />
                          </div>
                          <div className="px-1.5 pt-2.5 pb-1 xl:pt-3">
                            <h3 className="truncate font-serif text-base font-medium text-white/90 xl:text-lg">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 truncate text-[9.5px] text-white/60 xl:text-[10px]">
                              {item.category}
                            </p>
                            <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-1.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-brand-gold-bright xl:mt-2.5 xl:pt-2 xl:text-[8.5px]">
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

      {/* Natural Bottom Flow Bar (Zero overlap on any height) */}
      <div className="container-tourism relative z-20 flex items-center justify-between gap-3 pt-1 pb-3.5 sm:pb-4 lg:pb-5">
        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          className="inline-flex min-w-0 items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/85 sm:gap-2.5 sm:text-[10px] sm:tracking-[0.24em]"
        >
          <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold-bright opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-gold-bright" />
          </span>
          <span className="truncate">{activeScene.label}</span>
        </motion.p>

        <motion.a
          href="#destinations"
          aria-label="Scroll to discover Odisha"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95, ease: EASE }}
          className="glass-pill group hidden items-center gap-2 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/85 transition-colors hover:border-brand-gold-bright/60 hover:text-brand-gold-bright lg:flex"
        >
          <span>Scroll to Discover</span>
          <ArrowDown className="h-3 w-3 animate-gentle-float text-brand-gold-bright" aria-hidden="true" />
        </motion.a>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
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
            className="glass-pill flex h-9 w-9 cursor-pointer items-center justify-center text-white transition-all duration-300 hover:border-brand-gold-bright/70 hover:text-brand-gold-bright sm:h-10 sm:w-10"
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
            className="glass-pill flex h-9 w-9 items-center justify-center text-white transition-colors hover:border-brand-gold-bright/70 hover:text-brand-gold-bright lg:hidden"
          >
            <ArrowDown className="h-4 w-4 animate-gentle-float" />
          </a>
        </div>
      </div>
    </section>
  );
}
