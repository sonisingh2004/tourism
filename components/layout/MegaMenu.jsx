"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import TiltPhotoFrame from "@/components/ui/TiltPhotoFrame";

export default function MegaMenu({ activeItem, onClose }) {
  if (!activeItem) return null;

  const isFourCol = activeItem.columns.length >= 4;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-full z-50 border-t border-border-warm bg-white/97 shadow-[0_28px_60px_-14px_rgba(15,61,94,0.28)] backdrop-blur-2xl"
      role="region"
      aria-label={`${activeItem.label} submenu`}
    >
      <div className="container-tourism py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Navigation Link Columns (stay inside persistent panel—no remount blink) */}
          <div
            className={`${
              isFourCol ? "col-span-9 grid-cols-4" : "col-span-8 grid-cols-2"
            } grid gap-7`}
          >
            {activeItem.columns.map((column) => (
              <div key={column.heading} className="space-y-3">
                <h3 className="border-b border-border-warm pb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary">
                  {column.heading}
                </h3>
                <ul className="space-y-1.5">
                  {column.links.map((link) => (
                    <li key={`${column.heading}-${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className="group -mx-2 block rounded-sm px-2 py-1.5 transition-all duration-150 hover:translate-x-0.5 hover:bg-surface-warm"
                      >
                        <div className="flex items-center justify-between text-sm font-semibold text-foreground group-hover:text-brand-primary">
                          <span>{link.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </div>
                        {link.description ? (
                          <p className="mt-0.5 text-xs leading-snug text-ink-muted">
                            {link.description}
                          </p>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Editorial Feature Card with Subtle 3D Tilt & Frosted Overlay */}
          {activeItem.featured ? (
            <div className={isFourCol ? "col-span-3" : "col-span-4"}>
              <TiltPhotoFrame maxTilt={4} scaleOnHover={1.015}>
                <div className="group relative overflow-hidden rounded-sm border border-border-warm bg-surface-warm shadow-lg">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-sand">
                    <Image
                      key={activeItem.featured.image}
                      src={activeItem.featured.image}
                      alt={activeItem.featured.title}
                      fill
                      sizes="(max-width: 1280px) 300px, 360px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <span className="glass-surface-dark tilt-depth-layer absolute bottom-3 left-3 rounded-sm border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-ochre">
                      {activeItem.featured.eyebrow}
                    </span>
                  </div>
                  <div className="space-y-2 p-4">
                    <h4 className="font-serif text-lg font-semibold leading-snug text-foreground">
                      {activeItem.featured.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {activeItem.featured.description}
                    </p>
                    <Link
                      href={activeItem.featured.ctaHref}
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold uppercase tracking-wider text-brand-primary hover:text-brand-primary-dark"
                    >
                      <span>{activeItem.featured.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </TiltPhotoFrame>
            </div>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
