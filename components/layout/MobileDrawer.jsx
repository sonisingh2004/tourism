"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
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
import { HEADER_NAV, SITE_BRAND } from "@/data/navigation";

export default function MobileDrawer({
  isOpen,
  currentPath = "",
  onClose,
  selectedLang,
  onSelectLang,
  onOpenSearch,
  onOpenLogin,
}) {
  const [expandedId, setExpandedId] = useState("discover");
  const closeButtonRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement;
    const timer = setTimeout(() => closeButtonRef.current?.focus(), 40);
    return () => {
      clearTimeout(timer);
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  const toggleSection = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-surface-dark/70 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-background shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-brand-secondary px-5 py-4 text-background">
              <div>
                <p className="font-serif text-xl font-semibold leading-tight">
                  {SITE_BRAND.name}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ochre">
                  {SITE_BRAND.tagline}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 text-background transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-brand-ochre cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quick Actions */}
            <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.28, delay:0.05}} className="grid grid-cols-2 gap-2.5 border-b border-border-warm bg-surface-warm p-4">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSearch();
                }}
                className="flex items-center justify-center gap-2 rounded-sm border border-border-warm bg-background px-3 py-2.5 text-xs font-semibold text-foreground transition-all duration-200 hover:border-brand-primary hover:text-brand-primary cursor-pointer"
              >
                <Search className="h-3.5 w-3.5 text-brand-primary" />
                <span>Search Portal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenLogin();
                }}
                className="flex items-center justify-center gap-2 rounded-sm border border-border-warm bg-background px-3 py-2.5 text-xs font-semibold text-foreground transition-all duration-200 hover:border-brand-primary hover:text-brand-primary cursor-pointer"
              >
                <User className="h-3.5 w-3.5 text-brand-secondary" />
                <span>Visitor Login</span>
              </button>
            </motion.div>

            {/* Nested Accordion Navigation */}
            <div className="flex-1 overflow-y-auto px-5 py-3">
              {HEADER_NAV.map((item, idx) => {
                const isExpanded = expandedId === item.id;
                return (
                  <motion.div key={item.id} initial={{opacity:0,x:10}} animate={{opacity:1,x:0}} transition={{duration:0.28, delay:0.06 + idx*0.03}} className="border-b border-border-warm/80 py-1.5">
                    <button
                      type="button"
                      onClick={() => toggleSection(item.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between py-2.5 text-left font-serif text-xl font-semibold text-foreground cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-ink-muted transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-brand-primary" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-4 pb-3 pl-2">
                            {item.columns.map((col) => (
                              <div key={col.heading} className="space-y-1.5">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-primary">
                                  {col.heading}
                                </p>
                                <ul className="space-y-1">
                                  {col.links.map((link) => {
                                    const active = currentPath === link.href;
                                    return (
                                      <li key={`${col.heading}-${link.href}-${link.label}`}>
                                        <Link
                                          href={link.href}
                                          onClick={onClose}
                                          className={`block rounded-sm px-2 py-1.5 text-sm transition-colors ${
                                            active
                                              ? "bg-surface-warm font-semibold text-brand-primary"
                                              : "text-ink-muted hover:text-brand-primary"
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
            </div>

            {/* Footer Controls inside Drawer */}
            <div className="space-y-3 border-t border-border-warm bg-surface-warm p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                  <Globe className="h-3.5 w-3.5 text-brand-secondary" />
                  <span>Language:</span>
                </div>
                <div className="flex items-center gap-1">
                  {SITE_BRAND.languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => onSelectLang(lang.code)}
                      className={`rounded-sm px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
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

              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Phone className="h-3.5 w-3.5 text-brand-primary" />
                  {SITE_BRAND.helpline}
                </span>
              </div>

              <a
                href={SITE_BRAND.bookNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-brand-primary px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-brand-primary-dark"
              >
                <span>{SITE_BRAND.bookNowLabel} on Odisha Vacations</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
