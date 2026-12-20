"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
export const EASE_SOFT = [0.33, 1, 0.68, 1];

export const MOTION = {
  duration: {
    fast: 0.2,
    base: 0.55,
    slow: 0.78,
  },
  distance: {
    sm: 12,
    md: 18,
    lg: 28,
  },
};

export const viewportOnce = { once: true, amount: 0.18 };

export function useMotionSafe() {
  const reduced = useReducedMotion();
  return {
    reduced,
    fadeUp: (delay = 0, y = MOTION.distance.md) =>
      reduced
        ? {
            initial: { opacity: 1 },
            whileInView: { opacity: 1 },
            viewport: { once: true },
          }
        : {
            initial: { opacity: 0, y },
            whileInView: { opacity: 1, y: 0 },
            viewport: viewportOnce,
            transition: { duration: MOTION.duration.base, delay, ease: EASE_EDITORIAL },
          },
  };
}

export function EditorialReveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  x = 0,
  as = "div",
  amount = 0.15,
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] || motion.div;

  if (reduced) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: MOTION.duration.base, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function StaggerGroup({
  children,
  className = "",
  stagger = 0.075,
  delayChildren = 0,
  amount = 0.12,
  once = true,
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  y = 16,
  x = 0,
  duration = 0.5,
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, x },
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
          transition: { duration, ease: EASE_EDITORIAL },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ImageClipReveal({
  children,
  className = "",
  delay = 0,
  amount = 0.15,
  y = 0,
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0.72, clipPath: "inset(8% 0% 0% 0%)", scale: 1.03, y }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.82, delay, ease: EASE_EDITORIAL }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Fades an image in with a settling zoom. Replays each time the image scrolls
 * back into view. Avoids clip-path so the image stays observable and loads.
 */
export function ImageReveal({ children, className = "", delay = 0, amount = 0.25 }) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.12 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ amount }}
      transition={{ duration: 1.1, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Slides a block in from the chosen side once, the first time it enters view.
 */
export function SlideReveal({
  children,
  className = "",
  from = "left",
  distance = 56,
  delay = 0,
  duration = 0.9,
  amount = 0.2,
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  const offset = {
    left: { x: -distance, y: 0 },
    right: { x: distance, y: 0 },
    up: { x: 0, y: distance },
  }[from];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, ...offset }}
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxHeroMedia({ children, className = "", strength = 10 }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduced ? "0%" : `${strength}%`]
  );

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div
        style={{
          ...(reduced ? {} : { y }),
          top: "-14%",
          bottom: "-14%",
          left: 0,
          right: 0,
        }}
        className="absolute"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Generic, subtle scroll-linked parallax for editorial media blocks.
 * Desktop-only by default and disabled when reduced motion is preferred.
 */
export function ParallaxMedia({
  children,
  className = "",
  strength = 7,
  minWidth = 1024,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${minWidth}px)`);
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, [minWidth]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${strength}%`, `${strength}%`]
  );

  const active = enabled && !reduced;
  const isAbsolute = className.split(/\s+/).includes("absolute");

  return (
    <div
      ref={ref}
      className={`overflow-hidden ${isAbsolute ? "" : "relative"} ${className}`}
    >
      <motion.div
        style={{
          ...(active ? { y } : {}),
          top: active ? "-10%" : 0,
          bottom: active ? "-10%" : 0,
          left: 0,
          right: 0,
        }}
        className="absolute"
      >
        {children}
      </motion.div>
    </div>
  );
}

// Percent-only insets keep start and end values in the same unit so Framer can interpolate them.
const CLIP_OPEN = "inset(-14% -14% -14% -14% round 14px)";

export const CLIP_START = {
  up: "inset(100% -14% -14% -14% round 14px)",
  down: "inset(-14% -14% 100% -14% round 14px)",
  left: "inset(-14% 100% -14% -14% round 14px)",
  right: "inset(-14% -14% -14% 100% round 14px)",
  center: "inset(50% 50% 50% 50% round 14px)",
};

/**
 * Reveals a block with a directional clip-path wipe. The open state extends
 * past the box so shadows and focus rings are never cut off after the reveal.
 */
export function ClipReveal({
  children,
  className = "",
  variant = "up",
  delay = 0,
  duration = 1,
}) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  const start = CLIP_START[variant] || CLIP_START.up;
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ clipPath: start }}
        animate={{ clipPath: inView ? CLIP_OPEN : start }}
        transition={{ duration, delay, ease: EASE_EDITORIAL }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Child of a StaggerGroup that wipes in on its own, for card grids that should
 * feel different from the slide-in StaggerItem.
 */
export function StaggerClipItem({ children, className = "", variant = "up" }) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      variants={{
        hidden: { clipPath: CLIP_START[variant] || CLIP_START.up },
        visible: {
          clipPath: CLIP_OPEN,
          transition: { duration: 0.95, ease: EASE_EDITORIAL },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Splits a heading into words that rise out of a hidden mask, one after another.
 * `trigger="mount"` plays on load (hero); the default plays when scrolled into view.
 */
export function HeadingReveal({
  as = "h2",
  text,
  className = "",
  delay = 0,
  stagger = 0.075,
  trigger = "view",
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] || motion.h2;

  if (reduced || typeof text !== "string") {
    const Plain = as;
    return <Plain className={className}>{text}</Plain>;
  }

  const words = text.split(" ");
  const motionProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "visible" }
      : {
          initial: "hidden",
          whileInView: "visible",
          viewport: { once: true, amount: 0.6 },
        };

  return (
    <Tag
      {...motionProps}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      className={className}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-top"
        >
          <motion.span
            variants={{
              hidden: { y: "108%", opacity: 0.2, filter: "blur(10px)" },
              visible: {
                y: "0%",
                opacity: 1,
                filter: "blur(0px)",
                transition: { duration: 0.9, ease: EASE_EDITORIAL },
              },
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Animates a genuine statistic from zero when it enters the viewport.
 * Respects prefers-reduced-motion by rendering the final value immediately.
 */
export function StatCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className = "",
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reduced || !inView) return undefined;

    let frame;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration, reduced]);

  const shown = reduced ? value : display;

  return (
    <span ref={ref} className={className}>
      {prefix}
      {shown.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function RevealLine({
  children,
  className = "",
  delay = 0,
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "105%", opacity: 0.2 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.72, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </div>
  );
}
