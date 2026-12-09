"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import TiltPhotoFrame from "@/components/ui/TiltPhotoFrame";

export default function MegaMenu({ activeItem, currentPath = "", onClose }) {
  if (!activeItem) return null;

  const isFourCol = activeItem.columns.length >= 4;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-full z-50 border-t border-border-warm bg-background/97 shadow-[0_28px_64px_-16px_rgba(23,61,50,0.24)] backdrop-blur-2xl"
      role="region"
      aria-label={`${activeItem.label} submenu`}
    >
      <div className="container-tourism py-9">
        <div className="grid grid-cols-12 gap-9">
          {/* Navigation Link Columns */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.045 } } }}
            className={`${
              isFourCol ? "col-span-9 grid-cols-4" : "col-span-8 grid-cols-2"
            } grid gap-8`}
          >
            {activeItem.columns.map((column) => (
              <motion.div key={column.heading} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } } }} className="space-y-3.5">
                <h3 className="border-b border-border-warm pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-primary">
                  {column.heading}
                </h3>
                <ul className="space-y-1.5">
                  {column.links.map((link) => {
                    const isCurrent = currentPath === link.href;
                    return (
                      <li key={`${column.heading}-${link.href}-${link.label}`}>
                        <Link
                          href={link.href}
                          onClick={onClose}
                          className={`group -mx-2.5 block rounded-sm px-2.5 py-1.5 transition-all duration-200 hover:translate-x-0.5 hover:bg-surface-warm ${
                            isCurrent ? "bg-surface-warm" : ""
                          }`}
                        >
                          <div
                            className={`flex items-center justify-between text-sm font-medium ${
                              isCurrent
                                ? "font-semibold text-brand-primary"
                                : "text-foreground group-hover:text-brand-primary"
                            }`}
                          >
                            <span>{link.label}</span>
                            <ArrowRight
                              className={`h-3.5 w-3.5 transition-all duration-200 ${
                                isCurrent
                                  ? "translate-x-0 opacity-100 text-brand-primary"
                                  : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                              }`}
                            />
                          </div>
                          {link.description ? (
                            <p className="mt-0.5 text-xs leading-snug text-ink-muted">
                              {link.description}
                            </p>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* Editorial Feature Card */}
          {activeItem.featured ? (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }} className={isFourCol ? "col-span-3" : "col-span-4"}>
              <TiltPhotoFrame maxTilt={3.8} scaleOnHover={1.014}>
                <div className="group relative overflow-hidden rounded-sm border border-border-warm bg-surface-warm shadow-lg">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-sand">
                    <Image
                      key={activeItem.featured.image}
                      src={activeItem.featured.image}
                      alt={activeItem.featured.title}
                      fill
                      sizes="(max-width: 1280px) 300px, 360px"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <div className="overlay-editorial-bottom absolute inset-0" />
                    <span className="glass-surface-dark tilt-depth-layer absolute bottom-3 left-3 rounded-sm border border-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-ochre">
                      {activeItem.featured.eyebrow}
                    </span>
                  </div>
                  <div className="space-y-2 p-5">
                    <h4 className="font-serif text-xl font-semibold leading-snug text-foreground">
                      {activeItem.featured.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {activeItem.featured.description}
                    </p>
                    <Link
                      href={activeItem.featured.ctaHref}
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-primary hover:text-brand-primary-dark"
                    >
                      <span>{activeItem.featured.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </TiltPhotoFrame>
            </motion.div>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
