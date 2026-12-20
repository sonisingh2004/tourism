import Link from "next/link";
import { ANNOUNCEMENT_TICKER } from "@/data/home";

export default function AnnouncementTicker() {
  const repeatedItems = [...ANNOUNCEMENT_TICKER, ...ANNOUNCEMENT_TICKER];

  return (
    <section
      aria-label="Tourism updates and announcements"
      className="relative border-b border-white/15 bg-gradient-to-r from-brand-secondary-dark via-brand-secondary to-[#173C52] text-white"
    >
      <div className="container-tourism flex items-center gap-5 py-2.5 sm:py-3">
        <div className="glass-pill flex shrink-0 items-center gap-2.5 px-3 py-1.5">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-primary-bright opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-primary-bright shadow-[0_0_8px_rgba(240,154,86,0.9)]" />
          </span>
          <span className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-brand-gold-bright">
            Dispatches
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="animate-ticker items-center gap-10 whitespace-nowrap">
            {repeatedItems.map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={item.href}
                className="inline-flex items-center gap-2.5 text-[11.5px] tracking-wide text-white/75 transition-colors hover:text-brand-gold-bright sm:text-xs"
              >
                <span className="rounded-full border border-brand-gold-bright/30 bg-brand-gold-bright/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-gold-bright">
                  {item.badge}
                </span>
                <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                <span>{item.text}</span>
                <span className="ml-5 text-brand-gold/50" aria-hidden="true">
                  ◆
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
