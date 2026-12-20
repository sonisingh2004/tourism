import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Phone, ShieldCheck } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import { TOURIST_SERVICES, getTouristServiceBySlug } from "@/data/travelGuides";

export const instant = false;

export function generateStaticParams() {
  return TOURIST_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getTouristServiceBySlug(slug);
  if (!service) return { title: "Tourist Service Not Found" };
  return {
    title: service.title,
    description: service.subtitle,
  };
}

export default async function TouristServicePage({ params }) {
  const { slug } = await params;
  const service = getTouristServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        subtitle={service.subtitle}
        image={service.heroImage}
        breadcrumbs={[
          { label: "Plan Your Trip", href: "/destinations" },
          { label: "Tourist Services", href: "/tourist-services/tourist-offices" },
          { label: service.title },
        ]}
      >
        <div className="flex flex-wrap gap-2 pt-2">
          {TOURIST_SERVICES.map((item) => {
            const active = item.slug === service.slug;
            return (
              <Link
                key={item.slug}
                href={`/tourist-services/${item.slug}`}
                className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brand-primary text-white"
                    : "border border-white/25 bg-black/35 text-white/90 hover:border-brand-ochre hover:text-brand-ochre"
                }`}
              >
                {item.title.split("&")[0].trim()}
              </Link>
            );
          })}
        </div>
      </PageHero>

      <section className="section-padding bg-background">
        <div className="container-tourism space-y-10">
          <p className="max-w-3xl font-serif text-xl leading-relaxed text-foreground sm:text-2xl">
            {service.intro}
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {service.cards.map((card) => (
              <article
                key={card.name}
                className="flex flex-col justify-between rounded-sm border border-border-warm bg-surface-warm p-6"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-serif text-xl font-bold text-foreground">
                      {card.name}
                    </h2>
                    <ShieldCheck className="h-5 w-5 shrink-0 text-brand-secondary" />
                  </div>
                  <p className="flex items-start gap-2 text-sm text-ink-muted">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{card.detail}</span>
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-secondary">
                    <Phone className="h-4 w-4 text-brand-primary" />
                    <span>{card.contact}</span>
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-sm bg-brand-secondary p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ochre">
                Need Direct Help?
              </p>
              <h2 className="font-serif text-2xl font-bold">
                Travel Helpline: +91 93383 82999 / +0674 2727999
              </h2>
            </div>
            <Button href="/contact" variant="gold">
              <span>Contact Tourism Desk</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
