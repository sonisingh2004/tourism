"use client";

import { useState } from "react";
import Image from "next/image";
import { Clock, Film, Play, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Badge from "@/components/ui/Badge";

export default function VideoGalleryClient({ videos = [] }) {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {videos.map((vid) => (
          <article
            key={vid.id}
            className="group overflow-hidden rounded-sm border border-border-warm bg-white transition-shadow hover:shadow-lg"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(vid)}
              aria-label={`Preview film: ${vid.title}`}
              className="relative block aspect-[16/9] w-full overflow-hidden text-left cursor-pointer"
            >
              <Image
                src={vid.thumbnail}
                alt={vid.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/45" />
              <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-primary text-white shadow-xl transition-transform group-hover:scale-110">
                <Play className="ml-0.5 h-6 w-6 fill-white" />
              </span>
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-sm bg-black/75 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                <Clock className="h-3 w-3 text-brand-ochre" />
                {vid.duration}
              </span>
            </button>

            <div className="space-y-2 p-5">
              <Badge variant="secondary">{vid.category}</Badge>
              <h2 className="font-serif text-xl font-bold text-foreground">
                {vid.title}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {vid.summary}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Video Preview Modal */}
      <AnimatePresence>
        {activeVideo ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveVideo(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-sm bg-surface-dark text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-ochre">
                  <Film className="h-4 w-4" />
                  <span>{activeVideo.category} • {activeVideo.duration}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video preview"
                  className="rounded-sm p-1 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="relative aspect-[16/9] w-full bg-black">
                <Image
                  src={activeVideo.thumbnail}
                  alt={activeVideo.title}
                  fill
                  sizes="800px"
                  className="object-cover opacity-60"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-brand-primary/90 text-white">
                    <Play className="ml-0.5 h-7 w-7 fill-white" />
                  </div>
                  <p className="font-serif text-xl font-bold">{activeVideo.title}</p>
                  <p className="max-w-md text-xs text-white/80">
                    Frontend showcase preview — video streaming player placeholder for destination film ({activeVideo.duration}).
                  </p>
                </div>
              </div>
              <div className="p-5 text-sm text-white/80">{activeVideo.summary}</div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
