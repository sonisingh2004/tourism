import { BLOGS } from "@/data/blogs";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/cards/BlogCard";

export default function StoriesBlogsSection() {
  const leadStory = BLOGS[0];
  const recentPosts = BLOGS.slice(1, 4);

  return (
    <section className="section-padding border-t border-border-warm bg-surface-warm">
      <div className="container-tourism space-y-10">
        <SectionHeading
          eyebrow="Travel Journal"
          title="Stories, Trails & Field Notes"
          subtitle="In-depth articles covering seasonal glamping, living craft hamlets, culinary trails, and sacred festivals."
          actionLabel="All Blogs & Stories"
          actionHref="/blogs"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <BlogCard post={leadStory} featured />
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            {recentPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
