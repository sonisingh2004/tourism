"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressBar() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[2px] bg-transparent"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "left center" }}
        className="h-full w-full bg-gradient-to-r from-brand-gold-bright via-brand-primary-bright to-brand-teal-bright shadow-[0_0_8px_rgba(240,154,86,0.55)]"
      />
    </div>
  );
}
