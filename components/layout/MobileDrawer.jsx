"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Globe,
  Phone,
  Search,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import useBodyScrollLock from "@/components/ui/useBodyScrollLock";
import BrandMark from "@/components/ui/BrandMark";
import { HEADER_NAV, SITE_BRAND } from "@/data/navigation";

const EASE = [0.22, 1, 0.36, 1];

export default function MobileDrawer({
  isOpen,
  currentPath = "",
  onClose,
  selectedLang,
  onSelectLang,
  onOpenSearch,
  onOpenLogin,
}) {
  const [expandedId, setExpandedId] = useState(null);
  const closeButtonRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previouslyFocused = document.activeElement;
    const timer = setTimeout(() => closeButtonRef.current?.focus(), 60);
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  const toggleSection = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-surface-dark/75 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: EASE }}
            className="fixed inset-y-0 right-0 flex w-full max-w-[24rem] flex-col bg-[#FBF8F3] shadow-2xl"
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-br from-brand-secondary via-[#17394D] to-brand-secondary-dark px-5 py-4 text-white">
              <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
                <BrandMark className="h-9 w-9 text-brand-gold-bright drop-shadow-[0_0_14px_rgba(242,196,120,0.4)]" />
                <span>
                  <span className="block font-serif text-xl font-medium leading-tight">
                    {SITE_BRAND.name}
                  </span>
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-brand-gold-bright">
                    {SITE_BRAND.tagline}
                  </span>
                </span>
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-2 gap-2.5 border-b border-white/70 bg-white/55 p-4 backdrop-blur-xl">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSearch();
                }}
                className="rb-star-border flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/90 bg-white/80 px-3 py-2.5 text-xs font-semibold text-foreground shadow-[0_8px_20px_-16px_rgba(21,43,60,0.4)] backdrop-blur-md transition-colors hover:border-brand-primary/40 hover:text-brand-primary-dark"
              >
                <Search className="h-3.5 w-3.5 text-brand-primary" />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenLogin();
                }}
                className="rb-star-border flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/90 bg-white/80 px-3 py-2.5 text-xs font-semibold text-foreground shadow-[0_8px_20px_-16px_rgba(21,43,60,0.4)] backdrop-blur-md transition-colors hover:border-brand-primary/40 hover:text-brand-primary-dark"
              >
                <User className="h-3.5 w-3.5 text-brand-primary" />
                <span>Visitor Login</span>
              </button>
            </div>

            {/* Navigation */}
            <nav
              aria-label="Mobile navigation links"
              className="flex-1 overflow-y-auto px-5 py-3"
            >
              {HEADER_NAV.map((item, idx) => {
                const isExpanded = expandedId === item.id;
                const hasColumns = Boolean(item.columns?.length);

                if (!hasColumns) {
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.05 + idx * 0.025, ease: EASE }}
                      className="border-b border-border-warm/80"
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`flex items-center justify-between py-3.5 font-serif text-xl font-medium transition-colors ${
                          currentPath === item.href
                            ? "text-brand-teal"
                            : "text-foreground hover:text-brand-teal"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-ink-muted" />
                      </Link>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 + idx * 0.025, ease: EASE }}
                    className="border-b border-border-warm/80 py-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => toggleSection(item.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full cursor-pointer items-center justify-between py-3 text-left font-serif text-xl font-medium text-foreground"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-ink-muted transition-transform duration-300 ${
                          isExpanded ? "rotate-180 text-brand-teal" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-4 pb-4 pl-1">
                            {item.columns.map((column) => (
                              <div key={column.heading} className="space-y-1.5">
                                <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-brand-primary-dark">
                                  {column.heading}
                                </p>
                                <ul className="space-y-0.5">
                                  {column.links.map((link) => {
                                    const active = currentPath === link.href;
                                    return (
                                      <li key={`${column.heading}-${link.href}-${link.label}`}>
                                        <Link
                                          href={link.href}
                                          onClick={onClose}
                                          className={`block rounded-[2px] px-2 py-1.5 text-sm transition-colors ${
                                            active
                                              ? "bg-brand-teal-soft font-semibold text-brand-teal-dark"
                                              : "text-ink-muted hover:text-brand-teal"
                                          }`}
                                        >
                                          {link.label}
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </nav>

            {/* Footer controls */}
            <div className="space-y-3 border-t border-white/70 bg-white/65 p-4 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                  <Globe className="h-3.5 w-3.5 text-brand-teal" />
                  <span>Language</span>
                </span>
                <div className="flex items-center gap-1">
                  {SITE_BRAND.languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => onSelectLang(lang.code)}
                      className={`cursor-pointer rounded-[2px] px-2.5 py-1 text-xs font-semibold transition-colors ${
                        selectedLang === lang.code
                          ? "bg-brand-secondary text-background"
                          : "border border-border-warm bg-background text-ink-muted"
                      }`}
                    >
                      {lang.native}
                    </button>
                  ))}
                </div>
              </div>

              <a
                href={`tel:${SITE_BRAND.helpline.replace(/\s+/g, "")}`}
                className="flex items-center gap-1.5 text-xs font-medium text-ink-muted"
              >
                <Phone className="h-3.5 w-3.5 text-brand-primary" />
                {SITE_BRAND.helpline}
              </a>

              <Link
                href={SITE_BRAND.planJourneyHref}
                onClick={onClose}
                className="rb-star-border flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-gradient-to-r from-[#F7B660] via-[#EF9955] to-[#DA784E] px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#102433] shadow-[0_14px_30px_-12px_rgba(240,154,86,0.75)] transition-all hover:-translate-y-0.5 hover:brightness-105"
              >
                <span>Plan Your Journey</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <a
                href={SITE_BRAND.bookNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="rb-star-border flex w-full items-center justify-center gap-2 rounded-full border border-brand-secondary/15 bg-white/80 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-secondary shadow-sm backdrop-blur-md transition-colors hover:border-brand-teal hover:text-brand-teal"
              >
                <span>{SITE_BRAND.bookNowLabel} on Odisha Vacations</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
