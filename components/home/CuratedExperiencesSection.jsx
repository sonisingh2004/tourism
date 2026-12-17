"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EXPERIENCES } from "@/data/experiences";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { KonarkWheelWatermark } from "@/components/ui/CulturalMotifs";
import { SlideReveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

export default function CuratedExperiencesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeExp = EXPERIENCES[activeIndex] || EXPERIENCES[0];

  return (
    <section className="section-padding relative overflow-hidden bg-brand-secondary-dark text-background">
      <KonarkWheelWatermark className="absolute -bottom-28 -left-24 h-96 w-96 text-brand-ochre opacity-[0.055]" />
      <div className="container-tourism relative z-10 space-y-11">
        <SectionHeading
          eyebrow="Curated Journeys"
          title="Experiences That Define Odisha"
          subtitle="Select a theme to preview immersive cultural, culinary, ecotourism, and outdoor experiences."
          actionLabel="All Experiences"
          actionHref="/experiences"
          theme="dark"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Experience Index */}
          <StaggerGroup className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {EXPERIENCES.map((exp, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <StaggerItem key={exp.slug} x={idx % 2 === 0 ? -48 : 48}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex items-center justify-between rounded-sm border px-4 py-3 text-left transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "border-brand-ochre/65 border-l-4 border-l-brand-ochre bg-white/10 text-background"
                        : "border-white/10 bg-white/[0.03] text-background/75 hover:translate-x-0.5 hover:border-white/25 hover:bg-white/[0.07] hover:text-background"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isSelected ? "text-brand-ochre" : "text-background/45"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="font-serif text-lg font-semibold leading-snug">
                          {exp.title}
                        </p>
                        <p className="text-[11px] text-background/55">{exp.eyebrow}</p>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? "translate-x-0 text-brand-ochre"
                          : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Spotlight Stage */}
          <SlideReveal from="right" delay={0.1} className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExp.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col overflow-hidden rounded-sm border border-white/15 bg-surface-dark shadow-2xl"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <motion.div
                    className="absolute inset-0"
                    initial={{ scale: 1.06, clipPath: "inset(0% 100% 0% 0%)" }}
                    animate={{ scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                  <Image
                    src={activeExp.heroImage}
                    alt={activeExp.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  </motion.div>
                  <div className="overlay-editorial-bottom absolute inset-0" />
                  <div className="glass-surface-dark absolute bottom-4 left-5 flex items-center gap-2 rounded-sm border border-white/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ochre">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{activeExp.eyebrow}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-6 p-6 sm:p-8">
                  <div className="space-y-2.5">
                    <h3 className="font-serif text-3xl font-semibold text-background sm:text-[2.1rem]">
                      {activeExp.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-background/80 sm:text-base">
                      {activeExp.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 border-y border-white/12 py-4 sm:grid-cols-2">
                    {activeExp.featuredHighlights.slice(0, 4).map((hl) => (
                      <div key={hl.label}>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-ochre">
                          {hl.label}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-background/90 sm:text-sm">
                          {hl.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <Button href={`/experiences/${activeExp.slug}`} variant="gold">
                      <span>Explore {activeExp.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Link
                      href="/experiences"
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-background/70 transition-colors hover:text-brand-ochre"
                    >
                      Browse All 8 Themes →
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </SlideReveal>
        </div>
      </div>
    </section>
  );
}
