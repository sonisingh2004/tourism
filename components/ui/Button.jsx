import Link from "next/link";

const VARIANT_CLASSES = {
  primary:
    "bg-brand-primary text-white hover:bg-brand-primary-dark border border-brand-primary hover:border-brand-primary-dark shadow-xs",
  secondary:
    "bg-brand-secondary text-white hover:bg-brand-secondary-dark border border-brand-secondary hover:border-brand-secondary-dark shadow-xs",
  gold:
    "bg-brand-gold text-brand-secondary-dark hover:bg-brand-ochre border border-brand-gold font-semibold",
  ivory:
    "bg-background text-brand-secondary hover:bg-white border border-border-warm",
  outline:
    "bg-transparent text-brand-secondary border border-brand-secondary/35 hover:border-brand-secondary hover:bg-brand-secondary hover:text-white",
  outlineLight:
    "bg-transparent text-white border border-white/45 hover:bg-background hover:text-brand-secondary hover:border-background",
  ghost:
    "bg-transparent text-brand-primary hover:bg-brand-primary/10 border border-transparent",
};

const SIZE_CLASSES = {
  sm: "px-4 py-2 text-xs tracking-[0.06em]",
  md: "px-5 py-2.5 text-sm tracking-[0.04em]",
  lg: "px-7 py-3.5 text-sm tracking-[0.08em]",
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
    "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:shadow-md active:translate-y-0 active:scale-[0.985] motion-reduce:transition-colors motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary cursor-pointer",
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
        className="pointer-events-none absolute inset-0 -z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/22 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
      />
      {children}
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
