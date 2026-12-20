"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { CULTURAL_CALENDAR } from "@/data/home";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";
import useGsapScope from "@/components/ui/useGsapScope";

export default function CulturalCalendarSection() {
  const timelineRef = useRef(null);

  useGsapScope(timelineRef, (scope) => {
    const progress = scope.querySelector("[data-timeline-progress]");
    if (progress) {
      gsap.fromTo(
        progress,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: "top 72%",
            end: "bottom 62%",
            scrub: 0.6,
          },
        }
      );
    }

    scope.querySelectorAll("[data-timeline-node]").forEach((node) => {
      gsap.to(node, {
        backgroundImage: "linear-gradient(135deg, #F5B45F 0%, #D9774F 100%)",
        borderColor: "rgba(255,255,255,0.6)",
        color: "#102433",
        scale: 1.08,
        boxShadow: "0 12px 26px -12px rgba(240,154,86,0.8)",
        duration: 0.55,
        ease: "power3.out",
        scrollTrigger: {
          trigger: node,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    });
  });

  return (
    <section
      id="festival-calendar"
      aria-label="Festival and cultural calendar"
      className="bg-heritage-texture section-padding relative overflow-hidden border-y border-white/60"
    >
      <div
        aria-hidden="true"
        className="glow-orb top-10 right-[10%] h-72 w-72 bg-brand-gold-bright/30"
      />

      <div className="container-tourism relative z-10">
        <SectionHeading
          eyebrow="The Festival Year"
          title="A Calendar of Celebrations."
          subtitle="Time your journey around Odisha's most evocative festivals—from winter classical stages and sacred sunrise rituals to monsoon chariot processions."
          actionLabel="Full Events Guide"
          actionHref="/events"
        />

        <div className="relative mt-12 lg:mt-16" ref={timelineRef}>
          {/* Desktop timeline connector */}
          <div
            aria-hidden="true"
            className="absolute top-[1.35rem] right-10 left-10 hidden h-0.5 rounded-full bg-border-warm/80 xl:block"
          />
          <div
            aria-hidden="true"
            data-timeline-progress
            className="absolute top-[1.35rem] right-10 left-10 hidden h-0.5 origin-left rounded-full bg-gradient-to-r from-[#F5B45F] via-[#E68A4E] to-brand-teal xl:block"
          />

          <StaggerGroup
            stagger={0.08}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4 xl:gap-6"
          >
            {CULTURAL_CALENDAR.map((slot, idx) => (
              <StaggerItem key={slot.month} y={28} className="h-full">
                <div className="flex h-full flex-col">
                  {/* Node */}
                  <div className="hidden items-center gap-3 xl:flex">
                    <span
                      data-timeline-node
                      className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/85 font-mono text-[11px] font-bold text-brand-primary-dark shadow-[0_10px_24px_-16px_rgba(21,43,60,0.5)] backdrop-blur-md"
                    >
                      0{idx + 1}
                    </span>
                    <span className="relative z-10 rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-brand-primary-dark backdrop-blur-md">
                      {slot.month}
                    </span>
                  </div>

                  <div className="hover-glow flex flex-1 flex-col rounded-2xl border border-white/80 bg-white/65 p-5 shadow-[0_20px_46px_-32px_rgba(21,43,60,0.45)] backdrop-blur-xl sm:p-6 xl:mt-5">
                    <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-brand-primary-dark xl:hidden">
                      {slot.month}
                    </p>

                    <h3 className="mt-1.5 font-serif text-[1.8rem] font-medium leading-tight text-foreground xl:mt-0 sm:text-[2rem]">
                      {slot.season}
                    </h3>

                    <ul className="mt-4 space-y-2.5">
                      {slot.festivals.map((festival) => (
                        <li
                          key={festival}
                          className="flex items-start gap-2.5 text-[13.5px] leading-snug text-foreground/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1 h-1.5 w-1.5 shrink-0 rotate-45 rounded-[1px] bg-gradient-to-br from-[#F5B45F] to-[#D9784F]"
                          />
                          <span>{festival}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-1 flex-col justify-between border-t border-brand-primary/10 pt-4">
                      <p className="text-xs leading-relaxed text-ink-muted">
                        {slot.highlight}
                      </p>
                      <Link
                        href="/events"
                        className="rb-star-border group mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-brand-primary/20 bg-white/85 px-3.5 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-brand-primary-dark shadow-[0_8px_20px_-16px_rgba(201,113,75,0.5)] transition-all duration-300 hover:border-brand-primary/45 hover:text-brand-primary"
                      >
                        <span>Explore Events</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
