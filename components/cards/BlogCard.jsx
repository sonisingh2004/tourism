import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

export default function BlogCard({ post, featured = false }) {
  if (featured) {
    return (
      <article className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-sm border border-border-warm">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        <div className="relative z-10 space-y-3 p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ochre">
            <span>{post.category}</span>
            <span className="text-white/40">•</span>
            <span className="text-white/85">{post.readTime}</span>
          </div>
          <Link href={`/blogs/${post.slug}`} className="block">
            <h3 className="font-serif text-2xl font-semibold leading-snug text-white transition-colors group-hover:text-brand-ochre sm:text-3xl">
              {post.title}
            </h3>
          </Link>
          <p className="max-w-xl text-sm leading-relaxed text-white/80">
            {post.excerpt}
          </p>
          <Link
            href={`/blogs/${post.slug}`}
            className="inline-flex items-center gap-2 pt-1 text-xs font-bold uppercase tracking-wider text-brand-ochre hover:text-white"
          >
            <span>Read Full Story</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex gap-4 rounded-sm border border-border-warm bg-white p-3.5 transition-shadow duration-300 hover:shadow-md">
      <Link
        href={`/blogs/${post.slug}`}
        className="relative h-24 w-28 shrink-0 overflow-hidden rounded-sm sm:h-28 sm:w-32"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="140px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col justify-between py-0.5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-primary">
            <span>{post.category}</span>
            <span className="inline-flex items-center gap-1 font-medium normal-case tracking-normal text-ink-muted">
              <Clock className="h-3 w-3" />
              {post.readTime}
            </span>
          </div>
          <Link href={`/blogs/${post.slug}`}>
            <h3 className="mt-1 font-serif text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-primary sm:text-lg">
              {post.title}
            </h3>
          </Link>
        </div>
        <p className="mt-1 text-xs text-ink-muted">
          By {post.author} • {post.publishedAt}
        </p>
      </div>
    </article>
  );
}
