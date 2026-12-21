"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Globe,
  Menu,
  Phone,
  Search,
  User,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { HEADER_NAV, SITE_BRAND } from "@/data/navigation";
import BrandMark from "@/components/ui/BrandMark";
import HeaderWeatherChip from "./HeaderWeatherChip";
import MegaMenu from "./MegaMenu";
import MobileDrawer from "./MobileDrawer";
import SearchModal from "./SearchModal";
import LoginModal from "./LoginModal";

function getActiveSectionId(pathname) {
  if (!pathname || pathname === "/") return null;
  if (pathname.startsWith("/discover")) return "discover";
  if (pathname.startsWith("/destinations")) return "destinations";
  if (pathname.startsWith("/experiences")) return "experiences";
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
    pathname.startsWith("/events") ||
    pathname.startsWith("/media") ||
    pathname.startsWith("/blogs")
  ) {
    return "events";
  }
  if (pathname.startsWith("/contact")) return "contact";
  if (
    pathname.startsWith("/about") ||
    pathname.startsWith("/faqs") ||
    pathname.startsWith("/site-map") ||
    pathname.startsWith("/privacy-policy") ||
    pathname.startsWith("/disclaimer")
  ) {
    return "about";
  }
  return null;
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
  const langRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const emblemAngleRaw = useTransform(scrollY, (latest) => latest * 0.22);
  const emblemRotate = useSpring(emblemAngleRaw, {
    stiffness: 190,
    damping: 26,
    mass: 0.35,
  });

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

  const scheduleMegaClose = (delay = 160) => {
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveMegaId(null);
    }, delay);
  };

  const handleMouseEnterItem = (item) => {
    cancelCloseTimer();
    setLangOpen(false);
    if (item.columns?.length) {
      setActiveMegaId(item.id);
    } else {
      setActiveMegaId(null);
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveMegaId(null);
        setLangOpen(false);
      }
    };
    const onPointerDown = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      cancelCloseTimer();
    };
  }, []);

  const currentLangObj =
    SITE_BRAND.languages.find((l) => l.code === selectedLang) ||
    SITE_BRAND.languages[0];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
          isOverlay ? "text-background" : "text-foreground"
        }`}
        onMouseLeave={() => scheduleMegaClose(180)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            scheduleMegaClose(120);
          }
        }}
      >
        {/* Header backdrop layer (sibling of mega menu to keep backdrop-filter un-nested) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 transition-all duration-500 ${
            isOverlay
              ? "bg-gradient-to-b from-[#04101A]/75 via-[#04101A]/22 to-transparent"
              : activeMegaItem
                ? "border-b border-white/60 bg-[#FBF8F3]/92 shadow-[0_18px_50px_-28px_rgba(21,43,60,0.45)] backdrop-blur-2xl"
                : "border-b border-white/60 bg-white/72 shadow-[0_14px_44px_-24px_rgba(21,43,60,0.48)] backdrop-blur-2xl"
          }`}
        />

        {/* Slim utility bar — collapses on scroll */}
        <div
          className={`hidden border-b transition-all duration-300 xl:block ${
            scrolled
              ? "h-0 overflow-hidden border-transparent opacity-0"
              : isOverlay
                ? "border-white/12 bg-[#05131F]/35 text-white/85 backdrop-blur-xl"
                : "border-white/60 bg-white/55 text-ink-muted backdrop-blur-xl"
          }`}
        >
          <div className="container-tourism flex h-8 items-center justify-between text-[10.5px] tracking-wide">
            <div className="flex items-center gap-6">
              <span className="font-medium tracking-[0.04em]">
                {SITE_BRAND.department}
              </span>
              <a
                href={`tel:${SITE_BRAND.helpline.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-brand-ochre"
              >
                <Phone className="h-3 w-3 text-brand-ochre" />
                <span>{SITE_BRAND.helpline}</span>
              </a>
            </div>

            <div className="flex items-center gap-5">
              <HeaderWeatherChip isOverlay={isOverlay} />

              <a
                href={SITE_BRAND.bookNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium transition-colors hover:text-brand-ochre"
              >
                <span>{SITE_BRAND.bookNowLabel}</span>
                <ExternalLink className="h-2.5 w-2.5" />
              </a>

              <div className="relative" ref={langRef}>
                <button
                  type="button"
                  onClick={() => setLangOpen((prev) => !prev)}
                  aria-expanded={langOpen}
                  aria-haspopup="listbox"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] px-1.5 py-0.5 font-medium transition-colors hover:text-brand-ochre"
                >
                  <Globe className="h-3 w-3" />
                  <span>{currentLangObj.native}</span>
                  <ChevronDown className="h-3 w-3" />
                </button>

                <AnimatePresence>
                  {langOpen ? (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      role="listbox"
                      aria-label="Select portal language"
                      className="absolute right-0 top-full z-50 mt-2 w-40 border border-border-warm bg-background py-1 text-foreground shadow-xl"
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
                          className={`flex w-full cursor-pointer items-center justify-between px-3 py-1.5 text-left text-xs transition-colors hover:bg-surface-warm ${
                            selectedLang === lang.code
                              ? "font-semibold text-brand-primary-dark"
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

              <button
                type="button"
                onClick={() => setLoginOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 font-medium transition-colors hover:text-brand-ochre"
              >
                <User className="h-3 w-3" />
                <span>Login</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main navigation bar */}
        <div className="container-tourism relative flex h-[68px] items-center justify-between gap-2 sm:h-[74px] xl:gap-3">
          <Link
            href="/"
            aria-label="Odisha Vacations — Home"
            className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
          >
            <motion.div
              style={reduced ? undefined : { rotate: emblemRotate }}
              className="shrink-0 transition-transform duration-300 group-hover:scale-105"
            >
              <BrandMark
                className={`h-9 w-9 shrink-0 transition-colors duration-500 2xl:h-10 2xl:w-10 ${
                  isOverlay
                    ? "text-brand-gold-bright drop-shadow-[0_0_14px_rgba(242,196,120,0.45)]"
                    : "text-brand-primary group-hover:text-brand-primary-bright"
                }`}
              />
            </motion.div>
            <div className="leading-tight">
              <span
                className={`block whitespace-nowrap font-serif text-[1.35rem] font-medium leading-none tracking-tight transition-colors duration-500 2xl:text-[1.5rem] ${
                  isOverlay ? "text-white" : "text-brand-secondary"
                }`}
              >
                {SITE_BRAND.name}
              </span>
              <span
                className={`mt-1 block whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 2xl:text-[9px] 2xl:tracking-[0.22em] ${
                  isOverlay ? "text-brand-gold-bright" : "text-brand-primary-dark"
                }`}
              >
                {SITE_BRAND.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0 xl:flex"
          >
            {HEADER_NAV.map((item) => {
              const isOpen = activeMegaId === item.id;
              const isCurrentRoute = activeSectionId === item.id;
              const hasDropdown = Boolean(item.columns?.length);
              const linkTone = isOverlay
                ? isOpen || isCurrentRoute
                  ? "bg-white/12 text-brand-gold-bright"
                  : "text-white/90 hover:bg-white/10 hover:text-brand-gold-bright"
                : isOpen || isCurrentRoute
                  ? "bg-white/85 text-brand-primary-dark shadow-[0_8px_20px_-14px_rgba(201,113,75,0.55)]"
                  : "text-foreground/85 hover:bg-white/70 hover:text-brand-primary-dark";

              if (!hasDropdown) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onMouseEnter={() => handleMouseEnterItem(item)}
                    className={`group relative inline-flex items-center whitespace-nowrap rounded-full px-3 py-2 text-[12.5px] font-medium tracking-[0.01em] transition-colors 2xl:px-3.5 2xl:text-[13px] ${linkTone}`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2.5 -bottom-0.5 h-px origin-left bg-current transition-transform duration-300 ease-out 2xl:inset-x-3.5 ${
                        isCurrentRoute ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              }

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => handleMouseEnterItem(item)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={`mega-${item.id}`}
                    onClick={() =>
                      setActiveMegaId((prev) => (prev === item.id ? null : item.id))
                    }
                    className={`group relative inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[12.5px] font-medium tracking-[0.01em] transition-colors 2xl:px-3.5 2xl:text-[13px] ${linkTone}`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2.5 -bottom-0.5 h-px origin-left bg-current transition-transform duration-300 ease-out 2xl:inset-x-3.5 ${
                        isOpen || isCurrentRoute
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 ${
                isOverlay
                  ? "border-white/30 bg-white/10 text-white hover:border-brand-gold-bright hover:bg-white/20 hover:text-brand-gold-bright"
                  : "border-brand-primary/15 bg-white/75 text-foreground shadow-[0_10px_24px_-18px_rgba(21,43,60,0.45)] hover:border-brand-primary/40 hover:text-brand-primary"
              }`}
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href={SITE_BRAND.planJourneyHref}
              className="rb-star-border hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/40 bg-gradient-to-r from-[#F7B660] via-[#EF9955] to-[#DA784E] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#102433] shadow-[0_14px_30px_-12px_rgba(240,154,86,0.78)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-[1.05] sm:inline-flex 2xl:gap-2 2xl:px-5 2xl:text-[10.5px] 2xl:tracking-[0.14em]"
            >
              <span>Plan Your Journey</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 xl:hidden ${
                isOverlay
                  ? "border-white/30 bg-white/10 text-white hover:border-brand-gold-bright hover:bg-white/20"
                  : "border-brand-primary/15 bg-white/75 text-foreground shadow-[0_10px_24px_-18px_rgba(21,43,60,0.45)] hover:border-brand-primary/40 hover:text-brand-primary"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop dropdown panel */}
        <div
          onMouseEnter={cancelCloseTimer}
          onMouseLeave={() => scheduleMegaClose(180)}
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

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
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
      setScrolled(window.scrollY > 32);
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
