"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { BRAND_STORY, GENUINE_STATS } from "@/data/home";
import { StatCounter } from "@/components/ui/MotionPrimitives";

export default function ScrollExpandPortal() {
  const trackRef = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // GPU-composited clip-path expansion from framed center window to full-bleed cinema stage
  const portalClip = useTransform(
    scrollYProgress,
    [0.04, 0.66],
    ["inset(17% 26% 17% 26% round 28px)", "inset(0% 0% 0% 0% round 0px)"]
  );
  const imageScale = useTransform(scrollYProgress, [0.04, 0.72], [1.14, 1.0]);
  const scrimOpacity = useTransform(scrollYProgress, [0.25, 0.7], [0.22, 1]);

  // Split title typography glides outward and fades as the portal opens
  const leftWordX = useTransform(scrollYProgress, [0.02, 0.48], ["0vw", "-14vw"]);
  const rightWordX = useTransform(scrollYProgress, [0.02, 0.48], ["0vw", "14vw"]);
  const splitOpacity = useTransform(scrollYProgress, [0.06, 0.38], [1, 0]);

  // Revealed inner story + stats fade up once expanded
  const revealOpacity = useTransform(scrollYProgress, [0.54, 0.78], [0, 1]);
  const revealY = useTransform(scrollYProgress, [0.54, 0.78], [32, 0]);

  return (
    <section
      id="story-portal"
      aria-label="Scroll-expand Odisha heritage showcase"
      className="bg-luminous-ivory relative"
    >
      {/* Mobile / Tablet & Reduced-Motion Static Editorial Showcase */}
      <div className="section-padding lg:hidden">
        <div className="container-tourism">
          <div className="relative overflow-hidden rounded-3xl border border-white/75 bg-surface-dark shadow-[0_28px_60px_-32px_rgba(15,39,68,0.6)]">
            <div className="relative aspect-[16/11] w-full">
              <Image
                src={BRAND_STORY.image}
                alt={BRAND_STORY.imageAlt}
                fill
                sizes="100vw"
                className="img-vivid object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/38 to-[#071426]/15"
              />
              <div className="absolute inset-x-5 bottom-5 z-10 text-white sm:inset-x-7 sm:bottom-7">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-brand-gold-bright">
                  {BRAND_STORY.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium leading-tight sm:text-4xl">
                  The Soul of Odisha
                </h2>
                <p className="mt-2 line-clamp-2 max-w-xl text-xs leading-relaxed text-white/82 sm:text-sm">
                  {BRAND_STORY.lead}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-white/15 bg-[#071426]/95 p-4 sm:grid-cols-4 sm:p-5">
              {GENUINE_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-white"
                >
                  <p className="text-sunrise-gradient font-serif text-2xl font-medium leading-none">
                    <StatCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/65">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Scroll-Expand Cinema Stage */}
      {!reduced ? (
        <div ref={trackRef} className="relative hidden h-[210vh] lg:block">
          <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
            {/* Ivory backdrop ambient glows */}
            <div
              aria-hidden="true"
              className="glow-orb top-14 left-12 h-80 w-80 bg-brand-gold-bright/30"
            />
            <div
              aria-hidden="true"
              className="glow-orb right-12 bottom-12 h-80 w-80 bg-brand-teal-bright/22"
            />

            {/* Header clearance micro-eyebrow + bottom scroll prompt (fade away during expand) */}
            <motion.div
              style={{ opacity: splitOpacity }}
              className="pointer-events-none absolute inset-x-0 top-24 z-10 flex justify-center"
            >
              <span className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-brand-primary-dark">
                <span className="h-px w-8 bg-brand-primary/60" aria-hidden="true" />
                <span>{BRAND_STORY.eyebrow}</span>
                <span className="h-px w-8 bg-brand-primary/60" aria-hidden="true" />
              </span>
            </motion.div>

            <motion.div
              style={{ opacity: splitOpacity }}
              className="pointer-events-none absolute inset-x-0 bottom-7 z-10 flex items-center justify-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.24em] text-ink-muted"
            >
              <span>Scroll to expand</span>
              <ArrowDown className="h-3 w-3 animate-gentle-float text-brand-primary" aria-hidden="true" />
            </motion.div>

            {/* Flanking Split Editorial Words outside the centered portal */}
            <motion.div
              style={{ x: leftWordX, opacity: splitOpacity }}
              className="pointer-events-none absolute left-[4%] top-1/2 z-20 w-[20%] -translate-y-1/2 text-right pr-4 xl:left-[5%]"
            >
              <p className="font-serif text-[clamp(2.4rem,1.4rem+2.5vw,4rem)] font-medium leading-[0.98] tracking-[-0.02em] text-foreground">
                The
                <br />
                Living
              </p>
            </motion.div>

            <motion.div
              style={{ x: rightWordX, opacity: splitOpacity }}
              className="pointer-events-none absolute right-[4%] top-1/2 z-20 w-[20%] -translate-y-1/2 pl-4 xl:right-[5%]"
            >
              <p className="text-terracotta-gradient font-serif text-[clamp(2.4rem,1.4rem+2.5vw,4rem)] font-normal italic leading-[0.98] tracking-[-0.02em]">
                Soul of
                <br />
                Odisha
              </p>
            </motion.div>

            {/* Expanding Cinema Window */}
            <motion.div
              style={{ clipPath: portalClip }}
              className="relative z-10 h-full w-full overflow-hidden bg-surface-dark"
            >
              <motion.div
                style={{ scale: imageScale }}
                className="absolute inset-0"
              >
                <Image
                  src={BRAND_STORY.image}
                  alt={BRAND_STORY.imageAlt}
                  fill
                  sizes="100vw"
                  className="img-vivid object-cover object-center"
                />
              </motion.div>

              {/* Atmospheric contrast overlay intensifying cleanly once expanded */}
              <motion.div
                aria-hidden="true"
                style={{ opacity: scrimOpacity }}
                className="absolute inset-0 bg-gradient-to-t from-[#071426]/88 via-[#071426]/32 to-[#071426]/28"
              />

              {/* Expanded Finale Content & Stats */}
              <motion.div
                style={{ opacity: revealOpacity, y: revealY }}
                className="container-tourism relative z-10 flex h-full flex-col justify-end pb-12 pt-28 text-white"
              >
                <div className="max-w-3xl">
                  <p className="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-brand-gold-bright">
                    <span className="h-px w-8 bg-brand-gold-bright/80" aria-hidden="true" />
                    <span>{BRAND_STORY.imageCaptionLeft} · {BRAND_STORY.imageCaptionRight}</span>
                  </p>

                  <h2 className="mt-3 font-serif text-[clamp(2.5rem,1.8rem+2.3vw,4rem)] font-medium leading-[1.04] tracking-[-0.02em] text-white">
                    {BRAND_STORY.heading}
                  </h2>

                  <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/86 lg:text-base">
                    {BRAND_STORY.lead}
                  </p>

                  <div className="mt-6">
                    <Link
                      href="/destinations/bhubaneswar-temple-city"
                      className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-gradient-to-r from-[#FCD34D] via-[#FB923C] to-[#E85D22] px-5 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#0F172A] shadow-[0_14px_32px_-14px_rgba(249,115,22,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
                    >
                      <span>Explore Bhubaneswar Heritage</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* 4 genuine stats ribbon across the expanded horizon */}
                <div className="mt-9 grid grid-cols-4 gap-4 border-t border-white/20 pt-6">
                  {GENUINE_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="glass-dark rounded-2xl px-5 py-4"
                    >
                      <p className="text-sunrise-gradient font-serif text-4xl font-medium leading-none">
                        <StatCounter value={stat.value} suffix={stat.suffix} />
                      </p>
                      <p className="mt-2 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/75">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      ) : (
        <div className="section-padding hidden lg:block">
          <div className="container-tourism">
            <div className="relative overflow-hidden rounded-3xl border border-white/75 bg-surface-dark p-10 text-white shadow-[0_28px_60px_-32px_rgba(15,39,68,0.6)]">
              <Image
                src={BRAND_STORY.image}
                alt={BRAND_STORY.imageAlt}
                fill
                sizes="100vw"
                className="img-vivid object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071426]/88 via-[#071426]/42 to-[#071426]/20"
              />
              <div className="relative z-10 max-w-3xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold-bright">
                  {BRAND_STORY.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-4xl font-medium">
                  {BRAND_STORY.heading}
                </h2>
                <p className="mt-3 text-base text-white/85">{BRAND_STORY.lead}</p>
              </div>
              <div className="relative z-10 mt-8 grid grid-cols-4 gap-4">
                {GENUINE_STATS.map((stat) => (
                  <div key={stat.label} className="glass-dark rounded-2xl px-4 py-3">
                    <p className="text-sunrise-gradient font-serif text-3xl font-medium leading-none">
                      {stat.value}
                      {stat.suffix}
                    </p>
                    <p className="mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/75">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
