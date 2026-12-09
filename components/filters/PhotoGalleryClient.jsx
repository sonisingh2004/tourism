"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Camera, Expand } from "lucide-react";
import GalleryLightbox from "@/components/ui/GalleryLightbox";
import TiltPhotoFrame from "@/components/ui/TiltPhotoFrame";

const GALLERY_FILTERS = ["All", "Heritage", "Coast", "Nature", "Culture"];

export default function PhotoGalleryClient({ photos = [] }) {
  const [category, setCategory] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered = useMemo(() => {
    if (category === "All") return photos;
    return photos.filter((p) => p.category === category);
  }, [photos, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2 border-b border-border-warm pb-4">
        {GALLERY_FILTERS.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLightboxIdx(null);
              }}
              className={`rounded-sm px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                active
                  ? "bg-brand-primary text-white"
                  : "border border-border-warm bg-surface-warm text-foreground hover:border-brand-primary"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <TiltPhotoFrame
            key={item.id}
            maxTilt={4.5}
            scaleOnHover={1.015}
            className="aspect-[4/3] overflow-hidden rounded-sm border border-border-warm shadow-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative h-full w-full overflow-hidden text-left cursor-pointer"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <span className="glass-surface-dark absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-sm border border-white/25 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <div className="glass-surface-dark tilt-depth-layer absolute right-3 bottom-3 left-3 rounded-sm border border-white/15 px-3.5 py-2.5 text-white">
                <p className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-ochre">
                  <Camera className="h-3 w-3" />
                  <span>{item.category} • {item.location}</span>
                </p>
                <h2 className="mt-0.5 font-serif text-lg font-semibold">
                  {item.title}
                </h2>
              </div>
            </button>
          </TiltPhotoFrame>
        ))}
      </div>

      <GalleryLightbox
        items={filtered}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </div>
  );
}
