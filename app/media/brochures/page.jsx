import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { BROCHURES } from "@/data/galleries";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Brochures & Pocket Guides",
  description:
    "Explore curated digital brochures covering Odisha's Golden Triangle, Ecotourism Nature Camps, Handlooms, and Eastern Ghats.",
};

export default function BrochuresPage() {
  return (
    <div>
      <PageHero
        eyebrow="Publications"
        title="Travel Brochures & Circuit Guides"
        subtitle="Pocket itineraries, regional distance directories, wildlife reserve guides, and craft trail booklets."
        image="/images/crafts-handloom.jpg"
        breadcrumbs={[
          { label: "Media & Updates", href: "/media/photo-gallery" },
          { label: "Brochures" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-tourism grid grid-cols-1 gap-6 md:grid-cols-2">
          {BROCHURES.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col overflow-hidden rounded-sm border border-border-warm bg-surface-warm sm:flex-row"
            >
              <div className="relative aspect-[4/3] w-full shrink-0 sm:aspect-auto sm:w-48">
                <Image
                  src={doc.image}
                  alt={doc.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 200px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-primary">
                    <FileText className="h-3.5 w-3.5" />
                    <span>{doc.pages} • {doc.size}</span>
                  </p>
                  <h2 className="font-serif text-xl font-bold text-foreground">
                    {doc.title}
                  </h2>
                  <p className="text-sm text-ink-muted">{doc.description}</p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 pt-2">
                  <Button href="/travel-guides/tourist-map" variant="secondary" size="sm">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Explore Online Guide</span>
                  </Button>
                  <Link
                    href="/destinations"
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-primary"
                  >
                    <span>View Destinations</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
