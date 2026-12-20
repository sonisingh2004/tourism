import { notFound } from "next/navigation";
import AccommodationTemplate from "@/components/templates/AccommodationTemplate";
import { ACCOMMODATIONS, ACCOMMODATION_CATEGORIES } from "@/data/accommodation";

export const instant = false;

const CATEGORY_COPY = {
  hotels: {
    title: "Hotels & OTDC Panthanivas",
    subtitle: "Comfortable city and seaside hospitality hubs across Bhubaneswar, Puri, and Chilika Lagoon.",
    heroImage: "/images/coastal-beach-sunrise.jpg",
  },
  resorts: {
    title: "Coastal & Eco Resorts",
    subtitle: "Beachfront resorts and seasonal Eco Retreat luxury glamping suites.",
    heroImage: "/images/eco-retreat-camp.jpg",
  },
  "nature-camps": {
    title: "Ecotourism Nature Camps",
    subtitle: "Community-managed forest cottages in Similipal, Bhitarkanika, and Satkosia Gorge.",
    heroImage: "/images/wildlife-mangrove.jpg",
  },
  "heritage-properties": {
    title: "Heritage Properties & Palaces",
    subtitle: "Boutique royal estates and historic mansions steeped in regional artistry.",
    heroImage: "/images/temple-city-heritage.jpg",
  },
};

export function generateStaticParams() {
  return ACCOMMODATION_CATEGORIES.filter((c) => c.id !== "all").map((c) => ({
    category: c.id,
  }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const info = CATEGORY_COPY[category];
  if (!info) return { title: "Accommodation Category Not Found" };
  return {
    title: info.title,
    description: info.subtitle,
  };
}

export default async function AccommodationCategoryPage({ params }) {
  const { category } = await params;
  const info = CATEGORY_COPY[category];
  if (!info) notFound();

  const filtered = ACCOMMODATIONS.filter((a) => a.category === category);

  return (
    <AccommodationTemplate
      title={info.title}
      subtitle={info.subtitle}
      heroImage={info.heroImage}
      accommodations={filtered}
      activeCategory={category}
      breadcrumbs={[
        { label: "Accommodation", href: "/accommodation" },
        { label: info.title },
      ]}
    />
  );
}
