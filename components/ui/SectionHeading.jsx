import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionHref,
  align = "left",
  theme = "light",
  className = "",
}) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? "items-center text-center max-w-2xl mx-auto"
          : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={isCentered ? "space-y-2.5" : "max-w-2xl space-y-2.5"}>
        {eyebrow ? (
          <div
            className={`inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] ${
              isDark ? "text-brand-ochre" : "text-brand-primary"
            }`}
          >
            <span
              className={`h-[2px] w-6 ${
                isDark ? "bg-brand-ochre" : "bg-brand-primary"
              }`}
              aria-hidden="true"
            />
            <span
              className={`h-1.5 w-1.5 rotate-45 ${
                isDark ? "bg-brand-ochre" : "bg-brand-gold"
              }`}
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </div>
        ) : null}

        <h2
          className={`font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl ${
            isDark ? "text-white" : "text-foreground"
          }`}
        >
          {title}
        </h2>

        {subtitle ? (
          <p
            className={`text-base leading-relaxed ${
              isDark ? "text-white/75" : "text-ink-muted"
            }`}
          >
            {subtitle}
          </p>
        ) : null}
      </div>

      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className={`group inline-flex shrink-0 items-center gap-2 text-sm font-semibold tracking-wide transition-colors ${
            isDark
              ? "text-brand-ochre hover:text-white"
              : "text-brand-secondary hover:text-brand-primary"
          }`}
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      ) : null}
    </div>
  );
}
