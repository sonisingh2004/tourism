import Link from "next/link";

const VARIANT_CLASSES = {
  primary:
    "bg-brand-primary text-white hover:bg-brand-primary-dark border border-brand-primary hover:border-brand-primary-dark",
  secondary:
    "bg-brand-secondary text-white hover:bg-brand-secondary-dark border border-brand-secondary hover:border-brand-secondary-dark",
  gold:
    "bg-brand-gold text-white hover:bg-[#b27820] border border-brand-gold",
  outline:
    "bg-transparent text-brand-secondary border border-brand-secondary/30 hover:border-brand-secondary hover:bg-brand-secondary hover:text-white",
  outlineLight:
    "bg-transparent text-white border border-white/50 hover:bg-white hover:text-brand-secondary",
  ghost:
    "bg-transparent text-brand-primary hover:bg-brand-primary/8 border border-transparent",
};

const SIZE_CLASSES = {
  sm: "px-3.5 py-2 text-xs tracking-wide",
  md: "px-5 py-2.5 text-sm tracking-wide",
  lg: "px-6 py-3.5 text-sm tracking-wider",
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
    "inline-flex items-center justify-center gap-2 rounded-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary cursor-pointer",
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
