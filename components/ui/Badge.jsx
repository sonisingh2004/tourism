const BADGE_VARIANTS = {
  primary: "bg-brand-primary/12 text-brand-primary-dark border-brand-primary/25",
  secondary: "bg-brand-secondary/10 text-brand-secondary border-brand-secondary/20",
  gold: "bg-brand-gold/18 text-[#7C5824] border-brand-gold/35",
  neutral: "bg-surface-warm text-foreground/85 border-border-warm",
  dark: "bg-surface-dark/70 text-background border-white/25 backdrop-blur-sm",
  light: "bg-background/95 text-brand-secondary border-border-warm",
};

export default function Badge({
  children,
  variant = "primary",
  className = "",
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.primary
      } ${className}`}
    >
      {children}
    </span>
  );
}
