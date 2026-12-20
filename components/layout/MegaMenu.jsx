"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export default function MegaMenu({ activeItem, currentPath = "", onClose }) {
  if (!activeItem) return null;

  const columns = activeItem.columns || [];
  const hasFeatured = Boolean(activeItem.featured);
  const columnCount = columns.length;

  const columnGridClass =
    columnCount >= 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columnCount === 3
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2";

  return (
    <motion.div
      id={`mega-${activeItem.id}`}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.24, ease: EASE }}
      className="absolute inset-x-0 top-full z-50 border-t border-white/60 bg-[#FBF8F3]/92 shadow-[0_40px_80px_-36px_rgba(21,43,60,0.5)] backdrop-blur-2xl"
      role="region"
      aria-label={`${activeItem.label} menu`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary-bright/70 to-transparent"
      />
      <div className="container-tourism py-9 lg:py-10">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.04 } },
            }}
            className={`grid gap-x-6 gap-y-7 ${
              hasFeatured ? "lg:col-span-9" : "lg:col-span-12"
            } ${columnGridClass}`}
          >
            {columns.map((column) => (
              <motion.div
                key={column.heading}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.4, ease: EASE },
                  },
                }}
                className="min-w-0"
              >
                <h3 className="inline-flex items-center gap-2 border-b border-brand-primary/15 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-primary-dark">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-gold"
                  />
                  {column.heading}
                </h3>
                <ul className="mt-3 space-y-0.5">
                  {column.links.map((link) => {
                    const isCurrent = currentPath === link.href;
                    return (
                      <li key={`${column.heading}-${link.href}-${link.label}`}>
                        <Link
                          href={link.href}
                          onClick={onClose}
                          className={`group -mx-2.5 block rounded-xl px-2.5 py-1.5 transition-all duration-200 hover:bg-white/80 ${
                            isCurrent ? "bg-white/80 shadow-sm" : ""
                          }`}
                        >
                          <span
                            className={`flex items-center justify-between gap-3 text-[13px] font-medium leading-snug transition-colors ${
                              isCurrent
                                ? "font-semibold text-brand-primary-dark"
                                : "text-foreground group-hover:text-brand-primary-dark"
                            }`}
                          >
                            <span>{link.label}</span>
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F5B45F] to-[#D9784F] text-white opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100">
                              <ArrowRight className="h-2.5 w-2.5" />
                            </span>
                          </span>
                          {link.description ? (
                            <span className="mt-0.5 block max-w-[19rem] text-[11px] leading-snug text-ink-muted">
                              {link.description}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {hasFeatured ? (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
              className="lg:col-span-3"
            >
              <Link
                href={activeItem.featured.ctaHref}
                onClick={onClose}
                className="hover-glow group block overflow-hidden rounded-2xl border border-white/80 bg-white/75 p-2 shadow-[0_18px_44px_-26px_rgba(21,43,60,0.5)] backdrop-blur-xl"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-surface-warm">
                  <Image
                    src={activeItem.featured.image}
                    alt={activeItem.featured.title}
                    fill
                    sizes="(max-width: 1280px) 320px, 340px"
                    className="img-vivid object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07141F]/85 via-[#07141F]/20 to-transparent" />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/25 bg-black/30 px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-[0.18em] text-brand-gold-bright backdrop-blur-md">
                    {activeItem.featured.eyebrow}
                  </span>
                </div>
                <div className="space-y-2 p-3">
                  <h4 className="font-serif text-xl font-medium leading-snug text-foreground transition-colors group-hover:text-brand-primary-dark">
                    {activeItem.featured.title}
                  </h4>
                  <p className="text-[11.5px] leading-relaxed text-ink-muted">
                    {activeItem.featured.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 pt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-primary-dark transition-colors group-hover:text-brand-primary">
                    <span>{activeItem.featured.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
