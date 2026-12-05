import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DISCOVERY_FEATURED_BLOCKS } from "@/data/home";
import SectionHeading from "@/components/ui/SectionHeading";

export default function DestinationDiscoverySection() {
  const [primaryBlock, secondBlock, thirdBlock, fourthBlock] =
    DISCOVERY_FEATURED_BLOCKS;

  return (
    <section className="section-padding bg-white">
      <div className="container-tourism space-y-10">
        <SectionHeading
          eyebrow="Discover Odisha"
          title="Landscapes Carved by Time & Coastline"
          subtitle="From soaring Kalinga temple spires and mangrove creeks to living handloom clusters and pine ridges."
          actionLabel="Explore All Themes"
          actionHref="/destinations"
        />

        {/* Editorial Asymmetric Mosaic */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Tall Feature */}
          <Link
            href={primaryBlock.href}
            className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-sm lg:col-span-5 lg:min-h-[520px]"
          >
            <Image
              src={primaryBlock.image}
              alt={primaryBlock.title}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="relative z-10 space-y-2.5 p-6 text-white sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-ochre">
                  {primaryBlock.tag} • {primaryBlock.count}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-white/15 transition-colors group-hover:bg-brand-primary">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold leading-snug sm:text-3xl">
                {primaryBlock.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/80">
                {primaryBlock.description}
              </p>
            </div>
          </Link>

          {/* Right Staggered Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {/* Wide Top Card */}
            <Link
              href={secondBlock.href}
              className="group relative flex min-h-[250px] flex-col justify-end overflow-hidden rounded-sm sm:col-span-2"
            >
              <Image
                src={secondBlock.image}
                alt={secondBlock.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="relative z-10 flex items-end justify-between gap-4 p-6 text-white">
                <div className="max-w-lg space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-ochre">
                    {secondBlock.tag} • {secondBlock.count}
                  </span>
                  <h3 className="font-serif text-2xl font-bold">
                    {secondBlock.title}
                  </h3>
                  <p className="text-sm text-white/80">
                    {secondBlock.description}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-white/15 transition-colors group-hover:bg-brand-primary">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>

            {/* Bottom Two Cards */}
            {[thirdBlock, fourthBlock].map((block) => (
              <Link
                key={block.id}
                href={block.href}
                className="group relative flex min-h-[250px] flex-col justify-end overflow-hidden rounded-sm"
              >
                <Image
                  src={block.image}
                  alt={block.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 28vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="relative z-10 space-y-1.5 p-5 text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-ochre">
                      {block.tag}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-white/15 transition-colors group-hover:bg-brand-primary">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold leading-snug">
                    {block.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-white/80">
                    {block.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
