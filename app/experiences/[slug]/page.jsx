import { notFound } from "next/navigation";
import ExperienceCategoryTemplate from "@/components/templates/ExperienceCategoryTemplate";
import { EXPERIENCES, getExperienceBySlug } from "@/data/experiences";
import { getDestinationBySlug } from "@/data/destinations";
import { getBlogBySlug } from "@/data/blogs";

export const instant = false;

export function generateStaticParams() {
  return EXPERIENCES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const experience = getExperienceBySlug(slug);
  if (!experience) return { title: "Experience Not Found" };
  return {
    title: experience.title,
    description: experience.summary,
  };
}

export default async function ExperienceDetailPage({ params }) {
  const { slug } = await params;
  const experience = getExperienceBySlug(slug);
  if (!experience) notFound();

  const destinations = (experience.relatedDestinationSlugs || [])
    .map((destSlug) => getDestinationBySlug(destSlug))
    .filter(Boolean);

  const otherExperiences = EXPERIENCES.filter(
    (e) => e.slug !== experience.slug
  ).slice(0, 3);

  const relatedBlogs = (experience.relatedBlogSlugs || [])
    .map((blogSlug) => getBlogBySlug(blogSlug))
    .filter(Boolean);

  return (
    <ExperienceCategoryTemplate
      eyebrow={experience.eyebrow}
      title={experience.title}
      subtitle={experience.tagline}
      heroImage={experience.heroImage}
      introText={experience.summary}
      breadcrumbs={[
        { label: "Experiences", href: "/experiences" },
        { label: experience.title },
      ]}
      featuredHighlights={experience.featuredHighlights}
      editorialSections={experience.editorialSections}
      destinations={destinations}
      relatedExperiences={otherExperiences}
      relatedBlogs={relatedBlogs}
      destinationSectionTitle={`Top Destinations for ${experience.title}`}
    />
  );
}
