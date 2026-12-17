"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { CalendarDays, Sparkles } from "lucide-react";
import { CULTURAL_CALENDAR } from "@/data/home";
import SectionHeading from "@/components/ui/SectionHeading";
import { KalingaBorderDivider, KonarkWheelWatermark } from "@/components/ui/CulturalMotifs";
import { StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";
import useGsapScope from "@/components/ui/useGsapScope";

const QUARTER_ACCENTS = [
  "border-t-brand-secondary",
  "border-t-brand-gold",
  "border-t-[#2F6A56]",
  "border-t-brand-primary",
];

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
            end: "bottom 58%",
            scrub: 0.6,
          },
        }
      );
    }

    scope.querySelectorAll("[data-timeline-node]").forEach((node) => {
      gsap.to(node, {
        backgroundColor: "#173D32",
        borderColor: "#173D32",
        color: "#F7F5EF",
        scale: 1.08,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: node,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    });
  });

  return (
    <section className="section-padding bg-heritage-texture relative overflow-hidden border-y border-border-warm">
      <KonarkWheelWatermark className="absolute -bottom-20 -right-20 h-72 w-72 text-brand-gold opacity-[0.07]" />
      <div className="container-tourism relative z-10 space-y-11">
        <SectionHeading
          eyebrow="Year-Round Celebrations"
          title="Festival & Cultural Calendar"
          subtitle="Time your journey with sacred chariot processions, winter open-air classical stages, and harvest folk fairs."
          actionLabel="Full Events Guide"
          actionHref="/events"
        />

        {/* Editorial Seasonal Timeline */}
        <div className="relative" ref={timelineRef}>
          {/* Desktop Timeline Connector Line */}
          <div
            aria-hidden="true"
            className="absolute top-5 right-10 left-10 hidden h-px bg-border-warm xl:block"
          />
          <div
            aria-hidden="true"
            data-timeline-progress
            className="absolute top-5 right-10 left-10 hidden h-px origin-left bg-brand-primary xl:block"
          />

          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {CULTURAL_CALENDAR.map((slot, idx) => (
              <StaggerItem key={slot.month} className="space-y-4" x={idx % 2 === 0 ? -48 : 48}>
                {/* Timeline Node */}
                <div className="relative hidden items-center gap-3 xl:flex">
                  <span
                    data-timeline-node
                    className="z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-background font-mono text-xs font-semibold text-brand-secondary shadow-xs"
                  >
                    Q{idx + 1}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
                    {slot.month}
                  </span>
                </div>

                <article
                  className={`card-editorial flex h-full flex-col justify-between rounded-sm border border-border-warm border-t-4 ${
                    QUARTER_ACCENTS[idx % QUARTER_ACCENTS.length]
                  } bg-surface-card p-6`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-border-warm pb-3 xl:hidden">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-primary">
                        <CalendarDays className="h-4 w-4" />
                        {slot.month}
                      </span>
                      <span className="rounded-sm bg-surface-warm px-2 py-0.5 font-mono text-xs font-semibold text-brand-secondary">
                        Q{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-foreground">
                      {slot.season}
                    </h3>

                    <ul className="space-y-2.5">
                      {slot.festivals.map((fest) => (
                        <li
                          key={fest}
                          className="flex items-start gap-2 text-sm font-medium text-brand-secondary"
                        >
                          <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-gold" />
                          <span>{fest}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-border-warm pt-4">
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {slot.highlight}
                    </p>
                    <Link
                      href="/events"
                      className="mt-3 inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-primary hover:text-brand-primary-dark"
                    >
                      Explore Events →
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <KalingaBorderDivider className="pt-2" />
      </div>
    </section>
  );
}
