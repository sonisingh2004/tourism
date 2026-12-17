"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { HeadingReveal } from "@/components/ui/MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1];

export default function SectionHeading({
  eyebrow,
  title,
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

  const content = (
    <div
      className={`flex flex-col gap-5 ${
        isCentered
          ? "mx-auto max-w-2xl items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={isCentered ? "space-y-3" : "max-w-2xl space-y-3"}>
        {eyebrow ? (
          <div
            className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] ${
              isDark ? "text-brand-ochre" : "text-brand-primary"
            }`}
          >
            <motion.span
              initial={reduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{ transformOrigin: "left center" }}
              className={`h-px w-7 ${
                isDark ? "bg-brand-ochre/80" : "bg-brand-primary"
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

        <HeadingReveal
          as="h2"
          text={title}
          className={`font-serif text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
            isDark ? "text-background" : "text-foreground"
          }`}
        />

        {subtitle ? (
          <p
            className={`text-sm leading-relaxed sm:text-base ${
              isDark ? "text-background/75" : "text-ink-muted"
            }`}
          >
            {subtitle}
          </p>
        ) : null}
      </div>

      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className={`group relative inline-flex shrink-0 items-center gap-2 border-b pb-1 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
            isDark
              ? "border-brand-ochre/40 text-brand-ochre hover:border-background hover:text-background"
              : "border-brand-secondary/30 text-brand-secondary hover:border-brand-primary hover:text-brand-primary"
          }`}
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      ) : null}
    </div>
  );

  if (!animated || reduced) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {content}
    </motion.div>
  );
}
