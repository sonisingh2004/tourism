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
import { AnimatePresence } from "framer-motion";
import { HEADER_NAV, SITE_BRAND } from "@/data/navigation";
import MegaMenu from "./MegaMenu";
import MobileDrawer from "./MobileDrawer";
import SearchModal from "./SearchModal";
import LoginModal from "./LoginModal";

function BrandCrest({ light = false }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="20"
        r="18"
        fill="none"
        stroke={light ? "#e4a84b" : "#b83b1d"}
        strokeWidth="2"
      />
      <circle
        cx="20"
        cy="20"
        r="7"
        fill={light ? "#e4a84b" : "#b83b1d"}
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <line
          key={angle}
          x1="20"
          y1="5"
          x2="20"
          y2="11"
          stroke={light ? "#ffffff" : "#0f3d5e"}
          strokeWidth="2"
          strokeLinecap="round"
          transform={`rotate(${angle} 20 20)`}
        />
      ))}
    </svg>
  );
}

function HeaderInner({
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
    }, 140);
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
            ? "text-white"
            : "border-b border-border-warm text-foreground shadow-[0_10px_32px_-12px_rgba(15,61,94,0.14)]"
        }`}
        onMouseLeave={handleMouseLeaveNav}
      >
        {/* Dedicated Header Backdrop Layer (kept as sibling so MegaMenu backdrop-filter never nests) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 transition-all duration-300 ${
            isOverlay
              ? "border-b border-white/15 bg-black/30 backdrop-blur-md"
              : activeMegaItem
                ? "bg-white"
                : "bg-white/92 backdrop-blur-xl"
          }`}
        />
        {/* Top Utility Bar */}
        <div
          className={`hidden border-b transition-all duration-200 lg:block ${
            scrolled
              ? "h-0 overflow-hidden border-transparent opacity-0"
              : isOverlay
                ? "border-white/12 bg-black/25 text-white/90"
                : "border-border-warm/80 bg-surface-warm text-ink-muted"
          }`}
        >
          <div className="container-tourism flex h-9 items-center justify-between text-xs">
            <div className="flex items-center gap-5">
              <span className="font-medium tracking-wide">
                {SITE_BRAND.department}
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Phone className="h-3.5 w-3.5 text-brand-ochre" />
                <span>Helpline: {SITE_BRAND.helpline}</span>
              </span>
            </div>

            <div className="flex items-center gap-4">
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

                {langOpen ? (
                  <div
                    role="listbox"
                    aria-label="Select portal language"
                    className="absolute right-0 top-full z-50 mt-1 w-36 rounded-sm border border-border-warm bg-white py-1 text-foreground shadow-lg"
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
                            ? "font-bold text-brand-primary"
                            : "text-foreground"
                        }`}
                      >
                        <span>{lang.label}</span>
                        <span className="text-ink-muted">{lang.native}</span>
                      </button>
                    ))}
                  </div>
                ) : null}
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
        <div className="container-tourism relative flex h-18 items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-brand-primary"
          >
            <BrandCrest light={isOverlay} />
            <div className="leading-tight">
              <span
                className={`block font-serif text-lg font-bold tracking-tight sm:text-xl ${
                  isOverlay ? "text-white" : "text-brand-secondary"
                }`}
              >
                {SITE_BRAND.name}
              </span>
              <span
                className={`block text-[10px] font-semibold uppercase tracking-[0.16em] ${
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
            className="hidden items-center gap-1 lg:flex"
          >
            {HEADER_NAV.map((item) => {
              const isActive = activeMegaId === item.id;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => handleMouseEnterItem(item.id)}
                  className="relative"
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() =>
                      setActiveMegaId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className={`inline-flex items-center gap-1 rounded-sm px-3.5 py-2 text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                      isOverlay
                        ? isActive
                          ? "bg-white/15 text-brand-ochre"
                          : "text-white hover:bg-white/10"
                        : isActive
                          ? "bg-surface-warm text-brand-primary"
                          : "text-foreground hover:text-brand-primary"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isActive ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className={`flex h-9 w-9 items-center justify-center rounded-sm border transition-colors cursor-pointer ${
                isOverlay
                  ? "border-white/30 text-white hover:bg-white/15"
                  : "border-border-warm text-foreground hover:border-brand-primary hover:text-brand-primary"
              }`}
            >
              <Search className="h-4 w-4" />
            </button>

            <a
              href={SITE_BRAND.bookNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-sm bg-brand-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-primary-dark sm:inline-flex"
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
                  ? "border-white/30 text-white hover:bg-white/15"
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
                onClose={() => setActiveMegaId(null)}
              />
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <MobileDrawer
        isOpen={mobileOpen}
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
      scrolled={scrolled}
      isHome={isHome}
      selectedLang={selectedLang}
      onSelectLang={setSelectedLang}
    />
  );
}
