import Link from "next/link";
import { Megaphone } from "lucide-react";
import { ANNOUNCEMENT_TICKER } from "@/data/home";

export default function AnnouncementTicker() {
  const repeatedItems = [...ANNOUNCEMENT_TICKER, ...ANNOUNCEMENT_TICKER];

  return (
    <section
      aria-label="Tourism Updates and Announcements"
      className="border-b border-border-warm bg-brand-secondary-dark text-background"
    >
      <div className="container-tourism flex items-center gap-4 py-3">
        <div className="flex shrink-0 items-center gap-2 rounded-sm bg-brand-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-ochre opacity-85" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-ochre" />
          </span>
          <Megaphone className="h-3 w-3" />
          <span>Updates</span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="animate-ticker flex items-center gap-10 whitespace-nowrap">
            {repeatedItems.map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={item.href}
                className="inline-flex items-center gap-2.5 text-xs font-normal tracking-wide text-background/85 transition-colors hover:text-brand-ochre sm:text-[13px]"
              >
                <span className="rounded-sm border border-brand-ochre/35 bg-white/8 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-ochre">
                  {item.badge}
                </span>
                <span>{item.text}</span>
                <span className="ml-4 text-brand-ochre/50" aria-hidden="true">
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
