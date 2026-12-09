import PageHero from "@/components/ui/PageHero";
import BlogsDirectoryClient from "@/components/filters/BlogsDirectoryClient";
import { BLOGS } from "@/data/blogs";

export const metadata = {
  title: "Blogs & Travel Journal",
  description:
    "Read editorial stories, cultural guides, wildlife field notes, and culinary trails across Odisha.",
};

export default function BlogsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Editorial Journal"
        title="Odisha Travel Blogs & Stories"
        subtitle="Explore deep dives on classical festivals, temple gastronomy, Raghurajpur art, and community conservation."
        image="/images/cuisine-thali.jpg"
        breadcrumbs={[
          { label: "Media & Updates", href: "/blogs" },
          { label: "Blogs" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-tourism">
          <BlogsDirectoryClient posts={BLOGS} />
        </div>
      </section>
    </div>
  );
}
