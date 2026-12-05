import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Info } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import InteractiveMapSection from "@/components/home/InteractiveMapSection";
import { TRAVEL_GUIDES } from "@/data/travelGuides";

export default function TravelGuideTemplate({
  guide,
  relatedGuides = [],
}) {
  return (
    <div>
      <PageHero
        eyebrow={guide.eyebrow}
        title={guide.title}
        subtitle={guide.subtitle}
        image={guide.heroImage}
        breadcrumbs={[
          { label: "Plan Your Trip", href: "/destinations" },
          { label: "Travel Guides", href: "/travel-guides/best-time-to-visit" },
          { label: guide.title },
        ]}
      >
        <div className="flex flex-wrap gap-2 pt-2">
          {TRAVEL_GUIDES.map((g) => {
            const active = g.slug === guide.slug;
            return (
              <Link
                key={g.slug}
                href={`/travel-guides/${g.slug}`}
                className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brand-primary text-white"
                    : "border border-white/25 bg-black/35 text-white/90 hover:border-brand-ochre hover:text-brand-ochre"
                }`}
              >
                {g.title}
              </Link>
            );
          })}
        </div>
      </PageHero>

      {/* Summary & Visual Indicator Cards */}
      <section className="border-b border-border-warm bg-surface-warm py-12 sm:py-14">
        <div className="container-tourism space-y-8">
          <p className="max-w-4xl font-serif text-xl leading-relaxed text-foreground sm:text-2xl">
            {guide.summary}
          </p>

          {guide.highlights?.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {guide.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-between rounded-sm border border-border-warm bg-white p-5"
                >
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-primary">
                    <Info className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold leading-snug text-foreground">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Embedded Interactive Map when on Tourist Map page */}
      {guide.isMapPage ? (
        <section className="section-padding border-b border-border-warm bg-white">
          <div className="container-tourism space-y-8">
            <SectionHeading
              eyebrow="Interactive Map Explorer"
              title="Explore Odisha's Regional Pins"
              subtitle="Select any destination pin to inspect its regional circuit and open the full destination guide."
            />
            <InteractiveMapSection embedded />
          </div>
        </section>
      ) : null}

      {/* Structured Comparison Table */}
      {guide.seasonsTable?.length > 0 ? (
        <section className="section-padding border-b border-border-warm bg-white">
          <div className="container-tourism space-y-6">
            <SectionHeading
              eyebrow="Quick Comparison"
              title="Seasonal & Transit Breakdown"
            />
            <div className="overflow-x-auto rounded-sm border border-border-warm">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="bg-brand-secondary text-white">
                  <tr>
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider">
                      Category / Season
                    </th>
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider">
                      Range / Typical Metric
                    </th>
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider">
                      Recommended For
                    </th>
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider">
                      Travel Notes
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-warm bg-white">
                  {guide.seasonsTable.map((row) => (
                    <tr key={row.season} className="hover:bg-surface-warm/60">
                      <td className="px-5 py-4 font-serif text-base font-bold text-foreground">
                        {row.season}
                      </td>
                      <td className="px-5 py-4 font-semibold text-brand-primary">
                        {row.temperature}
                      </td>
                      <td className="px-5 py-4 text-foreground">{row.bestFor}</td>
                      <td className="px-5 py-4 text-ink-muted">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : null}

      {/* Editorial Information Sections */}
      {guide.sections?.length > 0 ? (
        <section className="section-padding bg-white">
          <div className="container-tourism grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              {guide.sections.map((sec) => (
                <article
                  key={sec.heading}
                  className="rounded-sm border border-border-warm bg-surface-warm/50 p-6 sm:p-8"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-primary" />
                    <div className="space-y-2.5">
                      <h2 className="font-serif text-2xl font-bold text-foreground">
                        {sec.heading}
                      </h2>
                      <p className="text-base leading-relaxed text-ink-muted">
                        {sec.body}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Quick Planning Box */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-4 rounded-sm border border-border-warm bg-brand-secondary p-6 text-white">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-ochre">
                  <Compass className="h-4 w-4" />
                  <span>Helpful Visitor Links</span>
                </div>
                <h3 className="font-serif text-2xl font-bold">
                  Need Assistance While Traveling?
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  Access district reception desks, registered tour agencies, and
                  24x7 toll-free travel support at 1800-208-1414.
                </p>
                <div className="space-y-2 pt-2 text-sm font-semibold">
                  <Link
                    href="/tourist-services/tourist-offices"
                    className="flex items-center justify-between rounded-sm bg-white/10 px-4 py-2.5 hover:bg-white/20"
                  >
                    <span>Tourist Offices</span>
                    <ArrowRight className="h-4 w-4 text-brand-ochre" />
                  </Link>
                  <Link
                    href="/tourist-services/tourist-assistance"
                    className="flex items-center justify-between rounded-sm bg-white/10 px-4 py-2.5 hover:bg-white/20"
                  >
                    <span>24x7 Tourist Assistance</span>
                    <ArrowRight className="h-4 w-4 text-brand-ochre" />
                  </Link>
                  <Link
                    href="/accommodation"
                    className="flex items-center justify-between rounded-sm bg-brand-primary px-4 py-2.5 hover:bg-brand-primary-dark"
                  >
                    <span>Browse Approved Stays</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>
      ) : null}

      {/* Related Travel Resources */}
      {relatedGuides.length > 0 ? (
        <section className="section-padding border-t border-border-warm bg-surface-warm">
          <div className="container-tourism space-y-8">
            <SectionHeading
              eyebrow="More Planning Guides"
              title="Related Travel Essentials"
            />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/travel-guides/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-sm border border-border-warm bg-white p-6 transition-shadow hover:shadow-md"
                >
                  <div className="space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-primary">
                      {rel.eyebrow}
                    </p>
                    <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-brand-primary">
                      {rel.title}
                    </h3>
                    <p className="line-clamp-2 text-sm text-ink-muted">
                      {rel.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-secondary">
                    Read Guide <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
