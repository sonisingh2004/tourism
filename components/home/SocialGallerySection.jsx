"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Camera, Expand } from "lucide-react";
import { PHOTO_GALLERY } from "@/data/galleries";
import SectionHeading from "@/components/ui/SectionHeading";
import GalleryLightbox from "@/components/ui/GalleryLightbox";
import { ClipReveal } from "@/components/ui/MotionPrimitives";

const GALLERY_IDS = [
  "ph-1",
  "ph-2",
  "ph-3",
  "ph-6",
  "ph-7",
  "ph-4",
  "ph-8",
  "ph-12",
  "ph-9",
];

const MASONRY_ASPECTS = [
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-square",
];

export default function SocialGallerySection() {
  const galleryItems = useMemo(
    () =>
      GALLERY_IDS.map((id) => PHOTO_GALLERY.find((item) => item.id === id)).filter(
        Boolean
      ),
    []
  );
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section
      id="gallery"
      aria-label="Odisha photo gallery"
      className="bg-luminous-white section-padding relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="glow-orb top-1/3 -left-24 h-80 w-80 bg-brand-primary-bright/20"
      />
      <div
        aria-hidden="true"
        className="glow-orb right-0 bottom-10 h-80 w-80 bg-brand-gold-bright/30"
      />

      <div className="container-tourism relative z-10">
        <SectionHeading
          eyebrow="The Photo Gallery"
          title="Odisha, Frame by Frame."
          subtitle="Temples at first light, quiet mangrove waterways, classical dance and living craft—an editorial portrait of Odisha's people and places."
          actionLabel="Full Photo Gallery"
          actionHref="/media/photo-gallery"
        />

        {/* Editorial masonry via CSS columns with varied aspect ratios */}
        <div className="mt-11 columns-2 gap-3.5 sm:gap-4 lg:mt-16 lg:columns-3">
          {galleryItems.map((item, idx) => (
            <ClipReveal
              key={item.id}
              variant={idx % 3 === 1 ? "down" : "up"}
              delay={(idx % 3) * 0.08}
              className="mb-3.5 break-inside-avoid sm:mb-4"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open photo: ${item.title}`}
                className="group hover-glow relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-white/70 bg-surface-dark text-left shadow-[0_24px_50px_-30px_rgba(21,43,60,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                <div className={`relative w-full ${MASONRY_ASPECTS[idx % MASONRY_ASPECTS.length]}`}>
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    className="img-vivid object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#04101A]/90 via-[#04101A]/26 to-transparent transition-opacity duration-500 group-hover:from-[#04101A]/95"
                />

                <span className="glass-pill absolute top-3 right-3 flex h-9 w-9 translate-y-1 items-center justify-center text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>

                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-[#07141F]/45 p-3 text-white backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 sm:inset-x-3.5 sm:bottom-3.5 sm:p-3.5">
                  <p className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold-bright/35 bg-brand-gold-bright/15 px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-brand-gold-bright">
                    <Camera className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.location}</span>
                  </p>
                  <h3 className="mt-1.5 font-serif text-lg font-medium leading-tight text-white sm:text-xl">
                    {item.title}
                  </h3>
                </div>
              </button>
            </ClipReveal>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={galleryItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
