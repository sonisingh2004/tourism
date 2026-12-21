import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { BLOGS } from "@/data/blogs";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  ClipReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import SpotlightCard from "@/components/ui/SpotlightCard";

const IMAGE_MOTION =
  "img-vivid object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]";

export default function StoriesBlogsSection() {
  const leadStory = BLOGS[0];
  const supportingStories = BLOGS.slice(1, 3);

  if (!leadStory) return null;

  return (
    <section
      id="stories"
      aria-label="Travel stories and journal"
      className="bg-luminous-ivory section-padding relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="glow-orb top-16 right-[8%] h-80 w-80 bg-brand-gold-bright/35"
      />

      <div className="container-tourism relative z-10">
        <SectionHeading
          eyebrow="Travel Journal"
          title="Stories That Inspire the Journey."
          accent="Inspire the Journey."
          subtitle="Field notes, cultural guides and slow-travel dispatches from across Odisha—written to help you see deeper."
          actionLabel="All Stories & Blogs"
          actionHref="/blogs"
        />

        <div className="mt-11 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Featured story */}
          <article className="group lg:col-span-7">
            <ClipReveal variant="up">
              <SpotlightCard className="rounded-3xl rb-glare">
              <Link
                href={`/blogs/${leadStory.slug}`}
                aria-label={`Read story: ${leadStory.title}`}
                className="hover-glow relative block aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/70 bg-surface-dark shadow-[0_34px_74px_-38px_rgba(21,43,60,0.6)]"
              >
                <Image
                  src={leadStory.image}
                  alt={leadStory.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className={IMAGE_MOTION}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#071426]/68 via-[#071426]/16 to-transparent"
                />
                <span className="absolute top-5 left-5 rounded-full border border-white/45 bg-gradient-to-r from-[#FCD34D] via-[#FB923C] to-[#E85D22] px-3.5 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#0F172A] shadow-[0_12px_28px_-12px_rgba(249,115,22,0.82)]">
                  Featured Story
                </span>
              </Link>
              </SpotlightCard>
            </ClipReveal>

            <div className="mt-6 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-brand-primary/25 bg-white/80 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-brand-primary-dark backdrop-blur-md">
                  {leadStory.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-muted">
                  <Clock className="h-3.5 w-3.5 text-brand-primary" />
                  {leadStory.readTime}
                </span>
              </div>

              <Link href={`/blogs/${leadStory.slug}`} className="block">
                <h3 className="font-serif text-[clamp(1.9rem,1.55rem+1.35vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.015em] text-foreground transition-colors duration-300 group-hover:text-brand-primary">
                  {leadStory.title}
                </h3>
              </Link>

              <p className="max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                {leadStory.excerpt}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-[11px] text-ink-muted">
                  By{" "}
                  <span className="font-semibold text-foreground">
                    {leadStory.author}
                  </span>{" "}
                  · {leadStory.publishedAt}
                </p>
                <Link
                  href={`/blogs/${leadStory.slug}`}
                  className="rb-star-border group/link inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-gradient-to-r from-[#FCD34D] via-[#FB923C] to-[#E85D22] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0F172A] shadow-[0_12px_28px_-14px_rgba(249,115,22,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-[1.05]"
                >
                  <span>Read Story</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Supporting stories */}
          <StaggerGroup stagger={0.1} className="flex flex-col justify-between gap-5 lg:col-span-5">
            {supportingStories.map((post) => (
              <StaggerItem key={post.slug} y={24}>
                <article className="hover-glow group flex flex-col gap-4 rounded-2xl border border-white/80 bg-white/68 p-4 shadow-[0_22px_50px_-34px_rgba(21,43,60,0.45)] backdrop-blur-xl sm:flex-row sm:items-start sm:p-5">
                  <div className="order-2 flex-1 sm:order-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-brand-primary/25 bg-white/85 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary-dark">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-ink-muted">
                        <Clock className="h-3 w-3 text-brand-primary" />
                        {post.readTime}
                      </span>
                    </div>

                    <Link href={`/blogs/${post.slug}`} className="mt-2.5 block">
                      <h3 className="font-serif text-[1.5rem] font-medium leading-[1.16] text-foreground transition-colors duration-300 group-hover:text-brand-primary">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-ink-muted">
                      {post.excerpt}
                    </p>

                    <div className="mt-3.5 flex items-center justify-between gap-3">
                      <span className="text-[10.5px] text-ink-muted">
                        {post.author} · {post.publishedAt}
                      </span>
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="rb-star-border inline-flex shrink-0 items-center gap-1.5 rounded-full border border-brand-primary/20 bg-white/85 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-primary-dark transition-colors duration-300 hover:border-brand-primary/45 hover:text-brand-primary"
                      >
                        <span>Read Story</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>

                  <Link
                    href={`/blogs/${post.slug}`}
                    aria-label={`Read story: ${post.title}`}
                    className="relative order-1 block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-surface-dark sm:order-2 sm:aspect-square sm:w-[7.5rem] lg:w-[8.5rem]"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="160px"
                      className={IMAGE_MOTION}
                    />
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
