import PageHero from "@/components/ui/PageHero";
import VideoGalleryClient from "@/components/filters/VideoGalleryClient";
import { VIDEO_GALLERY } from "@/data/galleries";

export const metadata = {
  title: "Video Gallery",
  description:
    "Watch destination films, wildlife documentaries, craft profiles, and Eco Retreat visual diaries from Odisha.",
};

export default function VideoGalleryPage() {
  return (
    <div>
      <PageHero
        eyebrow="Films & Visual Features"
        title="Odisha Video Gallery"
        subtitle="Experience sunrise stone carvings, winter migratory marshes, and handloom ateliers in motion."
        image="/images/lagoon-chilika.jpg"
        breadcrumbs={[
          { label: "Media & Updates", href: "/media/photo-gallery" },
          { label: "Video Gallery" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-tourism">
          <VideoGalleryClient videos={VIDEO_GALLERY} />
        </div>
      </section>
    </div>
  );
}
