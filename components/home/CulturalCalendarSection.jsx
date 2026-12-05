import Link from "next/link";
import { CalendarDays, Sparkles } from "lucide-react";
import { CULTURAL_CALENDAR } from "@/data/home";
import SectionHeading from "@/components/ui/SectionHeading";

export default function CulturalCalendarSection() {
  return (
    <section className="section-padding border-y border-border-warm bg-surface-sand/60">
      <div className="container-tourism space-y-10">
        <SectionHeading
          eyebrow="Year-Round Celebrations"
          title="Festival & Cultural Calendar"
          subtitle="Time your journey with sacred chariot processions, winter open-air classical stages, and harvest folk fairs."
          actionLabel="Full Events Guide"
          actionHref="/events"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {CULTURAL_CALENDAR.map((slot, idx) => (
            <article
              key={slot.month}
              className="flex flex-col justify-between rounded-sm border border-border-warm bg-white p-6 transition-shadow duration-200 hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border-warm pb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">
                    <CalendarDays className="h-4 w-4" />
                    {slot.month}
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink-muted">
                    Q{idx + 1}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-foreground">
                  {slot.season}
                </h3>

                <ul className="space-y-2">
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

              <div className="mt-5 border-t border-border-warm pt-4">
                <p className="text-xs leading-relaxed text-ink-muted">
                  {slot.highlight}
                </p>
                <Link
                  href="/events"
                  className="mt-3 inline-block text-xs font-bold uppercase tracking-wider text-brand-primary hover:text-brand-primary-dark"
                >
                  Explore Events →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
