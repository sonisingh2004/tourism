import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { VIRTUAL_EXPERIENCE } from "@/data/home";
import Button from "@/components/ui/Button";
import Magnet from "@/components/ui/Magnet";
import {
  EditorialReveal,
  HeadingReveal,
} from "@/components/ui/MotionPrimitives";

export default function VirtualExperienceSection() {
  const { film } = VIRTUAL_EXPERIENCE;

  return (
    <section
      aria-label="Virtual Odisha experience"
      className="relative isolate overflow-hidden bg-brand-secondary-dark text-white"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src={VIRTUAL_EXPERIENCE.image}
          alt=""
          fill
          sizes="100vw"
          className="animate-kenburns-slow object-cover object-center opacity-85 saturate-[1.12]"
        />
      </div>

      <div
        aria-hidden="true"
        className="glow-orb animate-glow-pulse top-[10%] right-[12%] h-80 w-80 bg-[#F29E5C]/35 mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="glow-orb bottom-[6%] left-[8%] h-72 w-72 bg-[#6FA9A2]/25 mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#04101A]/92 via-[#04101A]/64 to-[#04101A]/24"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#04101A]/86 to-transparent"
      />

      <div className="container-tourism relative z-10 flex min-h-[68vh] flex-col justify-center py-24 lg:min-h-[620px] lg:py-28">
        <div className="max-w-3xl">
          <EditorialReveal>
            <p className="glass-pill inline-flex items-center gap-2.5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold-bright">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-gold-bright to-brand-primary-bright shadow-[0_0_10px_rgba(242,196,120,0.9)]"
              />
              <span className="rb-shiny-text rb-shiny-gold">{VIRTUAL_EXPERIENCE.eyebrow}</span>
            </p>
          </EditorialReveal>

          <HeadingReveal
            as="h2"
            text={VIRTUAL_EXPERIENCE.heading}
            delay={0.05}
            className="mt-5 max-w-3xl font-serif text-[clamp(2.5rem,1.9rem+3vw,4.35rem)] font-medium leading-[1.04] tracking-[-0.02em] text-white"
          />

          <EditorialReveal delay={0.12}>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/82 sm:text-lg">
              {VIRTUAL_EXPERIENCE.description}
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
              <Magnet strength={0.18} maxOffset={8}>
                <Button href={VIRTUAL_EXPERIENCE.ctaHref} variant="primary" size="lg">
                  <span>{VIRTUAL_EXPERIENCE.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Magnet>

              <Link
                href={film.href}
                className="rb-star-border glass-pill group inline-flex items-center gap-3 px-3 py-2 pr-5 text-left transition-all duration-300 hover:border-brand-gold-bright/60 hover:bg-white/15"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F7B660] to-[#DA784E] text-[#102433] shadow-[0_10px_24px_-12px_rgba(240,154,86,0.8)] transition-transform duration-300 group-hover:scale-105">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
                <span>
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-brand-gold-bright">
                    Anthem Film · {film.duration}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[13px] font-medium text-white/92">
                    <span>Watch Odisha in motion</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </span>
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </div>

      {/* Destination cues */}
      <div className="container-tourism relative z-10 hidden pb-8 md:block">
        <div className="flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-5">
          {["Konark", "Puri", "Chilika", "Similipal", "Daringbadi"].map((place) => (
            <span
              key={place}
              className="glass-pill px-3.5 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/80"
            >
              {place}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
