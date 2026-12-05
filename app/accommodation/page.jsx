import AccommodationTemplate from "@/components/templates/AccommodationTemplate";
import { ACCOMMODATIONS } from "@/data/accommodation";

export const metadata = {
  title: "Accommodation & Stays",
  description:
    "Browse OTDC Panthanivas hotels, coastal resorts, forest nature camps, and restored heritage properties across Odisha.",
};

export default function AccommodationPage() {
  return (
    <AccommodationTemplate
      title="Approved Stays Across Odisha"
      subtitle="Choose from coastal OTDC Panthanivas hotels, luxury Eco Retreat tents, community forest nature camps, and restored heritage palaces."
      accommodations={ACCOMMODATIONS}
      activeCategory="all"
      breadcrumbs={[
        { label: "Plan Your Trip", href: "/destinations" },
        { label: "Accommodation" },
      ]}
    />
  );
}
