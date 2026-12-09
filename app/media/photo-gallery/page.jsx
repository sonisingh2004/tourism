import PageHero from "@/components/ui/PageHero";
import PhotoGalleryClient from "@/components/filters/PhotoGalleryClient";
import { PHOTO_GALLERY } from "@/data/galleries";

export const metadata = {
  title: "Photo Gallery",
  description:
    "Explore curated photography of Odisha temples, Golden Beach, Chilika Lagoon, waterfalls, classical dance, and living crafts.",
};

export default function PhotoGalleryPage() {
  return (
    <div>
      <PageHero
        eyebrow="Media & Visual Archive"
        title="Odisha Photo Gallery"
        subtitle="Filter high-resolution frames across heritage monuments, coastal lagoons, forest reserves, and living traditions."
        image="/images/hero-sun-temple.jpg"
        breadcrumbs={[
          { label: "Media & Updates", href: "/media/photo-gallery" },
          { label: "Photo Gallery" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-tourism">
          <PhotoGalleryClient photos={PHOTO_GALLERY} />
        </div>
      </section>
    </div>
  );
}
