"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { HeadingReveal } from "@/components/ui/MotionPrimitives";
import Magnet from "@/components/ui/Magnet";

const EASE = [0.22, 1, 0.36, 1];

function renderTitleWithAccent(title, accent, isDark) {
  if (!accent || !title || !title.includes(accent)) {
    return title;
  }
  const idx = title.indexOf(accent);
  const before = title.slice(0, idx);
  const after = title.slice(idx + accent.length);
  return (
    <>
      {before}
      <span
        className={`italic ${
          isDark ? "text-sunrise-gradient" : "text-terracotta-gradient"
        }`}
      >
        {accent}
      </span>
      {after}
    </>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  actionLabel,
  actionHref,
  align = "left",
  theme = "light",
  className = "",
  animated = false,
}) {
  const isCentered = align === "center";
  const isDark = theme === "dark";
  const reduced = useReducedMotion();
  const hasAccent = Boolean(accent && title?.includes(accent));

  const content = (
    <div
      className={`flex flex-col gap-6 ${
        isCentered
          ? "mx-auto max-w-3xl items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={isCentered ? "max-w-3xl space-y-4" : "max-w-2xl space-y-4"}>
        {eyebrow ? (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: EASE }}
            className={`inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] ${
              isDark
                ? "border border-brand-gold/40 bg-white/10 text-brand-gold-bright backdrop-blur-md"
                : "border border-white/90 bg-white/75 text-brand-primary-dark shadow-[0_10px_26px_-18px_rgba(201,113,75,0.5)] backdrop-blur-md"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isDark
                  ? "bg-gradient-to-r from-brand-gold-bright to-brand-primary-bright"
                  : "bg-gradient-to-r from-brand-primary to-brand-gold"
              }`}
              aria-hidden="true"
            />
            <span
              className={`rb-shiny-text ${
                isDark ? "rb-shiny-gold" : "rb-shiny-terracotta"
              }`}
            >
              {eyebrow}
            </span>
          </motion.div>
        ) : null}

        {hasAccent ? (
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
            className={`font-serif text-[clamp(2.25rem,1.65rem+2.35vw,3.65rem)] font-medium leading-[1.04] tracking-[-0.02em] ${
              isDark ? "text-white" : "text-foreground"
            }`}
          >
            {renderTitleWithAccent(title, accent, isDark)}
          </motion.h2>
        ) : (
          <HeadingReveal
            as="h2"
            text={title}
            className={`font-serif text-[clamp(2.25rem,1.65rem+2.35vw,3.65rem)] font-medium leading-[1.04] tracking-[-0.02em] ${
              isDark ? "text-white" : "text-foreground"
            }`}
          />
        )}

        {subtitle ? (
          <p
            className={`max-w-2xl text-[15px] leading-relaxed sm:text-base ${
              isDark ? "text-white/78" : "text-ink-muted"
            }`}
          >
            {subtitle}
          </p>
        ) : null}
      </div>

      {actionLabel && actionHref ? (
        <Magnet
          className="shrink-0 self-start md:self-auto"
          strength={0.18}
          maxOffset={7}
        >
          <Link
            href={actionHref}
            className={`rb-star-border group inline-flex shrink-0 items-center gap-2.5 rounded-full px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 hover:-translate-y-0.5 ${
              isDark
                ? "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-brand-gold-bright/70 hover:bg-white/20 hover:text-brand-gold-bright"
                : "border border-brand-primary/25 bg-white/80 text-brand-primary-dark shadow-[0_12px_28px_-18px_rgba(201,113,75,0.55)] backdrop-blur-md hover:border-brand-primary/50 hover:text-brand-primary"
            }`}
          >
            <span>{actionLabel}</span>
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${
                isDark
                  ? "bg-gradient-to-br from-brand-gold-bright to-brand-primary-bright text-brand-secondary-dark"
                  : "bg-gradient-to-br from-[#F5B45F] to-[#D9784F] text-white"
              }`}
            >
              <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        </Magnet>
      ) : null}
    </div>
  );

  if (!animated || reduced) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: EASE }}
    >
      {content}
    </motion.div>
  );
}
