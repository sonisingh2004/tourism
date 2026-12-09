import { CheckCircle2, Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import NewsletterSection from "@/components/home/NewsletterSection";
import { NEWSLETTER_ARCHIVE } from "@/data/galleries";

export const metadata = {
  title: "Newsletter & Dispatches",
  description:
    "Subscribe to seasonal Odisha Vacations updates and browse recent festival, wildlife, and circuit bulletins.",
};

export default function NewsletterPage() {
  return (
    <div>
      <PageHero
        eyebrow="Media & Updates"
        title="Odisha Vacations Newsletter"
        subtitle="Seasonal travel advisories, Eco Retreat dates, wildlife openings, and cultural festival dispatches."
        image="/images/coastal-beach-sunrise.jpg"
        breadcrumbs={[
          { label: "Media & Updates", href: "/events" },
          { label: "Newsletter" },
        ]}
      />

      <NewsletterSection />

      <section className="section-padding bg-background">
        <div className="container-tourism space-y-8">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
              <Mail className="h-4 w-4" />
              <span>Recent Editions</span>
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Dispatch Archive
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEWSLETTER_ARCHIVE.map((ed) => (
              <article
                key={ed.id}
                className="flex flex-col justify-between rounded-sm border border-border-warm bg-surface-warm p-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-brand-primary">
                    <span>{ed.issue}</span>
                    <span className="text-ink-muted">{ed.date}</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    {ed.title}
                  </h3>
                  <ul className="space-y-1.5 pt-2">
                    {ed.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-center gap-2 text-sm text-ink-muted"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-secondary" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
