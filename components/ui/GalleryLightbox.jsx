"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import useBodyScrollLock from "@/components/ui/useBodyScrollLock";

const EASE = [0.22, 1, 0.36, 1];
const emptySubscribe = () => () => {};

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
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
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
    if (!isOpen) return undefined;
    const previouslyFocused = document.activeElement;
    const timer = setTimeout(() => closeButtonRef.current?.focus(), 40);
    return () => {
      clearTimeout(timer);
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {activeItem ? (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#06121C]/95 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="relative z-10 flex w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#07141F]/78 shadow-[0_40px_100px_-28px_rgba(240,154,86,0.28),0_36px_90px_-24px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3 text-white sm:px-6">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-brand-gold-bright/35 bg-brand-gold-bright/15 px-2.5 py-0.5 font-mono text-[10.5px] font-bold tracking-[0.12em] text-brand-gold-bright">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                {activeItem.category ? (
                  <>
                    <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-background/65">
                      {activeItem.category}
                    </span>
                  </>
                ) : null}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/85 backdrop-blur-md transition-colors hover:border-brand-gold-bright/60 hover:text-brand-gold-bright"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image stage */}
            <div className="relative flex max-h-[72vh] min-h-[240px] w-full items-center justify-center overflow-hidden bg-black/60 p-2 sm:p-3">
              <div className="relative aspect-[16/10] max-h-[72vh] w-full overflow-hidden rounded-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeItem.src}-${activeIndex}`}
                    initial={{ opacity: 0.35, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.18 } }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeItem.src}
                      alt={activeItem.title || activeItem.caption || "Gallery image"}
                      fill
                      sizes="(max-width: 1200px) 95vw, 1152px"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous image"
                    className="glass-pill absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center text-white transition-all hover:border-brand-gold-bright/60 hover:bg-white/20 sm:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    aria-label="Next image"
                    className="glass-pill absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center text-white transition-all hover:border-brand-gold-bright/60 hover:bg-white/20 sm:right-5"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            {/* Caption bar */}
            <div className="flex flex-col gap-2 border-t border-white/10 bg-white/[0.04] px-4 py-4 text-white sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="space-y-1">
                <h3 className="font-serif text-xl font-medium leading-tight sm:text-2xl">
                  {activeItem.title || activeItem.caption}
                </h3>
                {activeItem.location ? (
                  <p className="inline-flex items-center gap-1.5 text-[11px] text-background/60">
                    <MapPin className="h-3 w-3 text-brand-gold-bright" />
                    <span>{activeItem.location}</span>
                  </p>
                ) : null}
              </div>
              <p className="hidden text-[9.5px] font-semibold uppercase tracking-[0.18em] text-background/40 sm:block">
                ← → Navigate · Esc Close
              </p>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
