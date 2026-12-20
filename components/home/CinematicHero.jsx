"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, MapPin, Pause, Play, Sparkles, Star } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { HERO_CONTENT, HERO_PEEK_DESTINATIONS } from "@/data/home";
import Magnet from "@/components/ui/Magnet";
import LeafFall from "@/components/ui/LeafFall";

const EASE = [0.22, 1, 0.36, 1];

function Word({
  children,
  delay,
  reduced,
  italic = false,
}) {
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
        className={`inline-block ${italic ? "text-sunrise-gradient font-light italic drop-shadow-[0_4px_24px_rgba(240,154,86,0.35)]" : ""}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function CinematicHero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const reduced = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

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
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPaused(false))
        .catch(() => {});
    } else {
      el.pause();
      setIsPaused(true);
    }
  };

  const [firstLine, secondLine] = HERO_CONTENT.headingLines;

  return (
    <section
      ref={sectionRef}
      aria-label="Discover the soul of Odisha"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-brand-secondary-dark text-background"
    >
      {/* Full-bleed cinematic media with subtle scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { y: mediaY }}
        className="absolute inset-x-0 -top-[6%] -bottom-[6%]"
      >
        <Image
          src={HERO_CONTENT.fallbackImage}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />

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
            className="animate-hero-pullback absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : null}
      </motion.div>

      {/* Cinematic readability scrims + sunrise bloom */}
      <div
        aria-hidden="true"
        className="glow-orb animate-glow-pulse top-[8%] right-[6%] h-[26rem] w-[26rem] bg-[#F29E5C]/30 mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="glow-orb bottom-[-8%] left-[22%] h-[22rem] w-[22rem] bg-[#6FA9A2]/20 mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#04101A]/86 via-[#04101A]/42 to-[#04101A]/8"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#04101A]/92 via-[#04101A]/38 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#04101A]/55 to-transparent"
      />

      <LeafFall count={12} className="z-[5]" />

      {/* Editorial content */}
      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="container-tourism relative z-10 flex h-full flex-col justify-end pb-24 pt-28 sm:justify-center sm:pb-24 sm:pt-28"
      >
        <div className="max-w-5xl">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
            className="glass-pill inline-flex items-center gap-2.5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold-bright sm:text-[10.5px]"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-gold-bright" aria-hidden="true" />
            <span className="rb-shiny-text rb-shiny-gold">{HERO_CONTENT.eyebrow}</span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-gold-bright to-brand-primary-bright shadow-[0_0_12px_rgba(242,196,120,0.9)]"
              aria-hidden="true"
            />
          </motion.p>

          <h1
            aria-label={HERO_CONTENT.headingPlain}
            className="mt-5 font-serif text-[clamp(2.85rem,1.55rem+5.35vw,6.35rem)] font-medium leading-[0.98] tracking-[-0.022em] text-background drop-shadow-[0_2px_18px_rgba(0,0,0,0.25)] sm:mt-6"
          >
            <span aria-hidden="true" className="block">
              {firstLine.map((word, idx) => (
                <span key={`${word}-${idx}`}>
                  <Word delay={0.28 + idx * 0.09} reduced={reduced}>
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
                      delay={0.28 + (firstLine.length + idx) * 0.09}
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
            transition={{ duration: 0.85, delay: 0.82, ease: EASE }}
            className="mt-6 max-w-xl text-[15px] font-light leading-relaxed text-white/88 sm:mt-7 sm:text-lg"
          >
            {HERO_CONTENT.description}
          </motion.p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-9 sm:gap-4">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.02, ease: EASE }}
            >
              <Magnet strength={0.2} maxOffset={8}>
                <Link
                  href={HERO_CONTENT.primaryCta.href}
                  className="rb-star-border glow-primary group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-white/40 bg-gradient-to-r from-[#F8B862] via-[#EF9955] to-[#DA784E] px-7 py-3.5 text-sm font-semibold text-[#102433] transition-all duration-300 hover:brightness-[1.05]"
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
              transition={{ duration: 0.7, delay: 1.16, ease: EASE }}
            >
              <Magnet strength={0.16} maxOffset={7}>
                <Link
                  href={HERO_CONTENT.secondaryCta.href}
                  className="rb-star-border group inline-flex items-center gap-2.5 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-brand-secondary"
                >
                  <span>{HERO_CONTENT.secondaryCta.label}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnet>
            </motion.div>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.3, ease: EASE }}
            className="mt-7 hidden flex-wrap items-center gap-2.5 sm:flex"
          >
            <span className="glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85">
              <MapPin className="h-3.5 w-3.5 text-brand-gold-bright" aria-hidden="true" />
              <span>30 Districts · 62 Communities</span>
            </span>
            <span className="glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85">
              <Compass className="h-3.5 w-3.5 text-brand-gold-bright" aria-hidden="true" />
              <span>Live Weather Map · Curated Stays</span>
            </span>
          </motion.div>
        </div>

        {/* Floating destination peek cards (desktop editorial rail) */}
        <div className="pointer-events-none absolute top-1/2 right-12 z-[8] hidden w-[15rem] -translate-y-1/2 flex-col gap-2.5 min-[1340px]:flex">
          <motion.p
            initial={reduced ? false : { opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
            className="glass-pill pointer-events-auto inline-flex w-fit items-center gap-2 self-end px-3.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-brand-gold-bright"
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>Curated for you</span>
          </motion.p>

          {HERO_PEEK_DESTINATIONS.map((item, idx) => (
            <motion.div
              key={item.slug}
              initial={reduced ? false : { opacity: 0, x: 34 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1 + idx * 0.14, ease: EASE }}
              className={idx === 1 ? "translate-x-3" : idx === 2 ? "-translate-x-1" : ""}
            >
              <Link
                href={`/destinations/${item.slug}`}
                className="group pointer-events-auto block overflow-hidden rounded-2xl border border-white/20 bg-[#07141F]/60 p-2 text-white shadow-[0_22px_50px_-24px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-brand-gold-bright/60 hover:bg-[#07141F]/75 hover:shadow-[0_28px_56px_-22px_rgba(240,154,86,0.45)]"
              >
                <div className="relative h-16 w-full overflow-hidden rounded-xl bg-surface-dark">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="240px"
                    className="img-vivid object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.09]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#04101A]/78 via-transparent to-transparent"
                  />
                  <span className="absolute top-2 left-2 rounded-full border border-white/25 bg-[#04101A]/50 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-brand-gold-bright backdrop-blur-md">
                    {item.category}
                  </span>
                  <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F7B660] to-[#DA784E] px-2 py-0.5 text-[8.5px] font-bold text-[#102433] shadow-[0_6px_14px_-6px_rgba(240,154,86,0.8)]">
                    <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                    {item.rating}
                  </span>
                </div>

                <div className="px-1 pt-2 pb-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-[1.2rem] font-medium leading-tight text-white transition-colors duration-300 group-hover:text-brand-gold-bright">
                      {item.name}
                    </h3>
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-all duration-300 group-hover:border-brand-gold-bright/60 group-hover:bg-gradient-to-br group-hover:from-[#F7B660] group-hover:to-[#DA784E] group-hover:text-[#102433]">
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-[10px] leading-relaxed text-white/62">
                    {item.note}
                  </p>
                  <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-1.5 text-[8px] font-semibold uppercase tracking-[0.14em]">
                    <span className="inline-flex items-center gap-1 text-brand-gold-bright">
                      <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
                      {item.meta}
                    </span>
                    <span className="text-white/50 transition-colors group-hover:text-white/85">
                      Explore
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom bar: location indicator, scroll cue, video control */}
      <div className="container-tourism pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 pb-6 sm:pb-8">
        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.35, ease: EASE }}
          className="glass-pill pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/85"
        >
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold-bright opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-gold-bright" />
          </span>
          <span>{HERO_CONTENT.location}</span>
        </motion.p>

        <motion.a
          href="#brand-story"
          aria-label="Scroll to discover Odisha"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4, ease: EASE }}
          className="glass-pill pointer-events-auto group absolute left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/80 transition-colors hover:border-brand-gold-bright/60 hover:text-brand-gold-bright sm:flex"
        >
          <span>Scroll to Discover</span>
          {/* <span className="hero-scroll-line" aria-hidden="true" /> */}
        </motion.a>

        <div className="pointer-events-auto flex items-center gap-2.5">
          {!videoFailed ? (
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPaused ? "Play background video" : "Pause background video"}
              className="glass-pill flex h-10 w-10 cursor-pointer items-center justify-center text-white transition-all duration-300 hover:border-brand-gold-bright/70 hover:text-brand-gold-bright"
            >
              {isPaused ? (
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>
          ) : null}
          <a
            href="#brand-story"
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
