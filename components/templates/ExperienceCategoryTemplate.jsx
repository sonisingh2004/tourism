import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import DestinationCard from "@/components/cards/DestinationCard";
import BlogCard from "@/components/cards/BlogCard";

export default function ExperienceCategoryTemplate({
  eyebrow,
  title,
  subtitle,
  heroImage,
  introText,
  breadcrumbs = [],
  editorialSections = [],
  featuredHighlights = [],
  destinations = [],
  relatedExperiences = [],
  relatedBlogs = [],
  destinationSectionTitle = "Featured Destinations",
}) {
  return (
    <div>
      {/* Large Editorial Hero */}
      <PageHero
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        image={heroImage}
        breadcrumbs={breadcrumbs}
      />

      {/* Introductory Text & Optional Highlights Strip */}
      <section className="border-b border-border-warm bg-surface-warm py-12 sm:py-16">
        <div className="container-tourism space-y-8">
          <p className="max-w-4xl font-serif text-xl leading-relaxed text-foreground sm:text-2xl">
            {introText}
          </p>

          {featuredHighlights.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-sm border border-border-warm bg-white p-4"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-primary">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Alternating Image / Text Editorial Sections */}
      {editorialSections.length > 0 ? (
        <section className="section-padding bg-white">
          <div className="container-tourism space-y-16">
            {editorialSections.map((sec, idx) => {
              const imageRight = idx % 2 === 1;
              return (
                <div
                  key={sec.heading}
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={`relative aspect-[16/11] overflow-hidden rounded-sm border border-border-warm lg:col-span-6 ${
                      imageRight ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={sec.image}
                      alt={sec.heading}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div
                    className={`space-y-4 lg:col-span-6 ${
                      imageRight ? "lg:order-1" : ""
                    }`}
                  >
                    <span className="font-mono text-xs font-bold text-brand-primary">
                      0{idx + 1}
                    </span>
                    <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                      {sec.heading}
                    </h2>
                    <p className="text-base leading-relaxed text-ink-muted">
                      {sec.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Category-Based Destination Cards */}
      {destinations.length > 0 ? (
        <section className="section-padding border-t border-border-warm bg-surface-sand/55">
          <div className="container-tourism space-y-8">
            <SectionHeading
              eyebrow="Where to Experience"
              title={destinationSectionTitle}
              actionLabel="All Destinations"
              actionHref="/destinations"
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {destinations.map((dest) => (
                <DestinationCard key={dest.slug} destination={dest} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Featured Experiences */}
      {relatedExperiences.length > 0 ? (
        <section className="section-padding border-t border-border-warm bg-white">
          <div className="container-tourism space-y-8">
            <SectionHeading
              eyebrow="Pair With"
              title="Curated Experiences"
              actionLabel="All Experiences"
              actionHref="/experiences"
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedExperiences.map((exp) => (
                <Link
                  key={exp.slug}
                  href={`/experiences/${exp.slug}`}
                  className="group flex flex-col overflow-hidden rounded-sm border border-border-warm bg-surface-warm transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={exp.heroImage}
                      alt={exp.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-primary">
                        {exp.eyebrow}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-bold text-foreground group-hover:text-brand-primary">
                        {exp.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-sm text-ink-muted">
                        {exp.tagline}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-secondary">
                      Discover More <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related Stories & Articles */}
      {relatedBlogs.length > 0 ? (
        <section className="section-padding border-t border-border-warm bg-surface-warm">
          <div className="container-tourism space-y-8">
            <SectionHeading
              eyebrow="Further Reading"
              title="Related Stories & Field Notes"
              actionLabel="All Articles"
              actionHref="/blogs"
            />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {relatedBlogs.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
