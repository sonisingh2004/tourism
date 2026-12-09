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

export default function CuratedExperiencesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeExp = EXPERIENCES[activeIndex] || EXPERIENCES[0];

  return (
    <section className="section-padding relative overflow-hidden bg-brand-secondary-dark text-white">
      <KonarkWheelWatermark className="absolute -bottom-28 -left-24 h-96 w-96 text-brand-ochre opacity-[0.06]" />
      <div className="container-tourism relative z-10 space-y-10">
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
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {EXPERIENCES.map((exp, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={exp.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex items-center justify-between rounded-sm border px-4 py-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-brand-ochre bg-white/10 text-white"
                      : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isSelected ? "text-brand-ochre" : "text-white/45"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="font-serif text-base font-semibold leading-snug">
                        {exp.title}
                      </p>
                      <p className="text-[11px] text-white/55">{exp.eyebrow}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? "translate-x-0 text-brand-ochre"
                        : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Spotlight Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExp.slug}
                initial={{ opacity: 0, y: 8, rotateY: -3 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                exit={{ opacity: 0, y: -8, rotateY: 3 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1100 }}
                className="flex h-full flex-col overflow-hidden rounded-sm border border-white/15 bg-surface-dark shadow-2xl"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={activeExp.heroImage}
                    alt={activeExp.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-black/25 to-transparent" />
                  <div className="glass-surface-dark absolute bottom-4 left-5 flex items-center gap-2 rounded-sm border border-white/20 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-ochre">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{activeExp.eyebrow}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-5 p-6 sm:p-8">
                  <div className="space-y-2.5">
                    <h3 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                      {activeExp.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                      {activeExp.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 border-y border-white/10 py-4 sm:grid-cols-2">
                    {activeExp.featuredHighlights.slice(0, 4).map((hl) => (
                      <div key={hl.label}>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-brand-ochre">
                          {hl.label}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-white/90 sm:text-sm">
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
                      className="text-xs font-semibold uppercase tracking-wider text-white/70 hover:text-white"
                    >
                      Browse All 8 Themes →
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
