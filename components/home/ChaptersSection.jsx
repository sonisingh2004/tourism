"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ODISHA_CHAPTERS } from "@/data/home";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1];

export default function ChaptersSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const currentRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
      () => {
        const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
        if (distance() <= 0) return undefined;

        section.dataset.pinned = "true";

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                gsap.set(progressRef.current, {
                  scaleX: Math.max(0.03, self.progress),
                });
              }
              const index = Math.min(
                ODISHA_CHAPTERS.length - 1,
                Math.round(self.progress * (ODISHA_CHAPTERS.length - 1))
              );
              if (
                currentRef.current &&
                currentRef.current.dataset.index !== String(index)
              ) {
                currentRef.current.dataset.index = String(index);
                currentRef.current.textContent = String(index + 1).padStart(2, "0");
              }
            },
          },
        });

        return () => {
          delete section.dataset.pinned;
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(track, { clearProps: "transform" });
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Chapters of Odisha"
      className="chapters-section bg-luminous-navy relative overflow-hidden text-white lg:h-[100svh] lg:min-h-[680px]"
    >
      <div
        aria-hidden="true"
        className="glow-orb top-[8%] right-[8%] h-96 w-96 bg-[#F29E5C]/22"
      />
      <div
        aria-hidden="true"
        className="glow-orb bottom-[6%] left-[4%] h-80 w-80 bg-[#6FA9A2]/22"
      />

      <div className="container-tourism relative z-10 flex flex-col pt-12 pb-10 lg:h-full lg:pt-[6.5rem] lg:pb-8 xl:pt-28 xl:pb-10">
        {/* Section header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="glass-pill inline-flex items-center gap-2.5 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold-bright"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="rb-shiny-text rb-shiny-gold">The Odisha Story</span>
            </motion.p>

            <motion.h2
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, delay: 0.05, ease: EASE }}
              className="font-serif text-[clamp(2.2rem,1.6rem+2.4vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.02em] text-white"
            >
              Chapters of Odisha
            </motion.h2>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
              className="max-w-xl text-sm leading-relaxed text-white/72 sm:text-base"
            >
              Scroll through five immersive chapters — from stone chariots and
              sacred coastlines to emerald wilds and living traditions.
            </motion.p>
          </div>

          {/* Desktop chapter progress */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className="hidden shrink-0 flex-col items-end gap-2.5 lg:flex"
          >
            <div className="flex items-baseline gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/50">
              <span
                ref={currentRef}
                data-index="0"
                className="text-base font-bold text-brand-gold-bright"
              >
                01
              </span>
              <span>/ {String(ODISHA_CHAPTERS.length).padStart(2, "0")}</span>
            </div>
            <div className="h-1 w-44 overflow-hidden rounded-full bg-white/15">
              <span
                ref={progressRef}
                aria-hidden="true"
                className="block h-full w-full origin-left scale-x-[0.03] rounded-full bg-gradient-to-r from-brand-gold-bright via-[#F3B061] to-brand-primary-bright"
              />
            </div>
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/42">
              Scroll to unfold
            </span>
          </motion.div>
        </div>

        {/* Horizontal chapter rail */}
        <div className="mt-7 min-h-0 flex-1 lg:mt-8">
          <div
            ref={trackRef}
            className="chapters-track no-scrollbar flex h-full snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:gap-6 lg:pb-0"
            role="list"
            aria-label="Chapters of Odisha"
          >
            {ODISHA_CHAPTERS.map((chapter) => (
              <article
                key={chapter.number}
                role="listitem"
                className="group relative flex h-[60vh] min-h-[440px] w-[86vw] shrink-0 snap-center flex-col justify-end overflow-hidden rounded-3xl border border-white/15 bg-surface-dark p-2.5 shadow-[0_28px_60px_-28px_rgba(0,0,0,0.7)] transition-colors duration-500 hover:border-brand-gold-bright/50 sm:w-[74vw] sm:p-3 md:w-[68vw] lg:h-full lg:min-h-0 lg:w-[68vw] xl:w-[64vw] 2xl:w-[58vw]"
              >
                <Image
                  src={chapter.image}
                  alt={chapter.title}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 86vw, 60vw"
                  className="img-vivid object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[66%] bg-gradient-to-t from-[#071426]/86 via-[#071426]/30 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(70% 60% at 78% 88%, rgba(240,154,86,0.32), transparent 72%)",
                  }}
                />

                {/* Top meta */}
                <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-3 sm:inset-x-5 sm:top-5">
                  <div className="flex items-center gap-2">
                    <span className="glass-pill px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.16em] text-brand-gold-bright">
                      {chapter.number}
                    </span>
                    <span className="rounded-full border border-white/25 bg-[#04101A]/50 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                      {chapter.label}
                    </span>
                  </div>
                  <span className="hidden rounded-full border border-white/20 bg-[#04101A]/45 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-white/80 backdrop-blur-md sm:inline-flex">
                    {chapter.meta}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 right-4 z-0 font-serif text-[5.5rem] font-medium italic leading-none text-white/12 sm:text-[7rem]"
                >
                  {chapter.number}
                </span>

                {/* Editorial glass panel */}
                <div className="glass-dark-strong relative z-10 rounded-2xl p-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 sm:p-6 lg:p-7">
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-brand-gold-bright">
                    {chapter.eyebrow}
                  </p>
                  <h3 className="mt-2.5 max-w-2xl font-serif text-[clamp(2rem,1.5rem+2vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-white">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-white/78 sm:text-sm lg:text-[15px]">
                    {chapter.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
                    <div className="flex flex-wrap gap-2">
                      {chapter.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="glass-pill hidden px-3 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-white/80 sm:inline-flex"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={chapter.href}
                      className="rb-star-border group/cta ml-auto inline-flex items-center gap-2 rounded-full border border-white/45 bg-gradient-to-r from-[#FCD34D] via-[#FB923C] to-[#E85D22] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F172A] shadow-[0_12px_28px_-14px_rgba(249,115,22,0.82)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
                    >
                      <span>{chapter.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile swipe hint */}
        <div className="mt-4 flex items-center justify-between gap-3 lg:hidden">
          <span className="glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/75">
            <Compass className="h-3 w-3 text-brand-gold-bright" aria-hidden="true" />
            <span>Swipe to explore</span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
            01 — {String(ODISHA_CHAPTERS.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
