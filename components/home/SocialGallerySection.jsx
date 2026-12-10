"use client";

import { useState } from "react";
import Image from "next/image";
import { Camera, Expand } from "lucide-react";
import { PHOTO_GALLERY } from "@/data/galleries";
import SectionHeading from "@/components/ui/SectionHeading";
import GalleryLightbox from "@/components/ui/GalleryLightbox";
import TiltPhotoFrame from "@/components/ui/TiltPhotoFrame";
import { SlideReveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

export default function SocialGallerySection() {
  const galleryItems = PHOTO_GALLERY.slice(0, 8);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section className="section-padding bg-background">
      <div className="container-tourism space-y-11">
        <SlideReveal from="left">
          <SectionHeading
            eyebrow="Visual Chronicle"
            title="Captured Across Coast, Forest & Temple"
            subtitle="Editorial photography from our coastal estuaries, sacred courtyards, and highland valleys—click any frame for fullscreen view."
            actionLabel="Full Photo Gallery"
            actionHref="/media/photo-gallery"
          />
        </SlideReveal>

        <StaggerGroup stagger={0.055} className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
          {galleryItems.map((item, idx) => {
            const isWide = idx === 0 || idx === 5;
            return (
              <StaggerItem
                key={item.id}
                x={idx % 2 === 0 ? -40 : 40}
                className={isWide ? "col-span-2 sm:col-span-2" : ""}
              >
              <TiltPhotoFrame
                maxTilt={4}
                scaleOnHover={1.015}
                className={`overflow-hidden rounded-sm border border-border-warm shadow-sm ${
                  isWide ? "aspect-[16/10]" : "aspect-[4/3]"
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
                      isWide
                        ? "(max-width: 640px) 100vw, 50vw"
                        : "(max-width: 640px) 50vw, 25vw"
                    }
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />
                  <div className="overlay-editorial-bottom absolute inset-0 opacity-75 transition-opacity duration-500 group-hover:opacity-90" />
                  <div className="glass-surface-dark absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-sm border border-white/25 text-background opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 scale-95">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div className="glass-surface-dark tilt-depth-layer absolute right-2 bottom-2 left-2 rounded-sm border border-white/15 px-2.5 py-1.5 text-background sm:right-2.5 sm:bottom-2.5 sm:left-2.5 sm:px-3 sm:py-2">
                    <p className="inline-flex items-center gap-1 truncate text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-ochre sm:text-[10px]">
                      <Camera className="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3" />
                      <span className="truncate">{item.location}</span>
                    </p>
                    <p className="mt-0.5 line-clamp-1 font-serif text-xs font-semibold sm:text-base">
                      {item.title}
                    </p>
                  </div>
                </button>
              </TiltPhotoFrame>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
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
