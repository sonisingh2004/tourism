"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Badge from "@/components/ui/Badge";
import { ParallaxHeroMedia } from "@/components/ui/MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.085, delayChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: EASE },
  },
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  breadcrumbs = [],
  badge,
  children,
}) {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-brand-secondary-dark pt-26 pb-12 text-background sm:pt-30 sm:pb-16 lg:pt-40 lg:pb-22">
      {image ? (
        <>
          <ParallaxHeroMedia strength={reduced ? 0 : 9}>
            <Image
              src={image}
              alt={title}
              fill
              priority
              sizes="100vw"
              className="animate-kenburns-slow object-cover"
            />
          </ParallaxHeroMedia>
          <div className="overlay-editorial-left absolute inset-0" />
          <div className="overlay-editorial-bottom absolute inset-0" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-brand-secondary-dark via-brand-secondary to-surface-dark" />
      )}

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="container-tourism relative z-10 space-y-5"
      >
        {breadcrumbs.length > 0 ? (
          <motion.div variants={item}>
            <Breadcrumbs items={breadcrumbs} theme="dark" />
          </motion.div>
        ) : null}

        <motion.div variants={item} className="max-w-3xl space-y-3.5 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            {eyebrow ? (
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-ochre">
                <span className="h-px w-6 bg-brand-ochre/80" aria-hidden="true" />
                {eyebrow}
              </span>
            ) : null}
            {badge ? <Badge variant="dark">{badge}</Badge> : null}
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-background sm:text-5xl lg:text-[3.35rem]">
            {title}
          </h1>

          {subtitle ? (
            <p className="max-w-2xl text-base leading-relaxed text-background/85 sm:text-lg">
              {subtitle}
            </p>
          ) : null}
        </motion.div>

        {children ? (
          <motion.div variants={item} className="pt-2">
            {children}
          </motion.div>
        ) : null}
      </motion.div>
    </section>
  );
}
