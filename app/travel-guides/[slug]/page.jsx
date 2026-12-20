import { notFound } from "next/navigation";
import TravelGuideTemplate from "@/components/templates/TravelGuideTemplate";
import { TRAVEL_GUIDES, getTravelGuideBySlug } from "@/data/travelGuides";

export const instant = false;

export function generateStaticParams() {
  return TRAVEL_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getTravelGuideBySlug(slug);
  if (!guide) return { title: "Travel Guide Not Found" };
  return {
    title: guide.title,
    description: guide.summary,
  };
}

export default async function TravelGuidePage({ params }) {
  const { slug } = await params;
  const guide = getTravelGuideBySlug(slug);
  if (!guide) notFound();

  const relatedGuides = (guide.relatedGuideSlugs || [])
    .map((relSlug) => getTravelGuideBySlug(relSlug))
    .filter(Boolean);

  return <TravelGuideTemplate guide={guide} relatedGuides={relatedGuides} />;
}
