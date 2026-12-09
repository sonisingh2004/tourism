import PageHero from "@/components/ui/PageHero";
import BlogCard from "@/components/cards/BlogCard";
import { BLOGS } from "@/data/blogs";

export const metadata = {
  title: "Travel Stories",
  description:
    "First-person travel narratives exploring Odisha's glamping coasts, craft villages, cuisine trails, and dawn marshes.",
};

export default function TravelStoriesPage() {
  const stories = BLOGS.filter((b) => b.isTravelStory);
  const [leadStory, ...restStories] = stories;

  return (
    <div>
      <PageHero
        eyebrow="Field Dispatches"
        title="Odisha Travel Stories"
        subtitle="Unhurried journals from coastal lagoons, painted craft lanes, and Eastern Ghats valleys."
        image="/images/eco-retreat-camp.jpg"
        breadcrumbs={[
          { label: "Media & Updates", href: "/blogs" },
          { label: "Travel Stories" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-tourism space-y-10">
          {leadStory ? <BlogCard post={leadStory} featured /> : null}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {restStories.map((story) => (
              <BlogCard key={story.slug} post={story} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
