import Link from "next/link";
import { Megaphone } from "lucide-react";
import { ANNOUNCEMENT_TICKER } from "@/data/home";

export default function AnnouncementTicker() {
  const repeatedItems = [...ANNOUNCEMENT_TICKER, ...ANNOUNCEMENT_TICKER];

  return (
    <section
      aria-label="Tourism Updates and Announcements"
      className="border-b-2 border-brand-gold/45 bg-brand-secondary text-white"
    >
      <div className="container-tourism flex items-center gap-4 py-2.5">
        <div className="flex shrink-0 items-center gap-2 rounded-sm bg-brand-primary px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-ochre opacity-80" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-ochre" />
          </span>
          <Megaphone className="h-3.5 w-3.5" />
          <span>Updates</span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="animate-ticker flex items-center gap-10 whitespace-nowrap">
            {repeatedItems.map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={item.href}
                className="inline-flex items-center gap-2.5 text-xs font-medium text-white/90 transition-colors hover:text-brand-ochre sm:text-sm"
              >
                <span className="rounded-sm border border-brand-ochre/35 bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-ochre">
                  {item.badge}
                </span>
                <span>{item.text}</span>
                <span className="ml-4 text-brand-ochre/60" aria-hidden="true">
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
