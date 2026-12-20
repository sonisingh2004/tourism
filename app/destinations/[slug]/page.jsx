import { notFound } from "next/navigation";
import DestinationDetailTemplate from "@/components/templates/DestinationDetailTemplate";
import { DESTINATIONS, getDestinationBySlug } from "@/data/destinations";
import { EXPERIENCES } from "@/data/experiences";

export const instant = false;

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) return { title: "Destination Not Found" };
  return {
    title: destination.name,
    description: destination.shortDescription,
  };
}

export default async function DestinationDetailPage({ params }) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  const relatedDestinations = (destination.relatedDestinationSlugs || [])
    .map((relSlug) => getDestinationBySlug(relSlug))
    .filter(Boolean);

  const relatedExperiences = (destination.relatedExperienceSlugs || [])
    .map((expSlug) => EXPERIENCES.find((e) => e.slug === expSlug))
    .filter(Boolean);

  return (
    <DestinationDetailTemplate
      destination={destination}
      relatedDestinations={relatedDestinations}
      relatedExperiences={relatedExperiences}
    />
  );
}
