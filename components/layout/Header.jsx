"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ExternalLink,
  Globe,
  Menu,
  Phone,
  Search,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { HEADER_NAV, SITE_BRAND } from "@/data/navigation";
import MegaMenu from "./MegaMenu";
import MobileDrawer from "./MobileDrawer";
import SearchModal from "./SearchModal";
import LoginModal from "./LoginModal";

function getActiveSectionId(pathname) {
  if (!pathname || pathname === "/") return null;
  if (pathname.startsWith("/destinations") || pathname.startsWith("/discover")) {
    return "discover";
  }
  if (pathname.startsWith("/experiences")) {
    return "experience";
  }
  if (
    pathname.startsWith("/regions") ||
    pathname.startsWith("/tourist-places") ||
    pathname.startsWith("/travel-guides") ||
    pathname.startsWith("/accommodation") ||
    pathname.startsWith("/tourist-services")
  ) {
    return "plan";
  }
  if (
    pathname.startsWith("/media") ||
    pathname.startsWith("/blogs") ||
    pathname.startsWith("/events")
  ) {
    return "media";
  }
  if (
    pathname.startsWith("/about") ||
    pathname.startsWith("/contact") ||
    pathname.startsWith("/faqs") ||
    pathname.startsWith("/site-map") ||
    pathname.startsWith("/privacy-policy") ||
    pathname.startsWith("/disclaimer")
  ) {
    return "about";
  }
  return null;
}

function BrandCrest({ light = false }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="20"
        r="18"
        fill="none"
        stroke={light ? "#DFB782" : "#B66F4B"}
        strokeWidth="1.6"
      />
      <circle
        cx="20"
        cy="20"
        r="6.5"
        fill={light ? "#DFB782" : "#B66F4B"}
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <line
          key={angle}
          x1="20"
          y1="5"
          x2="20"
          y2="11"
          stroke={light ? "#F7F5EF" : "#173D32"}
          strokeWidth="1.8"
          strokeLinecap="round"
          transform={`rotate(${angle} 20 20)`}
        />
      ))}
    </svg>
  );
}

function HeaderInner({
  pathname,
  scrolled,
  isHome,
  selectedLang,
  onSelectLang,
}) {
  const [activeMegaId, setActiveMegaId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const activeSectionId = getActiveSectionId(pathname);
  const activeMegaItem =
    HEADER_NAV.find((item) => item.id === activeMegaId) || null;

  const isOverlay = isHome && !scrolled && !activeMegaItem;

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMouseEnterItem = (id) => {
    cancelCloseTimer();
    setActiveMegaId(id);
    setLangOpen(false);
  };

  const handleMouseLeaveNav = () => {
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveMegaId(null);
    }, 150);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveMegaId(null);
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      cancelCloseTimer();
    };
  }, []);

  const currentLangObj =
    SITE_BRAND.languages.find((l) => l.code === selectedLang) ||
    SITE_BRAND.languages[0];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isOverlay
            ? "text-background"
            : "border-b border-border-warm text-foreground shadow-[0_12px_36px_-14px_rgba(23,61,50,0.14)]"
        }`}
        onMouseLeave={handleMouseLeaveNav}
      >
        {/* Dedicated Header Backdrop Layer (kept as sibling so MegaMenu backdrop-filter never nests) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 transition-all duration-300 ${
            isOverlay
              ? "border-b border-white/15 bg-surface-dark/35 backdrop-blur-md"
              : activeMegaItem
                ? "bg-background"
                : "bg-background/94 backdrop-blur-xl"
          }`}
        />

        {/* Top Utility Bar */}
        <div
          className={`hidden border-b transition-all duration-200 lg:block ${
            scrolled
              ? "h-0 overflow-hidden border-transparent opacity-0"
              : isOverlay
                ? "border-white/12 bg-black/20 text-background/85"
                : "border-border-warm/80 bg-surface-warm/90 text-ink-muted"
          }`}
        >
          <div className="container-tourism flex h-9 items-center justify-between text-[11px] tracking-wide">
            <div className="flex items-center gap-6">
              <span className="font-medium">{SITE_BRAND.department}</span>
              <a
                href={`tel:${SITE_BRAND.helpline.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-brand-primary"
              >
                <Phone className="h-3 w-3 text-brand-primary" />
                <span>{SITE_BRAND.helpline}</span>
              </a>
            </div>

            <div className="flex items-center gap-5">
              <Link
                href="/contact"
                className="transition-colors hover:text-brand-primary"
              >
                Contact
              </Link>
              <Link
                href="/faqs"
                className="transition-colors hover:text-brand-primary"
              >
                FAQs
              </Link>

              {/* Language Selector UI */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLangOpen((prev) => !prev)}
                  aria-expanded={langOpen}
                  aria-haspopup="listbox"
                  className="inline-flex items-center gap-1.5 rounded-sm px-2 py-1 font-medium hover:bg-black/5 cursor-pointer"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{currentLangObj.native}</span>
                  <ChevronDown className="h-3 w-3" />
                </button>

                <AnimatePresence>
                  {langOpen ? (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      role="listbox"
                      aria-label="Select portal language"
                      className="absolute right-0 top-full z-50 mt-1 w-36 rounded-sm border border-border-warm bg-background py-1 text-foreground shadow-xl"
                    >
                      {SITE_BRAND.languages.map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          role="option"
                          aria-selected={selectedLang === lang.code}
                          onClick={() => {
                            onSelectLang(lang.code);
                            setLangOpen(false);
                          }}
                          className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-xs transition-colors hover:bg-surface-warm cursor-pointer ${
                            selectedLang === lang.code
                              ? "font-semibold text-brand-primary"
                              : "text-foreground"
                          }`}
                        >
                          <span>{lang.label}</span>
                          <span className="text-ink-muted">{lang.native}</span>
                        </button>
                      ))}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              {/* Login Modal Trigger */}
              <button
                type="button"
                onClick={() => setLoginOpen(true)}
                className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-brand-primary cursor-pointer"
              >
                <User className="h-3.5 w-3.5" />
                <span>Login</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="container-tourism relative flex h-18 items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-brand-primary sm:gap-3"
          >
            <BrandCrest light={isOverlay} />
            <div className="min-w-0 leading-tight">
              <span
                className={`block truncate font-serif text-lg font-semibold tracking-tight sm:text-[1.45rem] ${
                  isOverlay ? "text-background" : "text-brand-secondary"
                }`}
              >
                {SITE_BRAND.name}
              </span>
              <span
                className={`block truncate text-[9px] font-semibold uppercase tracking-[0.16em] sm:text-[9.5px] sm:tracking-[0.2em] ${
                  isOverlay ? "text-brand-ochre" : "text-brand-primary"
                }`}
              >
                {SITE_BRAND.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Triggers */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-2 lg:flex"
          >
            {HEADER_NAV.map((item) => {
              const isOpen = activeMegaId === item.id;
              const isCurrentRoute = activeSectionId === item.id;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => handleMouseEnterItem(item.id)}
                  className="relative"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setActiveMegaId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className={`relative inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-[13px] font-medium tracking-[0.03em] transition-colors cursor-pointer after:absolute after:inset-x-3.5 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:after:transition-none after:content-[''] hover:after:scale-x-100 ${
                      isOverlay
                        ? isOpen
                          ? "bg-white/12 text-brand-ochre"
                          : isCurrentRoute
                            ? "text-brand-ochre"
                            : "text-background/95 hover:text-brand-ochre"
                        : isOpen
                          ? "bg-surface-warm text-brand-primary"
                          : isCurrentRoute
                            ? "text-brand-primary font-semibold"
                            : "text-foreground hover:text-brand-primary"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                    {isOpen || (isCurrentRoute && !activeMegaId) ? (
                      <motion.span
                        layoutId="desktop-nav-underline"
                        aria-hidden="true"
                        className={`absolute right-3.5 bottom-0.5 left-3.5 h-[2px] rounded-full ${
                          isOverlay ? "bg-brand-ochre" : "bg-brand-primary"
                        }`}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      />
                    ) : null}
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className={`flex h-9 w-9 items-center justify-center rounded-sm border transition-colors cursor-pointer ${
                isOverlay
                  ? "border-white/30 text-background hover:border-brand-ochre hover:text-brand-ochre"
                  : "border-border-warm text-foreground hover:border-brand-primary hover:text-brand-primary"
              }`}
            >
              <Search className="h-4 w-4" />
            </button>

            <a
              href={SITE_BRAND.bookNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-sm bg-brand-primary px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-primary-dark sm:inline-flex"
            >
              <span>{SITE_BRAND.bookNowLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`flex h-9 w-9 items-center justify-center rounded-sm border lg:hidden cursor-pointer ${
                isOverlay
                  ? "border-white/30 text-background hover:border-brand-ochre"
                  : "border-border-warm text-foreground hover:border-brand-primary"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Panel */}
        <div
          onMouseEnter={cancelCloseTimer}
          onMouseLeave={handleMouseLeaveNav}
        >
          <AnimatePresence>
            {activeMegaItem ? (
              <MegaMenu
                key="mega-menu-panel"
                activeItem={activeMegaItem}
                currentPath={pathname}
                onClose={() => setActiveMegaId(null)}
              />
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <MobileDrawer
        isOpen={mobileOpen}
        currentPath={pathname}
        onClose={() => setMobileOpen(false)}
        selectedLang={selectedLang}
        onSelectLang={onSelectLang}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
      />
    </>
  );
}

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [selectedLang, setSelectedLang] = useState("en");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <HeaderInner
      key={pathname}
      pathname={pathname}
      scrolled={scrolled}
      isHome={isHome}
      selectedLang={selectedLang}
      onSelectLang={setSelectedLang}
    />
  );
}
