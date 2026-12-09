import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import AccommodationDirectoryClient from "@/components/filters/AccommodationDirectoryClient";
import { ACCOMMODATION_CATEGORIES } from "@/data/accommodation";

export default function AccommodationTemplate({
  title,
  subtitle,
  heroImage = "/images/eco-retreat-camp.jpg",
  accommodations = [],
  activeCategory = "all",
  breadcrumbs = [{ label: "Accommodation" }],
}) {
  return (
    <div>
      <PageHero
        eyebrow="Where To Stay"
        title={title}
        subtitle={subtitle}
        image={heroImage}
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-wrap gap-2 pt-2">
          {ACCOMMODATION_CATEGORIES.map((cat) => {
            const href =
              cat.id === "all" ? "/accommodation" : `/accommodation/${cat.id}`;
            const isActive = activeCategory === cat.id;
            return (
              <Link
                key={cat.id}
                href={href}
                className={`rounded-sm px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "bg-brand-primary text-white"
                    : "border border-white/25 bg-surface-dark/55 text-background/90 backdrop-blur-xs hover:border-brand-ochre hover:text-brand-ochre"
                }`}
              >
                {cat.label}
              </Link>
            );
          })}
        </div>
      </PageHero>

      <section className="section-padding bg-background">
        <div className="container-tourism">
          <AccommodationDirectoryClient
            accommodations={accommodations}
            initialCategory={activeCategory}
            hideCategoryPills={activeCategory !== "all"}
          />
        </div>
      </section>
    </div>
  );
}
