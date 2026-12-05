import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { EXPERIENCES } from "@/data/experiences";
import { BLOGS } from "@/data/blogs";
import BlogCard from "@/components/cards/BlogCard";

export const metadata = {
  title: "Curated Experiences",
  description:
    "Discover festivals, Odia cuisine, ecotourism nature camps, artisan villages, classical dance, guided walks, and outdoor adventures.",
};

export default function ExperiencesOverviewPage() {
  return (
    <div>
      <PageHero
        eyebrow="What To Do"
        title="Experiences Across Odisha"
        subtitle="Go beyond sightseeing with living festival traditions, temple kitchens, mangrove safaris, artisan lanes, and coastal adventures."
        image="/images/dance-festival.jpg"
        breadcrumbs={[{ label: "Experiences" }]}
      />

      <section className="section-padding bg-white">
        <div className="container-tourism space-y-10">
          <SectionHeading
            eyebrow="Eight Signature Themes"
            title="Choose Your Way to Experience Odisha"
            subtitle="Each theme opens editorial guides, destination pairings, and practical planning tips."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERIENCES.map((exp, idx) => (
              <Link
                key={exp.slug}
                href={`/experiences/${exp.slug}`}
                className="group flex flex-col overflow-hidden rounded-sm border border-border-warm bg-white transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={exp.heroImage}
                    alt={exp.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-sm bg-black/55 px-2 py-0.5 font-mono text-[11px] font-bold text-brand-ochre">
                    0{idx + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-primary">
                      {exp.eyebrow}
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-bold text-foreground group-hover:text-brand-primary">
                      {exp.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-ink-muted">
                      {exp.tagline}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-secondary">
                    Explore Theme <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border-warm bg-surface-warm">
        <div className="container-tourism space-y-8">
          <SectionHeading
            eyebrow="Travel Stories"
            title="Stories From the Trail"
            actionLabel="All Stories & Blogs"
            actionHref="/blogs"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {BLOGS.slice(0, 4).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
