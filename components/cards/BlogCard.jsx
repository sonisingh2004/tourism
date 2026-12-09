import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";

export default function BlogCard({ post, featured = false }) {
  if (featured) {
    return (
      <article className="group relative flex h-full min-h-[410px] flex-col justify-end overflow-hidden rounded-sm border border-border-warm shadow-sm">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <div className="overlay-editorial-bottom absolute inset-0" />
        <div className="relative z-10 space-y-3.5 p-6 text-background sm:p-8">
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ochre">
            <span>{post.category}</span>
            <span className="text-white/40">•</span>
            <span className="inline-flex items-center gap-1 text-background/85">
              <Clock className="h-3 w-3 text-brand-ochre" />
              {post.readTime}
            </span>
          </div>
          <Link href={`/blogs/${post.slug}`} className="block">
            <h3 className="font-serif text-3xl font-semibold leading-tight text-background transition-colors group-hover:text-brand-ochre sm:text-[2.15rem]">
              {post.title}
            </h3>
          </Link>
          <p className="max-w-xl text-sm leading-relaxed text-background/85">
            {post.excerpt}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-3 text-xs text-background/80">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-brand-ochre" />
              <span>
                {post.author} · {post.publishedAt}
              </span>
            </span>
            <Link
              href={`/blogs/${post.slug}`}
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-ochre hover:text-background"
            >
              <span>Read Full Story</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card-editorial group flex gap-4 rounded-sm border border-border-warm bg-surface-card p-4">
      <Link
        href={`/blogs/${post.slug}`}
        className="relative h-26 w-28 shrink-0 overflow-hidden rounded-sm sm:h-28 sm:w-34"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="140px"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex flex-1 flex-col justify-between py-0.5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
            <span>{post.category}</span>
            <span className="inline-flex items-center gap-1 font-medium normal-case tracking-normal text-ink-muted">
              <Clock className="h-3 w-3 text-brand-secondary" />
              {post.readTime}
            </span>
          </div>
          <Link href={`/blogs/${post.slug}`}>
            <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-primary sm:text-xl">
              {post.title}
            </h3>
          </Link>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-ink-muted">
          <span>
            By {post.author} · {post.publishedAt}
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-brand-secondary opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
      </div>
    </article>
  );
}
