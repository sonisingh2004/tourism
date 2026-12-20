import { notFound } from "next/navigation";
import ExperienceCategoryTemplate from "@/components/templates/ExperienceCategoryTemplate";
import { DISCOVER_CATEGORIES } from "@/data/categories";
import { getDestinationsByDiscoverSlug } from "@/data/destinations";
import { EXPERIENCES } from "@/data/experiences";
import { BLOGS } from "@/data/blogs";

export const instant = false;

export function generateStaticParams() {
  return DISCOVER_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const cat = DISCOVER_CATEGORIES.find((c) => c.slug === category);
  if (!cat) return { title: "Category Not Found" };
  return {
    title: cat.title,
    description: cat.subtitle,
  };
}

export default async function DiscoverCategoryPage({ params }) {
  const { category } = await params;
  const cat = DISCOVER_CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();

  const destinations = getDestinationsByDiscoverSlug(cat.slug);
  const relatedExperiences = (cat.relatedExperienceSlugs || [])
    .map((expSlug) => EXPERIENCES.find((e) => e.slug === expSlug))
    .filter(Boolean);
  const relatedBlogs = BLOGS.slice(0, 2);

  return (
    <ExperienceCategoryTemplate
      eyebrow={cat.eyebrow}
      title={cat.title}
      subtitle={cat.subtitle}
      heroImage={cat.heroImage}
      introText={cat.description}
      breadcrumbs={[
        { label: "Discover", href: "/destinations" },
        { label: cat.title },
      ]}
      editorialSections={cat.editorialSections}
      destinations={destinations}
      relatedExperiences={relatedExperiences}
      relatedBlogs={relatedBlogs}
      destinationSectionTitle={`Destinations for ${cat.title}`}
    />
  );
}
