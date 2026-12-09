import Link from "next/link";
import {
  Compass,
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

export default function Footer() {
  return (
    <footer className="bg-surface-dark text-background">
      {/* Top Portal Quick Assistance Strip */}
      <div className="border-b border-white/10 bg-brand-secondary-dark">
        <div className="container-tourism grid grid-cols-1 gap-5 py-6 md:grid-cols-3 md:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white/10 text-brand-ochre">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/65">
                Travel Helpline & Booking Desk
              </p>
              <p className="text-base font-bold text-white">
                {SITE_BRAND.helpline} / {SITE_BRAND.landline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white/10 text-brand-ochre">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/65">
                Unified Emergency Assistance
              </p>
              <p className="text-base font-bold text-white">
                Dial 112 • Coastal & Forest Patrols
              </p>
            </div>
          </div>

          <div className="flex md:justify-end">
            <a
              href={SITE_BRAND.bookNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-brand-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-primary-dark"
            >
              <span>Book Odisha Tours & Stays</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Footer */}
      <div className="container-tourism py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Institutional Identity Column */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-brand-ochre/40 bg-white/5 text-brand-ochre">
                <Compass className="h-6 w-6" />
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold tracking-tight text-background">
                  {SITE_BRAND.name}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-ochre">
                  {SITE_BRAND.tagline}
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              Curated travel experiences, holiday packages, heritage tours, and
              wildlife retreats across Odisha by {SITE_BRAND.legalName}.
            </p>

            <div className="space-y-2.5 text-xs text-white/75">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-ochre" />
                <span>
                  <strong className="text-white">Head Office:</strong>{" "}
                  {SITE_BRAND.headOffice}
                </span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-ochre" />
                <span>
                  <strong className="text-white">Corporate Office:</strong>{" "}
                  {SITE_BRAND.corporateOffice}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-brand-ochre" />
                <span>
                  {SITE_BRAND.helpline} • {SITE_BRAND.landline}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brand-ochre" />
                <a
                  href={`mailto:${SITE_BRAND.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_BRAND.email}
                </a>
              </p>
            </div>
          </div>

          {/* 4 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-4">
                <h3 className="border-b border-white/10 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-ochre">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={`${col.title}-${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-xs text-background/75 transition-colors hover:text-brand-ochre sm:text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-black/25">
        <div className="container-tourism flex flex-col gap-3 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {SITE_BRAND.department}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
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
