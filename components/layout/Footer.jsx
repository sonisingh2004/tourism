import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
} from "lucide-react";
import {
  FOOTER_COLUMNS,
  FOOTER_LEGAL_LINKS,
  SITE_BRAND,
} from "@/data/navigation";
import BrandMark from "@/components/ui/BrandMark";
import SocialIcon from "@/components/ui/SocialIcons";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-b from-[#0A1825] via-[#0C2030] to-[#07141F] text-white">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-gold-bright/70 to-transparent" />
      <div aria-hidden="true" className="glow-orb -top-24 right-0 h-72 w-72 bg-brand-primary-bright/20" />
      {/* Travel assistance strip */}
      <div className="border-b border-white/10">
        <div className="container-tourism relative z-10 grid grid-cols-1 gap-4 py-7 md:grid-cols-3 md:items-center">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-brand-gold-bright shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-md">
              <Phone className="h-[18px] w-[18px]" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                Travel Helpline & Booking Desk
              </p>
              <p className="mt-0.5 text-sm font-semibold tracking-wide text-white sm:text-base">
                {SITE_BRAND.helpline} <span className="text-white/35">/</span>{" "}
                {SITE_BRAND.landline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-brand-gold-bright shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-md">
              <ShieldAlert className="h-[18px] w-[18px]" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                Unified Emergency Assistance
              </p>
              <p className="mt-0.5 text-sm font-semibold tracking-wide text-white sm:text-base">
                Dial 112 <span className="text-white/35">·</span> Coastal &amp; Forest Patrols
              </p>
            </div>
          </div>

          <div className="flex md:justify-end">
            <a
              href={SITE_BRAND.bookNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rb-star-border inline-flex items-center gap-2 rounded-full border border-brand-gold-bright/50 bg-white/10 px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-brand-gold-bright backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/60 hover:bg-gradient-to-r hover:from-brand-gold-bright hover:to-brand-primary-bright hover:text-brand-secondary-dark hover:shadow-[0_16px_36px_-14px_rgba(240,154,86,0.65)]"
            >
              <span>Book Odisha Tours &amp; Stays</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-tourism relative z-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand & contact */}
          <div className="space-y-6 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-11 w-11 text-brand-gold-bright drop-shadow-[0_0_16px_rgba(242,196,120,0.35)]" />
              <span>
                <span className="block font-serif text-[1.7rem] font-medium leading-tight tracking-tight text-white">
                  {SITE_BRAND.name}
                </span>
                <span className="rb-shiny-text rb-shiny-gold mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.24em]">
                  {SITE_BRAND.tagline}
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              Curated journeys through Odisha&apos;s timeless temples, sacred
              coastlines, wild forests and living traditions—crafted by{" "}
              {SITE_BRAND.legalName}.
            </p>

            <div className="space-y-2.5 text-xs leading-relaxed text-white/65">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold-bright" />
                <span>
                  <span className="font-medium text-white/85">Head Office:</span>{" "}
                  {SITE_BRAND.headOffice}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-gold-bright" />
                <span>
                  <span className="font-medium text-white/85">Corporate Office:</span>{" "}
                  {SITE_BRAND.corporateOffice}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 shrink-0 text-brand-gold-bright" />
                <a
                  href={`mailto:${SITE_BRAND.email}`}
                  className="transition-colors hover:text-brand-gold-bright"
                >
                  {SITE_BRAND.email}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              {SITE_BRAND.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${SITE_BRAND.name} on ${social.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] text-white/75 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-gold-bright/60 hover:bg-white/15 hover:text-brand-gold-bright"
                >
                  <SocialIcon name={social.name} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="border-b border-white/10 pb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold-bright">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={`${col.title}-${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-start gap-1.5 text-[13px] leading-snug text-white/65 transition-colors duration-200 hover:text-brand-gold-bright"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Legal bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="container-tourism flex flex-col gap-3 pt-6 pb-20 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between sm:py-6">
          <p>
            © 2026 {SITE_BRAND.department}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-brand-gold-bright"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
