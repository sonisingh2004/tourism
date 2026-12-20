"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function EditorialCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 460, damping: 36, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 460, damping: 36, mass: 0.45 });

  useEffect(() => {
    if (reduced) return undefined;
    const fineQuery = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const sync = () => setEnabled(fineQuery.matches);
    sync();
    fineQuery.addEventListener?.("change", sync);
    return () => fineQuery.removeEventListener?.("change", sync);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMove = (event) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      if (!visible) setVisible(true);

      const target =
        event.target instanceof Element
          ? event.target.closest("[data-cursor]")
          : null;
      const nextLabel = target?.getAttribute("data-cursor") || "";
      setCursorLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const handleLeave = () => {
      setVisible(false);
      setCursorLabel("");
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, rawX, rawY, visible]);

  if (!enabled || reduced) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.75,
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-[70]"
    >
      {hasLabel ? (
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-brand-secondary-dark/88 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-gold-bright shadow-[0_14px_30px_-10px_rgba(10,24,37,0.75)] backdrop-blur-md">
          <span>{cursorLabel}</span>
          <ArrowUpRight className="h-3 w-3 text-brand-primary-bright" />
        </div>
      ) : (
        <div className="h-5 w-5 rounded-full border border-brand-primary/45 bg-brand-gold-bright/10 backdrop-blur-[1px] transition-transform duration-200" />
      )}
    </motion.div>
  );
}
