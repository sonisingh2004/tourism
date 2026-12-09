"use client";

import { useState } from "react";
import Image from "next/image";
import { Camera, Expand } from "lucide-react";
import { PHOTO_GALLERY } from "@/data/galleries";
import SectionHeading from "@/components/ui/SectionHeading";
import GalleryLightbox from "@/components/ui/GalleryLightbox";
import TiltPhotoFrame from "@/components/ui/TiltPhotoFrame";

export default function SocialGallerySection() {
  const galleryItems = PHOTO_GALLERY.slice(0, 8);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section className="section-padding bg-white">
      <div className="container-tourism space-y-10">
        <SectionHeading
          eyebrow="#OdishaTourism"
          title="Captured Across Coast, Forest & Temple"
          subtitle="Visual dispatches from travelers and photographers—click any frame to open full-screen gallery view."
          actionLabel="Full Photo Gallery"
          actionHref="/media/photo-gallery"
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {galleryItems.map((item, idx) => {
            const isTall = idx === 0 || idx === 5;
            return (
              <TiltPhotoFrame
                key={item.id}
                maxTilt={4.5}
                scaleOnHover={1.018}
                className={`overflow-hidden rounded-sm border border-border-warm shadow-sm ${
                  isTall
                    ? "col-span-2 aspect-[16/10] sm:col-span-2"
                    : "aspect-[4/3]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open photo: ${item.title}`}
                  className="group relative h-full w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-brand-primary cursor-pointer"
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes={
                      isTall
                        ? "(max-width: 640px) 100vw, 50vw"
                        : "(max-width: 640px) 50vw, 25vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="glass-surface-dark absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-sm border border-white/25 text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div className="glass-surface-dark tilt-depth-layer absolute right-2.5 bottom-2.5 left-2.5 rounded-sm border border-white/15 px-3 py-2 text-white">
                    <p className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-ochre">
                      <Camera className="h-3 w-3" />
                      <span>{item.location}</span>
                    </p>
                    <p className="mt-0.5 line-clamp-1 font-serif text-sm font-semibold sm:text-base">
                      {item.title}
                    </p>
                  </div>
                </button>
              </TiltPhotoFrame>
            );
          })}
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
