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
    "inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-all duration-200 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary cursor-pointer",
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(" ");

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
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={props.type || "button"} className={classes} {...props}>
      {children}
    </button>
  );
}
