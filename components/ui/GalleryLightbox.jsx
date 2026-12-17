"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import useBodyScrollLock from "@/components/ui/useBodyScrollLock";

export default function GalleryLightbox({
  items = [],
  activeIndex,
  onClose,
  onChangeIndex,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === "ArrowLeft")
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      if (e.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable || focusable.length === 0) return;
        const list = Array.from(focusable).filter(
          (el) => !el.hasAttribute("disabled")
        );
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement;
    const timer = setTimeout(() => closeButtonRef.current?.focus(), 30);
    return () => {
      clearTimeout(timer);
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {activeItem ? (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/88 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden rounded-sm bg-surface-dark shadow-2xl"
          >
            {/* Top Controls */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-white">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-ochre">
                  {activeIndex + 1} / {items.length}
                </span>
                {activeItem.category ? (
                  <span className="rounded-sm bg-white/10 px-2 py-0.5 text-[11px] font-semibold">
                    {activeItem.category}
                  </span>
                ) : null}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="rounded-sm p-1.5 text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-ochre cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeItem.src}-${activeIndex}`}
                  initial={{ opacity: 0.6, scale: 1.03, clipPath: "inset(10% 10% 10% 10% round 12px)" }}
                  animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 0px)" }}
                  exit={{ opacity: 0, scale: 1.01, transition: { duration: 0.22 } }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeItem.src}
                    alt={activeItem.title || activeItem.caption || "Gallery image"}
                    fill
                    sizes="(max-width: 1200px) 95vw, 1024px"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm bg-black/60 text-white hover:bg-brand-primary cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex + 1) % items.length)
                    }
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-sm bg-black/60 text-white hover:bg-brand-primary cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            {/* Caption Bar */}
            <div className="flex flex-col gap-1 border-t border-white/10 px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-serif text-lg font-medium">
                {activeItem.title || activeItem.caption}
              </h3>
              {activeItem.location ? (
                <p className="inline-flex items-center gap-1.5 text-xs text-white/75">
                  <MapPin className="h-3.5 w-3.5 text-brand-ochre" />
                  <span>{activeItem.location}</span>
                </p>
              ) : null}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
