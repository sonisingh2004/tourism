import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { HEADER_NAV } from "@/data/navigation";
import { DESTINATIONS } from "@/data/destinations";

export const metadata = {
  title: "Sitemap",
  description:
    "Complete directory of all sections, destination guides, experiences, travel essentials, media galleries, and informational pages.",
};

export default function SitemapPage() {
  return (
    <div>
      <PageHero
        eyebrow="Portal Directory"
        title="Website Sitemap"
        subtitle="Navigate every destination, experience vertical, travel guide, service, media archive, and policy page across Odisha Vacations."
        image="/images/temple-city-heritage.jpg"
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Sitemap" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-tourism space-y-12">
          {/* Primary Navigation Trees */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {HEADER_NAV.map((section) => (
              <div
                key={section.id}
                className="rounded-sm border border-border-warm bg-surface-warm p-6 space-y-5"
              >
                <h2 className="border-b border-border-warm pb-2.5 font-serif text-2xl font-bold text-foreground">
                  {section.label}
                </h2>
                <div className="space-y-4">
                  {section.columns?.length ? (
                    section.columns.map((col) => (
                      <div key={col.heading} className="space-y-1.5">
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-primary">
                          {col.heading}
                        </h3>
                        <ul className="space-y-1">
                          {col.links.map((link) => (
                            <li key={`${col.heading}-${link.href}-${link.label}`}>
                              <Link
                                href={link.href}
                                className="inline-flex items-center gap-1.5 text-sm text-foreground hover:text-brand-primary"
                              >
                                <ArrowRight className="h-3 w-3 text-ink-muted" />
                                <span>{link.label}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))
                  ) : (
                    <Link
                      href={section.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-brand-primary"
                    >
                      <ArrowRight className="h-3 w-3 text-ink-muted" />
                      <span>Contact Us</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* All Individual Destination Pages */}
          <div className="rounded-sm border border-border-warm bg-surface-warm p-6 space-y-4">
            <h2 className="border-b border-border-warm pb-2.5 font-serif text-2xl font-bold text-foreground">
              Individual Destination Guides ({DESTINATIONS.length})
            </h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
              {DESTINATIONS.map((dest) => (
                <Link
                  key={dest.slug}
                  href={`/destinations/${dest.slug}`}
                  className="inline-flex items-center gap-2 rounded-sm border border-border-warm bg-surface-card px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-brand-primary hover:text-brand-primary"
                >
                  <ArrowRight className="h-3.5 w-3.5 text-brand-primary" />
                  <span>{dest.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
