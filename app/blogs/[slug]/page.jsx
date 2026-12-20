import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/cards/BlogCard";
import { BLOGS, getBlogBySlug } from "@/data/blogs";

export const instant = false;

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const relatedPosts = BLOGS.filter((b) => b.slug !== post.slug).slice(0, 2);

  return (
    <div>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        subtitle={post.excerpt}
        image={post.image}
        breadcrumbs={[
          { label: "Blogs", href: "/blogs" },
          { label: post.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-white/90 sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4 text-brand-ochre" />
            By {post.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-brand-ochre" />
            {post.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-brand-ochre" />
            {post.readTime}
          </span>
        </div>
      </PageHero>

      <article className="section-padding bg-background">
        <div className="container-tourism max-w-3xl space-y-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-border-warm">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="space-y-5 text-base leading-relaxed text-foreground sm:text-lg">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="border-t border-border-warm pt-6">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to All Articles</span>
            </Link>
          </div>
        </div>
      </article>

      <section className="section-padding border-t border-border-warm bg-surface-warm">
        <div className="container-tourism space-y-8">
          <SectionHeading
            eyebrow="Continue Reading"
            title="More Travel Stories"
            actionLabel="All Blogs"
            actionHref="/blogs"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {relatedPosts.map((rel) => (
              <BlogCard key={rel.slug} post={rel} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
