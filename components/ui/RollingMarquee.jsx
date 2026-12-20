import Image from "next/image";
import Link from "next/link";

function MarqueeGroup({ items, ariaHidden = false }) {
  return (
    <div
      className="flex shrink-0 gap-4 pr-4"
      aria-hidden={ariaHidden ? "true" : undefined}
    >
      {items.map((item) => (
        <Link
          key={`${item.href}-${item.title}`}
          href={item.href}
          tabIndex={ariaHidden ? -1 : undefined}
          className="group/card relative block h-40 w-64 shrink-0 overflow-hidden rounded-2xl border border-white/70 bg-surface-dark shadow-[0_20px_44px_-26px_rgba(21,43,60,0.55)] transition-all duration-500 hover:-translate-y-1 hover:border-brand-gold/60 hover:shadow-[0_26px_54px_-24px_rgba(240,154,86,0.5)] sm:h-44 sm:w-72"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="288px"
            className="img-vivid object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.08]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#04101A]/90 via-[#04101A]/18 to-transparent"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-[#07141F]/45 p-3 text-white backdrop-blur-md">
            <p className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-brand-gold-bright">
              {item.meta}
            </p>
            <h4 className="mt-1 line-clamp-1 font-serif text-lg font-medium leading-tight">
              {item.title}
            </h4>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function RollingMarquee({ items = [], duration = 52 }) {
  if (!items.length) return null;

  return (
    <div className="rb-marquee -mx-4 px-4 sm:-mx-6 sm:px-6">
      <div
        className="rb-marquee-track"
        style={{ "--marquee-duration": `${duration}s` }}
      >
        <MarqueeGroup items={items} />
        <MarqueeGroup items={items} ariaHidden />
      </div>
    </div>
  );
}
