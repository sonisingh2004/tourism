import Link from "next/link";
import { ArrowRight, FileText, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import { SITE_BRAND } from "@/data/navigation";

const ABOUT_QUICK_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Vision & Mission", href: "/about/vision-and-mission" },
  { label: "Tourism Policy", href: "/about/tourism-policy" },
  { label: "Guidelines", href: "/about/guidelines" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faqs" },
  { label: "Sitemap", href: "/site-map" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function EditorialInfoTemplate({
  page,
  breadcrumbs = [],
  activeHref = "/about",
}) {
  return (
    <div>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        subtitle={page.subtitle}
        image={page.heroImage}
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-tourism grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Editorial Body */}
          <div className="space-y-8 lg:col-span-8">
            {page.stats?.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {page.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-sm border border-border-warm bg-surface-warm p-4"
                  >
                    <p className="font-serif text-xl font-bold text-brand-primary sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="space-y-7">
              {page.sections.map((sec, idx) => (
                <article
                  key={sec.heading}
                  className="rounded-sm border border-border-warm bg-surface-warm/45 p-6 sm:p-8"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-brand-secondary font-mono text-xs font-bold text-white">
                      0{idx + 1}
                    </span>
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
          </div>

          {/* Institutional Navigation Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-sm border border-border-warm bg-surface-warm p-6">
                <h2 className="mb-4 flex items-center gap-2 border-b border-border-warm pb-3 font-serif text-lg font-bold text-foreground">
                  <FileText className="h-4 w-4 text-brand-primary" />
                  <span>About & Governance</span>
                </h2>
                <ul className="space-y-1.5">
                  {ABOUT_QUICK_LINKS.map((item) => {
                    const isActive = item.href === activeHref;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`flex items-center justify-between rounded-sm px-3 py-2 text-sm font-medium transition-colors ${
                            isActive
                              ? "bg-brand-primary font-semibold text-white"
                              : "text-foreground hover:bg-white hover:text-brand-primary"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-sm bg-brand-secondary p-6 text-white space-y-3">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-ochre">
                  <Phone className="h-3.5 w-3.5" />
                  <span>Visitor Assistance</span>
                </p>
                <p className="font-serif text-xl font-bold">
                  {SITE_BRAND.helpline}
                </p>
                <p className="text-xs leading-relaxed text-white/75">
                  Reach our regional reception counters or submit a visitor inquiry online.
                </p>
                <Button href="/contact" variant="gold" size="sm" className="w-full">
                  Contact Department
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
