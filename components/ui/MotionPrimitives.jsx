"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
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
