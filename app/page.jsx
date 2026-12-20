import CinematicHero from "@/components/home/CinematicHero";
import AnnouncementTicker from "@/components/home/AnnouncementTicker";
import BrandStorySection from "@/components/home/BrandStorySection";
import DestinationDiscoverySection from "@/components/home/DestinationDiscoverySection";
import CuratedExperiencesSection from "@/components/home/CuratedExperiencesSection";
import InteractiveMapSection from "@/components/home/InteractiveMapSection";
import RegionalExplorerSection from "@/components/home/RegionalExplorerSection";
import ChaptersSection from "@/components/home/ChaptersSection";
import UpcomingEventsSection from "@/components/home/UpcomingEventsSection";
import CulturalCalendarSection from "@/components/home/CulturalCalendarSection";
import VirtualExperienceSection from "@/components/home/VirtualExperienceSection";
import SocialGallerySection from "@/components/home/SocialGallerySection";
import StoriesBlogsSection from "@/components/home/StoriesBlogsSection";
import NewsletterSection from "@/components/home/NewsletterSection";

export const metadata = {
  title: "Odisha Vacations — Discover the Soul of Odisha",
  description:
    "From ancient architectural wonders and sacred coastlines to untouched forests and vibrant cultural traditions, discover the extraordinary beauty of Odisha with Odisha Vacations.",
};

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <AnnouncementTicker />
      <div className="overflow-x-clip">
        <BrandStorySection />
        <DestinationDiscoverySection />
        <CuratedExperiencesSection />
        <InteractiveMapSection />
        <RegionalExplorerSection />
        <ChaptersSection />
        <UpcomingEventsSection />
        <CulturalCalendarSection />
        <VirtualExperienceSection />
        <SocialGallerySection />
        <StoriesBlogsSection />
        <NewsletterSection />
      </div>
    </>
  );
}
