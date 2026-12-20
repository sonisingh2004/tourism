import Link from "next/link";

const VARIANT_CLASSES = {
  primary:
    "border border-white/35 bg-gradient-to-r from-[#F7B660] via-[#EF9955] to-[#DA784E] text-[#102433] shadow-[0_16px_36px_-14px_rgba(240,154,86,0.72)] hover:shadow-[0_22px_44px_-14px_rgba(240,154,86,0.9)] hover:brightness-[1.04]",
  secondary:
    "border border-white/15 bg-brand-secondary text-white shadow-[0_16px_34px_-16px_rgba(10,24,37,0.65)] hover:bg-brand-secondary-dark hover:shadow-[0_20px_40px_-16px_rgba(10,24,37,0.75)]",
  gold:
    "border border-white/50 bg-gradient-to-r from-[#F9DA98] via-[#F0C377] to-[#E3A955] text-brand-secondary-dark shadow-[0_16px_36px_-14px_rgba(242,198,120,0.72)] hover:brightness-[1.04]",
  ivory:
    "border border-white/80 bg-white/90 text-brand-secondary backdrop-blur-md shadow-[0_12px_30px_-18px_rgba(21,43,60,0.45)] hover:bg-white",
  outline:
    "border border-brand-secondary/20 bg-white/65 text-brand-secondary backdrop-blur-md hover:border-brand-teal hover:bg-brand-teal hover:text-white",
  outlineLight:
    "border border-white/40 bg-white/10 text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-brand-secondary",
  ghost:
    "border border-transparent bg-transparent text-brand-primary-dark hover:bg-brand-primary/10",
};

const SIZE_CLASSES = {
  sm: "px-4 py-2 text-xs tracking-[0.02em]",
  md: "px-5 py-2.5 text-sm tracking-[0.02em]",
  lg: "px-7 py-3.5 text-sm tracking-[0.03em]",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  external = false,
  className = "",
  ...props
}) {
  const classes = [
    "rb-star-border group relative isolate inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] motion-reduce:transition-colors motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-bright",
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/30 via-transparent to-black/5"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -left-1/3 -z-10 h-full w-1/3 -skew-x-12 bg-white/35 blur-md transition-transform duration-700 ease-out group-hover:translate-x-[440%] motion-reduce:hidden"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    if (external || href.startsWith("http")) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...props}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type={props.type || "button"} className={classes} {...props}>
      {content}
    </button>
  );
}
