"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import GalleryLightbox from "@/components/ui/GalleryLightbox";
import TiltPhotoFrame from "@/components/ui/TiltPhotoFrame";

export default function InteractiveGalleryGrid({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(null);

  if (!items.length) return null;

  const lightboxItems = items.map((item) => ({
    src: item.src,
    title: item.title || item.caption || "Destination Photograph",
    location: item.location,
    category: item.category,
  }));

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {items.map((item, idx) => (
          <TiltPhotoFrame
            key={`${item.src}-${idx}`}
            maxTilt={4.2}
            scaleOnHover={1.015}
            className="aspect-[4/3] overflow-hidden rounded-sm border border-border-warm shadow-sm"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View photograph: ${item.caption || item.title || idx + 1}`}
              className="group relative h-full w-full overflow-hidden text-left cursor-pointer"
            >
              <Image
                src={item.src}
                alt={item.caption || item.title || "Gallery view"}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="glass-surface-dark absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-sm border border-white/25 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              {item.caption || item.title ? (
                <p className="glass-surface-dark tilt-depth-layer absolute right-2.5 bottom-2.5 left-2.5 rounded-sm border border-white/15 px-3 py-1.5 text-xs font-medium text-white">
                  {item.caption || item.title}
                </p>
              ) : null}
            </button>
          </TiltPhotoFrame>
        ))}
      </div>

      <GalleryLightbox
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={(nextIdx) => setActiveIndex(nextIdx)}
      />
    </>
  );
}
