import { BLOGS } from "@/data/blogs";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/cards/BlogCard";
import { EditorialReveal, ImageClipReveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

export default function StoriesBlogsSection() {
  const leadStory = BLOGS[0];
  const recentPosts = BLOGS.slice(1, 4);

  return (
    <section className="section-padding border-t border-border-warm bg-surface-warm">
      <div className="container-tourism space-y-11">
        <EditorialReveal>
          <SectionHeading
            eyebrow="Travel Journal"
            title="Stories, Trails & Field Notes"
            subtitle="In-depth articles covering seasonal glamping, living craft hamlets, culinary trails, and sacred festivals."
            actionLabel="All Blogs & Stories"
            actionHref="/blogs"
          />
        </EditorialReveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ImageClipReveal className="rounded-sm lg:col-span-6">
            <BlogCard post={leadStory} featured />
          </ImageClipReveal>

          <StaggerGroup className="flex flex-col justify-between gap-4 lg:col-span-6">
            {recentPosts.map((post) => (
              <StaggerItem key={post.slug}>
                <BlogCard post={post} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
