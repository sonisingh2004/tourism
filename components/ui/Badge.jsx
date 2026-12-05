const BADGE_VARIANTS = {
  primary: "bg-brand-primary/10 text-brand-primary border-brand-primary/20",
  secondary: "bg-brand-secondary/10 text-brand-secondary border-brand-secondary/20",
  gold: "bg-brand-gold/15 text-[#8c5a10] border-brand-gold/30",
  neutral: "bg-surface-sand text-foreground/80 border-border-warm",
  dark: "bg-black/55 text-white border-white/25 backdrop-blur-xs",
  light: "bg-white/92 text-brand-secondary border-white",
};

export default function Badge({
  children,
  variant = "primary",
  className = "",
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.primary
      } ${className}`}
    >
      {children}
    </span>
  );
}
