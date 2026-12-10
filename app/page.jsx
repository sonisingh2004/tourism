import HeroSlider from "@/components/home/HeroSlider";
import AnnouncementTicker from "@/components/home/AnnouncementTicker";
import UpcomingEventsSection from "@/components/home/UpcomingEventsSection";
import DestinationDiscoverySection from "@/components/home/DestinationDiscoverySection";
import TrendingDestinationsSection from "@/components/home/TrendingDestinationsSection";
import CuratedExperiencesSection from "@/components/home/CuratedExperiencesSection";
import CategoryDiscoverySection from "@/components/home/CategoryDiscoverySection";
import RegionalExplorerSection from "@/components/home/RegionalExplorerSection";
import InteractiveMapSection from "@/components/home/InteractiveMapSection";
import CulturalCalendarSection from "@/components/home/CulturalCalendarSection";
import SocialGallerySection from "@/components/home/SocialGallerySection";
import StoriesBlogsSection from "@/components/home/StoriesBlogsSection";
import NewsletterSection from "@/components/home/NewsletterSection";

export const metadata = {
  title: "Odisha Vacations — Explore Odisha, India's Best Kept Secret",
  description:
    "Curated Odisha tour packages, heritage temples, beaches, wildlife sanctuaries, tribal culture, festivals, and travel guides by Odisha Vacations Services Pvt. Ltd.",
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <AnnouncementTicker />
      <div className="overflow-x-clip">
        <UpcomingEventsSection />
        <DestinationDiscoverySection />
        <TrendingDestinationsSection />
        <CuratedExperiencesSection />
        <CategoryDiscoverySection />
        <RegionalExplorerSection />
        <InteractiveMapSection />
        <CulturalCalendarSection />
        <SocialGallerySection />
        <StoriesBlogsSection />
        <NewsletterSection />
      </div>
    </>
  );
}
